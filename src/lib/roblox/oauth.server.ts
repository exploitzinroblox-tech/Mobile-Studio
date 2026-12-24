/**
 * Roblox OAuth 2.0 (authorization code + PKCE). Server only.
 * https://create.roblox.com/docs/cloud/auth/oauth2-reference
 */
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { clearCookie, readSealed, writeSealed } from "./cookies.server.ts";
import type { RobloxProfile, RobloxSession } from "./types.ts";

const BASE = "https://apis.roblox.com/oauth";
const SCOPES = "openid profile";
const SESSION_COOKIE = "forge_rbx";
const FLOW_COOKIE = "forge_rbx_flow";
const SESSION_SECONDS = 90 * 24 * 60 * 60; // Roblox refresh tokens last 90 days
const FLOW_SECONDS = 10 * 60;
const EXPIRY_MARGIN_MS = 60_000;
const TIMEOUT_MS = 10_000;

type Config = {
  clientId: string;
  clientSecret: string | undefined;
  redirectUri: URL;
  sessionSecret: string;
  secure: boolean;
};

type Tokens = { accessToken: string; refreshToken: string; expiresAt: number; scopes: string[] };
type Stored = Tokens & { profile: RobloxProfile };
type Flow = { state: string; verifier: string };

export type Env = Record<string, string | undefined>;

export function readConfig(env: Env): { config: Config } | { missing: string[] } {
  const clientId = env.ROBLOX_CLIENT_ID?.trim();
  const redirect = env.ROBLOX_REDIRECT_URI?.trim();
  const sessionSecret = env.ROBLOX_SESSION_SECRET?.trim();
  const missing: string[] = [];
  let redirectUri: URL | null = null;
  if (!clientId) missing.push("ROBLOX_CLIENT_ID");
  try {
    redirectUri = redirect ? new URL(redirect) : null;
  } catch {
    redirectUri = null;
  }
  const local = redirectUri?.hostname === "localhost";
  if (!redirectUri || (redirectUri.protocol !== "https:" && !local)) missing.push("ROBLOX_REDIRECT_URI");
  if (!sessionSecret || sessionSecret.length < 32) missing.push("ROBLOX_SESSION_SECRET");
  if (missing.length > 0 || !clientId || !redirectUri || !sessionSecret) return { missing };
  return {
    config: {
      clientId,
      clientSecret: env.ROBLOX_CLIENT_SECRET?.trim() || undefined,
      redirectUri,
      sessionSecret,
      secure: redirectUri.protocol === "https:",
    },
  };
}

class RobloxError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string) {
    super(`Roblox request failed (${status} ${code})`); // never includes tokens
    this.status = status;
    this.code = code;
  }
}

async function call(path: string, init: RequestInit): Promise<Record<string, unknown>> {
  const response = await fetch(`${BASE}${path}`, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  const text = await response.text();
  let body: Record<string, unknown> = {};
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    if (response.ok) throw new RobloxError(502, "bad_response");
  }
  if (!response.ok) {
    throw new RobloxError(response.status, typeof body.error === "string" ? body.error : "http_error");
  }
  return body;
}

function form(config: Config, fields: Record<string, string>): RequestInit {
  const body = new URLSearchParams({ client_id: config.clientId, ...fields });
  if (config.clientSecret) body.set("client_secret", config.clientSecret);
  return { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body };
}

async function requestTokens(config: Config, fields: Record<string, string>): Promise<Tokens> {
  const body = await call("/v1/token", form(config, fields));
  if (typeof body.access_token !== "string" || typeof body.refresh_token !== "string") {
    throw new RobloxError(502, "bad_response");
  }
  const lifetime = Number(body.expires_in) || 899;
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token,
    expiresAt: Date.now() + lifetime * 1000,
    scopes: typeof body.scope === "string" ? body.scope.split(" ") : [],
  };
}

