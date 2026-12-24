import { r as __toESM } from "../_runtime.mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as TriangleAlert, l as Smartphone } from "../_libs/lucide-react.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { n as jwtDecrypt, t as EncryptJWT } from "../_libs/jose.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-ycfQLNhv.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	import_react.useEffect(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
/** Full screen + landscape lock. Android Chrome only allows the lock while full screen or installed. */
async function enterLandscape() {
	try {
		if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
	} catch {}
	try {
		const orientation = screen.orientation;
		if (!orientation.lock) throw new Error("unsupported");
		await orientation.lock("landscape");
		return null;
	} catch {
		return "This browser cannot lock rotation. Turn auto-rotate on and hold the phone sideways.";
	}
}
/** Covers the app on a phone held upright. CSS decides when it shows. */
function RotateGate() {
	const [message, setMessage] = import_react.useState(null);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "rotate-gate fixed inset-0 z-[100] flex-col items-center justify-center gap-4 bg-bg px-8 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, {
				className: "size-12 rotate-90 text-accent-text",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-lg font-semibold text-fg",
				children: "Turn your phone sideways"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted",
				children: "Forge is built for landscape."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				className: "h-12 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg",
				onClick: async () => setMessage(await enterLandscape()),
				children: "Full screen landscape"
			}),
			message ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted",
				children: message
			}) : null
		]
	});
}
var styles_default = "/assets/styles-BugaU7B1.css";
var APP_NAME = "Forge Studio";
var Route$7 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Forge Studio is an unofficial mobile place editor for landscape phones."
			},
			{
				name: "theme-color",
				content: "#101217"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/forge.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ import_jsx_runtime.jsxs("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("head", { children: /* @__PURE__ */ import_jsx_runtime.jsx(HeadContent, {}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("body", { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(PreviewHostBridge, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(RotateGate, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AuthProvider, { children: /* @__PURE__ */ import_jsx_runtime.jsx(Outlet, {}) }),
			/* @__PURE__ */ import_jsx_runtime.jsx(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-DO4nuFD5.mjs");
var Route$6 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./account-CXIJlNh6.mjs");
var Route$5 = createFileRoute("/account")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
/**
* Encrypted HttpOnly cookies. Roblox tokens live only inside these, so page
* JavaScript can never read them. Large values are split across numbered
* cookies because browsers cap a single cookie at about 4 KB.
*/
var CHUNK = 3500;
var MAX_CHUNKS = 5;
function key(secret) {
	return createHash("sha256").update(secret).digest();
}
function parseCookies(request) {
	const jar = /* @__PURE__ */ new Map();
	for (const part of (request.headers.get("cookie") ?? "").split(";")) {
		const at = part.indexOf("=");
		if (at > 0) jar.set(part.slice(0, at).trim(), part.slice(at + 1).trim());
	}
	return jar;
}
async function readSealed(request, name, secret) {
	const jar = parseCookies(request);
	let token = "";
	for (let i = 0; i < MAX_CHUNKS; i += 1) {
		const chunk = jar.get(`${name}.${i}`);
		if (!chunk) break;
		token += chunk;
	}
	if (!token) return null;
	try {
		const { payload } = await jwtDecrypt(token, key(secret), { audience: name });
		return payload.data;
	} catch {
		return null;
	}
}
function serialize(name, value, maxAge, secure) {
	return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}
function clearCookie(headers, request, name, secure, from = 0) {
	const jar = parseCookies(request);
	for (let i = from; i < MAX_CHUNKS; i += 1) if (jar.has(`${name}.${i}`)) headers.append("set-cookie", serialize(`${name}.${i}`, "", 0, secure));
}
async function writeSealed(headers, request, name, data, secret, maxAge, secure) {
	const token = await new EncryptJWT({ data }).setProtectedHeader({
		alg: "dir",
		enc: "A256GCM"
	}).setAudience(name).setIssuedAt().setExpirationTime(`${maxAge}s`).encrypt(key(secret));
	const count = Math.ceil(token.length / CHUNK);
	if (count > MAX_CHUNKS) throw new Error("Session is too large to store.");
	for (let i = 0; i < count; i += 1) headers.append("set-cookie", serialize(`${name}.${i}`, token.slice(i * CHUNK, (i + 1) * CHUNK), maxAge, secure));
	clearCookie(headers, request, name, secure, count);
}
/**
* Roblox OAuth 2.0 (authorization code + PKCE). Server only.
* https://create.roblox.com/docs/cloud/auth/oauth2-reference
*/
var BASE = "https://apis.roblox.com/oauth";
var SCOPES = "openid profile";
var SESSION_COOKIE = "forge_rbx";
var FLOW_COOKIE = "forge_rbx_flow";
var SESSION_SECONDS = 7776e3;
var FLOW_SECONDS = 600;
var EXPIRY_MARGIN_MS = 6e4;
var TIMEOUT_MS = 1e4;
function readConfig(env) {
	const clientId = env.ROBLOX_CLIENT_ID?.trim();
	const redirect = env.ROBLOX_REDIRECT_URI?.trim();
	const sessionSecret = env.ROBLOX_SESSION_SECRET?.trim();
	const missing = [];
	let redirectUri = null;
	if (!clientId) missing.push("ROBLOX_CLIENT_ID");
	try {
		redirectUri = redirect ? new URL(redirect) : null;
	} catch {
		redirectUri = null;
	}
	const local = redirectUri?.hostname === "localhost";
	if (!redirectUri || redirectUri.protocol !== "https:" && !local) missing.push("ROBLOX_REDIRECT_URI");
	if (!sessionSecret || sessionSecret.length < 32) missing.push("ROBLOX_SESSION_SECRET");
	if (missing.length > 0 || !clientId || !redirectUri || !sessionSecret) return { missing };
	return { config: {
		clientId,
		clientSecret: env.ROBLOX_CLIENT_SECRET?.trim() || void 0,
		redirectUri,
		sessionSecret,
		secure: redirectUri.protocol === "https:"
	} };
}
var RobloxError = class extends Error {
	status;
	code;
	constructor(status, code) {
		super(`Roblox request failed (${status} ${code})`);
		this.status = status;
		this.code = code;
	}
};
async function call(path, init) {
	const response = await fetch(`${BASE}${path}`, {
		...init,
		signal: AbortSignal.timeout(TIMEOUT_MS)
	});
	const text = await response.text();
	let body = {};
	try {
		body = text ? JSON.parse(text) : {};
	} catch {
		if (response.ok) throw new RobloxError(502, "bad_response");
	}
	if (!response.ok) throw new RobloxError(response.status, typeof body.error === "string" ? body.error : "http_error");
	return body;
}
function form(config, fields) {
	const body = new URLSearchParams({
		client_id: config.clientId,
		...fields
	});
	if (config.clientSecret) body.set("client_secret", config.clientSecret);
	return {
		method: "POST",
		headers: { "content-type": "application/x-www-form-urlencoded" },
		body
	};
}
async function requestTokens(config, fields) {
	const body = await call("/v1/token", form(config, fields));
	if (typeof body.access_token !== "string" || typeof body.refresh_token !== "string") throw new RobloxError(502, "bad_response");
	const lifetime = Number(body.expires_in) || 899;
	return {
		accessToken: body.access_token,
		refreshToken: body.refresh_token,
		expiresAt: Date.now() + lifetime * 1e3,
		scopes: typeof body.scope === "string" ? body.scope.split(" ") : []
	};
}
async function fetchProfile(accessToken) {
	const body = await call("/v1/userinfo", { headers: { authorization: `Bearer ${accessToken}` } });
	const text = (value) => typeof value === "string" && value ? value : null;
	const userId = text(body.sub);
	if (!userId) throw new RobloxError(502, "bad_response");
	const username = text(body.preferred_username) ?? "";
	return {
		userId,
		username,
		displayName: text(body.nickname) ?? text(body.name) ?? username,
		avatarUrl: text(body.picture),
		profileUrl: text(body.profile)
	};
}
/**
* Roblox refresh tokens work once. Parallel requests carrying the same cookie
* share one refresh, and the result is kept briefly for stragglers. This is per
* server instance, which covers one person using one phone.
*/
var refreshes = /* @__PURE__ */ new Map();
function refresh(config, refreshToken) {
	const id = createHash("sha256").update(refreshToken).digest("hex");
	let pending = refreshes.get(id);
	if (!pending) {
		pending = requestTokens(config, {
			grant_type: "refresh_token",
			refresh_token: refreshToken
		});
		refreshes.set(id, pending);
		pending.then(() => setTimeout(() => refreshes.delete(id), 3e4).unref(), () => refreshes.delete(id));
	}
	return pending;
}
function noStore(extra) {
	return new Headers({
		"cache-control": "no-store",
		"referrer-policy": "no-referrer",
		...extra
	});
}
function json(body, headers = noStore(), status = 200) {
	headers.set("content-type", "application/json");
	return new Response(JSON.stringify(body), {
		status,
		headers
	});
}
function redirect(location, headers = noStore()) {
	headers.set("location", location);
	return new Response(null, {
		status: 302,
		headers
	});
}
function requestHost(request) {
	return request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host;
}
async function handleLogin(request, env) {
	const result = readConfig(env);
	if ("missing" in result) return redirect("/account?error=not_configured");
	const { config } = result;
	const url = new URL(request.url);
	if (requestHost(request) !== config.redirectUri.host && !url.searchParams.has("canonical")) return redirect(`${config.redirectUri.origin}/api/roblox/login?canonical=1`);
	const flow = {
		state: randomBytes(32).toString("base64url"),
		verifier: randomBytes(48).toString("base64url")
	};
	const headers = noStore();
	await writeSealed(headers, request, FLOW_COOKIE, flow, config.sessionSecret, FLOW_SECONDS, config.secure);
	return redirect(`${BASE}/v1/authorize?${new URLSearchParams({
		client_id: config.clientId,
		redirect_uri: config.redirectUri.href,
		scope: SCOPES,
		response_type: "code",
		state: flow.state,
		code_challenge: createHash("sha256").update(flow.verifier).digest("base64url"),
		code_challenge_method: "S256"
	})}`, headers);
}
function sameText(a, b) {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}
async function handleCallback(request, env) {
	const result = readConfig(env);
	if ("missing" in result) return redirect("/account?error=not_configured");
	const { config } = result;
	const params = new URL(request.url).searchParams;
	const flow = await readSealed(request, FLOW_COOKIE, config.sessionSecret);
	const headers = noStore();
	const fail = (code) => redirect(`/account?error=${code}`, headers);
	const state = params.get("state");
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
			redirect_uri: config.redirectUri.href
		});
		await writeSealed(headers, request, SESSION_COOKIE, {
			...tokens,
			profile: await fetchProfile(tokens.accessToken)
		}, config.sessionSecret, SESSION_SECONDS, config.secure);
	} catch (error) {
		console.error("[roblox] sign-in failed:", error instanceof Error ? error.message : "unknown");
		return fail("exchange");
	}
	return redirect("/account?connected=1", headers);
}
async function handleSession(request, env) {
	const result = readConfig(env);
	if ("missing" in result) return json({
		state: "not_configured",
		missing: result.missing
	});
	const { config } = result;
	let stored = await readSealed(request, SESSION_COOKIE, config.sessionSecret);
	const headers = noStore();
	if (!stored) return json({ state: "disconnected" });
	let changed = false;
	const renew = async (current) => {
		const tokens = await refresh(config, current.refreshToken);
		changed = true;
		return {
			...tokens,
			profile: current.profile
		};
	};
	let problem = null;
	try {
		if (stored.expiresAt - EXPIRY_MARGIN_MS <= Date.now()) stored = await renew(stored);
		try {
			const profile = await fetchProfile(stored.accessToken);
			if (JSON.stringify(profile) !== JSON.stringify(stored.profile)) changed = true;
			stored = {
				...stored,
				profile
			};
		} catch (error) {
			if (!(error instanceof RobloxError && error.status === 401) || changed) throw error;
			stored = await renew(stored);
			stored = {
				...stored,
				profile: await fetchProfile(stored.accessToken)
			};
		}
	} catch (error) {
		if (error instanceof RobloxError && (error.code === "invalid_grant" || error.status === 401)) {
			clearCookie(headers, request, SESSION_COOKIE, config.secure);
			return json({ state: "expired" }, headers);
		}
		problem = "Roblox could not be reached, so this is the last information it returned.";
	}
	if (changed) await writeSealed(headers, request, SESSION_COOKIE, stored, config.sessionSecret, SESSION_SECONDS, config.secure);
	const { profile, scopes } = stored;
	return json(problem ? {
		state: "unreachable",
		profile,
		scopes,
		message: problem
	} : {
		state: "connected",
		profile,
		scopes,
		checkedAt: Date.now()
	}, headers);
}
function isSameOrigin(request) {
	const site = request.headers.get("sec-fetch-site");
	if (site) return site === "same-origin";
	const origin = request.headers.get("origin");
	try {
		return Boolean(origin) && new URL(origin).host === requestHost(request);
	} catch {
		return false;
	}
}
/** `disconnect` revokes Forge's access at Roblox; `logout` only forgets this device. */
async function handleEnd(request, env, mode) {
	if (!isSameOrigin(request)) return json({
		ok: false,
		error: "Cross-site request refused."
	}, noStore(), 403);
	const result = readConfig(env);
	if ("missing" in result) return json({
		ok: false,
		error: "Roblox sign-in is not set up."
	}, noStore(), 400);
	const { config } = result;
	const headers = noStore();
	if (mode === "disconnect") {
		const stored = await readSealed(request, SESSION_COOKIE, config.sessionSecret);
		if (!stored) return json({
			ok: false,
			error: "There is no connected account to disconnect."
		}, headers, 409);
		try {
			await call("/v1/token/revoke", form(config, { token: stored.refreshToken }));
		} catch (error) {
			console.error("[roblox] revoke failed:", error instanceof Error ? error.message : "unknown");
			return json({
				ok: false,
				error: "Roblox did not confirm the disconnect. Try again, or remove Forge in your Roblox account settings."
			}, headers, 502);
		}
	}
	clearCookie(headers, request, SESSION_COOKIE, config.secure);
	clearCookie(headers, request, FLOW_COOKIE, config.secure);
	return json({ ok: true }, headers);
}
var Route$4 = createFileRoute("/api/roblox/callback")({ server: { handlers: { GET: ({ request }) => handleCallback(request, process.env) } } });
var Route$3 = createFileRoute("/api/roblox/disconnect")({ server: { handlers: { POST: ({ request }) => handleEnd(request, process.env, "disconnect") } } });
var Route$2 = createFileRoute("/api/roblox/login")({ server: { handlers: { GET: ({ request }) => handleLogin(request, process.env) } } });
var Route$1 = createFileRoute("/api/roblox/logout")({ server: { handlers: { POST: ({ request }) => handleEnd(request, process.env, "logout") } } });
var Route = createFileRoute("/api/roblox/session")({ server: { handlers: { GET: ({ request }) => handleSession(request, process.env) } } });
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	AccountRoute: Route$5.update({
		id: "/account",
		path: "/account",
		getParentRoute: () => Route$7
	}),
	ApiRobloxCallbackRoute: Route$4.update({
		id: "/api/roblox/callback",
		path: "/api/roblox/callback",
		getParentRoute: () => Route$7
	}),
	ApiRobloxDisconnectRoute: Route$3.update({
		id: "/api/roblox/disconnect",
		path: "/api/roblox/disconnect",
		getParentRoute: () => Route$7
	}),
	ApiRobloxLoginRoute: Route$2.update({
		id: "/api/roblox/login",
		path: "/api/roblox/login",
		getParentRoute: () => Route$7
	}),
	ApiRobloxLogoutRoute: Route$1.update({
		id: "/api/roblox/logout",
		path: "/api/roblox/logout",
		getParentRoute: () => Route$7
	}),
	ApiRobloxSessionRoute: Route.update({
		id: "/api/roblox/session",
		path: "/api/roblox/session",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { enterLandscape as n, router_exports as t };
