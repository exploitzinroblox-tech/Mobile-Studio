import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as ArrowLeft, R as CircleUserRound } from "../_libs/lucide-react.mjs";
import { n as useRobloxSession, t as endRobloxSession } from "./client-DCa2m3KV.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/account-CXIJlNh6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ERRORS = {
	denied: "You cancelled on Roblox, so nothing was connected.",
	state: "That sign-in link was old or did not match this browser. Start again from this screen.",
	exchange: "Roblox did not complete the sign-in. Try again. If it repeats, check the app settings on the server.",
	roblox: "Roblox returned an error during sign-in. Try again.",
	not_configured: "Roblox sign-in is not set up on this server yet."
};
var PRIMARY = "flex h-12 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-fg disabled:opacity-60";
var SECONDARY = "flex h-12 items-center justify-center rounded-md bg-raised px-5 text-sm font-medium text-fg disabled:opacity-60";
function Account() {
	const { session, reload } = useRobloxSession();
	const [notice, setNotice] = import_react.useState(null);
	const [busy, setBusy] = import_react.useState(false);
	const [origin, setOrigin] = import_react.useState("");
	import_react.useEffect(() => {
		setOrigin(window.location.origin);
		const code = new URLSearchParams(window.location.search).get("error");
		if (code) setNotice(ERRORS[code] ?? ERRORS.roblox);
		if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
	}, []);
	async function end(mode) {
		setBusy(true);
		setNotice(await endRobloxSession(mode));
		await reload();
		setBusy(false);
	}
	const profile = "profile" in session ? session.profile : null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
		className: "safe-area flex h-dvh flex-col bg-bg text-fg",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
			className: "flex h-12 shrink-0 items-center gap-2 border-b border-line bg-surface px-1",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/",
				className: "grid size-11 place-items-center rounded-md text-muted hover:bg-raised",
				"aria-label": "Back to studio",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, {
					className: "size-5",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "text-sm font-semibold",
				children: "Roblox account"
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "min-h-0 flex-1 overflow-y-auto p-4",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-2xl",
				children: [
					notice ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						role: "alert",
						className: "mb-3 rounded-md border border-line bg-raised px-3 py-2 text-sm",
						children: notice
					}) : null,
					session.state === "loading" ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-muted",
						children: "Checking your connection…"
					}) : null,
					session.state === "error" ? /* @__PURE__ */ import_jsx_runtime.jsx(Panel, {
						title: "Connection check failed",
						body: session.message,
						children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: PRIMARY,
							onClick: () => void reload(),
							children: "Try again"
						})
					}) : null,
					session.state === "disconnected" || session.state === "expired" ? /* @__PURE__ */ import_jsx_runtime.jsx(Panel, {
						title: session.state === "expired" ? "Your Roblox connection expired" : "Connect your Roblox account",
						body: "You sign in on Roblox’s own page, including any 2-step verification. Forge never asks for your password or codes. It requests only your user ID and public profile.",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/api/roblox/login",
							className: PRIMARY,
							children: session.state === "expired" ? "Reconnect with Roblox" : "Continue with Roblox"
						})
					}) : null,
					session.state === "not_configured" ? /* @__PURE__ */ import_jsx_runtime.jsx(Panel, {
						title: "Sign-in needs one-time setup",
						body: "Register an OAuth app in the Roblox Creator Dashboard (your account must be ID verified), then set these values on your server.",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "w-full text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-muted",
									children: "Redirect URL to register"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-mono break-all select-all",
									children: [origin, "/api/roblox/callback"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2 text-muted",
									children: "Missing or invalid server settings"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-mono break-all",
									children: session.missing.join(", ")
								})
							]
						})
					}) : null,
					profile ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid gap-4 sm:grid-cols-[auto_1fr]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Avatar, { profile }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
									className: "grid grid-cols-[8rem_1fr] gap-y-2 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Row, {
											label: "Status",
											value: session.state === "connected" ? "Connected" : "Connected, but Roblox is unreachable"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(Row, {
											label: "Username",
											value: profile.username ? `@${profile.username}` : "Not provided"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(Row, {
											label: "Display name",
											value: profile.displayName || "Not provided"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(Row, {
											label: "User ID",
											value: profile.userId
										})
									]
								}),
								session.state === "unreachable" ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2 text-sm text-muted",
									children: session.message
								}) : null,
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-4 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											className: SECONDARY,
											disabled: busy,
											onClick: () => void end("logout"),
											children: "Log out"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											className: SECONDARY,
											disabled: busy,
											onClick: () => void end("disconnect"),
											children: "Disconnect"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											className: SECONDARY,
											disabled: busy,
											onClick: () => void reload(),
											children: "Refresh"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-2 text-xs text-muted",
									children: "Log out forgets the account on this device. Disconnect also revokes Forge’s access at Roblox."
								})
							]
						})]
					}) : null
				]
			})
		})]
	});
}
function Panel({ title, body, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex flex-col items-start gap-3",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "text-lg font-semibold",
				children: title
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted",
				children: body
			}),
			children
		]
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
		className: "text-muted",
		children: label
	}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
		className: "min-w-0 break-words select-text",
		children: value
	})] });
}
function Avatar({ profile }) {
	const [broken, setBroken] = import_react.useState(false);
	return profile.avatarUrl && !broken ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
		src: profile.avatarUrl,
		alt: `${profile.displayName}’s Roblox avatar`,
		className: "size-28 rounded-xl bg-raised",
		onError: () => setBroken(true)
	}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "grid size-28 place-items-center rounded-xl bg-raised text-faint",
		"aria-label": "No avatar available",
		children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleUserRound, { className: "size-12" })
	});
}
export { Account as component };