async function fetchProfile(accessToken: string): Promise<RobloxProfile> {
  const body = await call("/v1/userinfo", { headers: { authorization: `Bearer ${accessToken}` } });
  const text = (value: unknown) => (typeof value === "string" && value ? value : null);
  const userId = text(body.sub);
  if (!userId) throw new RobloxError(502, "bad_response");
  const username = text(body.preferred_username) ?? "";
  return {
    userId,
    username,
    displayName: text(body.nickname) ?? text(body.name) ?? username,
    avatarUrl: text(body.picture),
    profileUrl: text(body.profile),
  };
}

/**
 * Roblox refresh tokens work once. Parallel requests carrying the same cookie
 * share one refresh, and the result is kept briefly for stragglers. This is per
 * server instance, which covers one person using one phone.
 */
const refreshes = new Map<string, Promise<Tokens>>();

function refresh(config: Config, refreshToken: string): Promise<Tokens> {
  const id = createHash("sha256").update(refreshToken).digest("hex");
  let pending = refreshes.get(id);
  if (!pending) {
    pending = requestTokens(config, { grant_type: "refresh_token", refresh_token: refreshToken });
    refreshes.set(id, pending);
    pending.then(
      () => setTimeout(() => refreshes.delete(id), 30_000).unref(),
      () => refreshes.delete(id),
    );
  }
  return pending;
}

function noStore(extra?: Record<string, string>): Headers {
  return new Headers({ "cache-control": "no-store", "referrer-policy": "no-referrer", ...extra });
}

function json(body: unknown, headers = noStore(), status = 200): Response {
  headers.set("content-type", "application/json");
  return new Response(JSON.stringify(body), { status, headers });
}

function redirect(location: string, headers = noStore()): Response {
  headers.set("location", location);
  return new Response(null, { status: 302, headers });
}

function requestHost(request: Request): string {
  return (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    new URL(request.url).host
  );
}

export async function handleLogin(request: Request, env: Env): Promise<Response> {
  const result = readConfig(env);
  if ("missing" in result) return redirect("/account?error=not_configured");
  const { config } = result;

  // The state cookie must be set on the same host Roblox will send the user back to.
  const url = new URL(request.url);
  if (requestHost(request) !== config.redirectUri.host && !url.searchParams.has("canonical")) {
    return redirect(`${config.redirectUri.origin}/api/roblox/login?canonical=1`);
  }

  const flow: Flow = {
    state: randomBytes(32).toString("base64url"),
    verifier: randomBytes(48).toString("base64url"),
  };
  const headers = noStore();
  await writeSealed(headers, request, FLOW_COOKIE, flow, config.sessionSecret, FLOW_SECONDS, config.secure);
  const query = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri.href,
    scope: SCOPES,
    response_type: "code",
    state: flow.state,
    code_challenge: createHash("sha256").update(flow.verifier).digest("base64url"),
    code_challenge_method: "S256",
  });
  return redirect(`${BASE}/v1/authorize?${query}`, headers);
}

