import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { handleCallback, handleEnd, handleLogin, handleSession } from "./oauth.server.ts";

const env = {
  ROBLOX_CLIENT_ID: "123",
  ROBLOX_REDIRECT_URI: "https://forge.test/api/roblox/callback",
  ROBLOX_SESSION_SECRET: "x".repeat(40),
};
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

type Call = { path: string; body: URLSearchParams };

let issued = 0;
function roblox(options: { lifetime?: number; fail?: Record<string, [number, object]> } = {}) {
  const calls: Call[] = [];
  const spent = new Set<string>();
  globalThis.fetch = async (input, init) => {
    const path = new URL(String(input)).pathname;
    const body = new URLSearchParams(init?.body as URLSearchParams | undefined);
    calls.push({ path, body });
    const failure = options.fail?.[path];
    if (failure) return Response.json(failure[1], { status: failure[0] });
    if (path === "/oauth/v1/token") {
      const old = body.get("refresh_token");
      if (old && spent.has(old)) return Response.json({ error: "invalid_grant" }, { status: 400 });
      if (old) spent.add(old);
      issued += 1;
      // long tokens force the session across several cookies
      return Response.json({
        access_token: `access-${issued}-${"a".repeat(2500)}`,
        refresh_token: `refresh-${issued}-${"r".repeat(1500)}`,
        expires_in: options.lifetime ?? 899,
        scope: "openid profile",
      });
    }
    if (path === "/oauth/v1/userinfo") {
      return Response.json({ sub: "42", preferred_username: "builder", nickname: "The Builder", picture: null });
    }
    return new Response("", { status: 200 });
  };
  return calls;
}

const jar = new Map<string, string>();
function store(response: Response) {
  for (const cookie of response.headers.getSetCookie()) {
    const [pair] = cookie.split(";");
    const at = pair.indexOf("=");
    if (/Max-Age=0/.test(cookie)) jar.delete(pair.slice(0, at));
    else jar.set(pair.slice(0, at), pair.slice(at + 1));
  }
}
function request(path: string, init: RequestInit = {}) {
  return new Request(`https://forge.test${path}`, {
    ...init,
    headers: { cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; "), host: "forge.test", ...init.headers },
  });
}

async function signIn() {
  jar.clear();
  const login = await handleLogin(request("/api/roblox/login"), env);
  store(login);
  const authorize = new URL(login.headers.get("location")!);
  const callback = await handleCallback(
    request(`/api/roblox/callback?code=abc&state=${authorize.searchParams.get("state")}`),
    env,
  );
  store(callback);
  return { login, authorize, callback };
}

const session = async () => {
  const response = await handleSession(request("/api/roblox/session"), env);
  store(response);
  return response.json();
};
const post = { method: "POST", headers: { "sec-fetch-site": "same-origin" } };

describe("Roblox OAuth", () => {
  it("lists missing settings instead of pretending", async () => {
    const response = await handleSession(request("/api/roblox/session"), {});
    assert.deepEqual(await response.json(), {
      state: "not_configured",
      missing: ["ROBLOX_CLIENT_ID", "ROBLOX_REDIRECT_URI", "ROBLOX_SESSION_SECRET"],
    });
  });

  it("uses PKCE S256, verifies state, and keeps tokens encrypted and HttpOnly", async () => {
    const calls = roblox();
    const { authorize, callback } = await signIn();
    assert.equal(authorize.origin + authorize.pathname, "https://apis.roblox.com/oauth/v1/authorize");
    assert.equal(authorize.searchParams.get("code_challenge_method"), "S256");
    assert.equal(authorize.searchParams.get("scope"), "openid profile");
    const verifier = calls[0].body.get("code_verifier")!;
    assert.equal(createHash("sha256").update(verifier).digest("base64url"), authorize.searchParams.get("code_challenge"));
    assert.equal(calls[0].body.has("client_secret"), false);
    assert.equal(callback.headers.get("location"), "/account?connected=1");
    for (const cookie of callback.headers.getSetCookie()) {
      assert.match(cookie, /HttpOnly; SameSite=Lax/);
      assert.match(cookie, /Secure/);
      assert.ok(cookie.length < 4096);
      assert.doesNotMatch(cookie, /access-1|refresh-1/);
    }
    const body = await session();
    assert.equal(body.state, "connected");
    assert.equal(body.profile.userId, "42");
    assert.doesNotMatch(JSON.stringify(body), /access-|refresh-/);
  });

  it("rejects a callback whose state does not match, without exchanging the code", async () => {
    const calls = roblox();
    jar.clear();
    store(await handleLogin(request("/api/roblox/login"), env));
    const response = await handleCallback(request("/api/roblox/callback?code=abc&state=forged"), env);
    assert.equal(response.headers.get("location"), "/account?error=state");
    assert.equal(calls.length, 0);
  });

  it("rotates an expired token once, even for parallel requests", async () => {
    const calls = roblox({ lifetime: 1 });
    await signIn();
    const [a, b] = await Promise.all([
      handleSession(request("/api/roblox/session"), env),
      handleSession(request("/api/roblox/session"), env),
    ]);
    assert.equal((await a.json()).state, "connected");
    assert.equal((await b.json()).state, "connected");
    assert.equal(calls.filter((c) => c.body.get("grant_type") === "refresh_token").length, 1);
  });

  it("reports expiry and clears cookies when Roblox rejects the refresh token", async () => {
    roblox({ lifetime: 1 });
    await signIn();
    roblox({ fail: { "/oauth/v1/token": [400, { error: "invalid_grant" }] } });
    assert.equal((await session()).state, "expired");
    assert.equal(jar.size, 0);
  });

  it("keeps the session when Roblox is down", async () => {
    roblox();
    await signIn();
    roblox({ fail: { "/oauth/v1/userinfo": [503, {}] } });
    assert.equal((await session()).state, "unreachable");
    assert.ok(jar.size > 0);
  });

  it("disconnect revokes at Roblox; logout does not; a failed revoke is reported", async () => {
    roblox();
    await signIn();
    roblox({ fail: { "/oauth/v1/token/revoke": [500, {}] } });
    const failed = await handleEnd(request("/api/roblox/disconnect", post), env, "disconnect");
    assert.equal(failed.status, 502);
    assert.ok(jar.size > 0);

    let calls = roblox();
    store(await handleEnd(request("/api/roblox/disconnect", post), env, "disconnect"));
    assert.equal(calls[0].path, "/oauth/v1/token/revoke");
    assert.equal(jar.size, 0);

    await signIn();
    calls = roblox();
    store(await handleEnd(request("/api/roblox/logout", post), env, "logout"));
    assert.equal(calls.length, 0);
    assert.equal(jar.size, 0);
  });

  it("refuses cross-site logout", async () => {
    const response = await handleEnd(
      request("/api/roblox/logout", { method: "POST", headers: { "sec-fetch-site": "cross-site" } }),
      env,
      "logout",
    );
    assert.equal(response.status, 403);
  });
});
