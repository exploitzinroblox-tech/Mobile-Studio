import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/client-DCa2m3KV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useRobloxSession() {
	const [session, setSession] = import_react.useState({ state: "loading" });
	const reload = import_react.useCallback(async () => {
		try {
			const response = await fetch("/api/roblox/session", { cache: "no-store" });
			if (!response.ok) throw new Error(String(response.status));
			setSession(await response.json());
		} catch {
			setSession({
				state: "error",
				message: "Could not reach the Forge server. Check your connection."
			});
		}
	}, []);
	import_react.useEffect(() => {
		reload();
		const onVisible = () => {
			if (document.visibilityState === "visible") reload();
		};
		document.addEventListener("visibilitychange", onVisible);
		return () => document.removeEventListener("visibilitychange", onVisible);
	}, [reload]);
	return {
		session,
		reload
	};
}
async function endRobloxSession(mode) {
	try {
		const body = await (await fetch(`/api/roblox/${mode}`, { method: "POST" })).json();
		return body.ok ? null : body.error ?? "The request failed.";
	} catch {
		return "Could not reach the Forge server. Check your connection.";
	}
}
export { useRobloxSession as n, endRobloxSession as t };