function sameText(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function handleCallback(request: Request, env: Env): Promise<Response> {
  const result = readConfig(env);
  if ("missing" in result) return redirect("/account?error=not_configured");
  const { config } = result;
  const params = new URL(request.url).searchParams;
  const flow = await readSealed<Flow>(request, FLOW_COOKIE, config.sessionSecret);
  const headers = noStore();
  const fail = (code: string) => redirect(`/account?error=${code}`, headers);

  const state = params.get("state");
  // Reject before clearing anything, so a forged callback cannot cancel a real sign-in.
  if (!flow || !state || !sameText(state, flow.state)) return fail("state");
  clearCookie(headers, request, FLOW_COOKIE, config.secure);

  if (params.get("error")) return fail(params.get("error") === "access_denied" ? "denied" : "roblox");
  const code = params.get("code");
  if (!code) return fail("roblox");

  try {
    const tokens = await requestTokens(config, {
      grant_type: "authorization_code",
      code,
      code_verifier: flow.verifier,
      redirect_uri: config.redirectUri.href,
    });
    const stored: Stored = { ...tokens, profile: await fetchProfile(tokens.accessToken) };
    await writeSealed(headers, request, SESSION_COOKIE, stored, config.sessionSecret, SESSION_SECONDS, config.secure);
  } catch (error) {
    console.error("[roblox] sign-in failed:", error instanceof Error ? error.message : "unknown");
    return fail("exchange");
  }
  return redirect("/account?connected=1", headers);
}

export async function handleSession(request: Request, env: Env): Promise<Response> {
  const result = readConfig(env);
  if ("missing" in result) return json({ state: "not_configured", missing: result.missing } satisfies RobloxSession);
  const { config } = result;
  let stored = await readSealed<Stored>(request, SESSION_COOKIE, config.sessionSecret);
  const headers = noStore();
  if (!stored) return json({ state: "disconnected" } satisfies RobloxSession);

  let changed = false;
  const renew = async (current: Stored): Promise<Stored> => {
    const tokens = await refresh(config, current.refreshToken);
    changed = true;
    return { ...tokens, profile: current.profile };
  };

  let problem: string | null = null;
  try {
    if (stored.expiresAt - EXPIRY_MARGIN_MS <= Date.now()) stored = await renew(stored);
    try {
      const profile = await fetchProfile(stored.accessToken);
      if (JSON.stringify(profile) !== JSON.stringify(stored.profile)) changed = true;
      stored = { ...stored, profile };
    } catch (error) {
      if (!(error instanceof RobloxError && error.status === 401) || changed) throw error;
      stored = await renew(stored);
      stored = { ...stored, profile: await fetchProfile(stored.accessToken) };
    }
  } catch (error) {
    const rejected =
      error instanceof RobloxError && (error.code === "invalid_grant" || error.status === 401);
    if (rejected) {
      clearCookie(headers, request, SESSION_COOKIE, config.secure);
      return json({ state: "expired" } satisfies RobloxSession, headers);
    }
    problem = "Roblox could not be reached, so this is the last information it returned.";
  }

  // Saved even after a later failure: the old refresh token is already spent.
  if (changed) {
    await writeSealed(headers, request, SESSION_COOKIE, stored, config.sessionSecret, SESSION_SECONDS, config.secure);
  }
  const { profile, scopes } = stored;
  const session: RobloxSession = problem
    ? { state: "unreachable", profile, scopes, message: problem }
    : { state: "connected", profile, scopes, checkedAt: Date.now() };
  return json(session, headers);
}

function isSameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = request.headers.get("origin");
  try {
    return Boolean(origin) && new URL(origin as string).host === requestHost(request);
  } catch {
    return false;
  }
}

/** `disconnect` revokes Forge's access at Roblox; `logout` only forgets this device. */
export async function handleEnd(request: Request, env: Env, mode: "logout" | "disconnect"): Promise<Response> {
  if (!isSameOrigin(request)) return json({ ok: false, error: "Cross-site request refused." }, noStore(), 403);
  const result = readConfig(env);
  if ("missing" in result) return json({ ok: false, error: "Roblox sign-in is not set up." }, noStore(), 400);
  const { config } = result;
  const headers = noStore();

  if (mode === "disconnect") {
    const stored = await readSealed<Stored>(request, SESSION_COOKIE, config.sessionSecret);
    if (!stored) return json({ ok: false, error: "There is no connected account to disconnect." }, headers, 409);
    try {
      await call("/v1/token/revoke", form(config, { token: stored.refreshToken }));
    } catch (error) {
      console.error("[roblox] revoke failed:", error instanceof Error ? error.message : "unknown");
      return json(
        { ok: false, error: "Roblox did not confirm the disconnect. Try again, or remove Forge in your Roblox account settings." },
        headers,
        502,
      );
    }
  }
  clearCookie(headers, request, SESSION_COOKIE, config.secure);
  clearCookie(headers, request, FLOW_COOKIE, config.secure);
  return json({ ok: true }, headers);
}
