import { useCallback, useEffect, useState } from "react";
import type { RobloxSession } from "@/lib/roblox/types";

export type SessionView = RobloxSession | { state: "loading" } | { state: "error"; message: string };

export function useRobloxSession() {
  const [session, setSession] = useState<SessionView>({ state: "loading" });

  const reload = useCallback(async () => {
    try {
      const response = await fetch("/api/roblox/session", { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      setSession((await response.json()) as RobloxSession);
    } catch {
      setSession({ state: "error", message: "Could not reach the Forge server. Check your connection." });
    }
  }, []);

  useEffect(() => {
    void reload();
    const onVisible = () => {
      if (document.visibilityState === "visible") void reload();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [reload]);

  return { session, reload };
}

export async function endRobloxSession(mode: "logout" | "disconnect"): Promise<string | null> {
  try {
    const response = await fetch(`/api/roblox/${mode}`, { method: "POST" });
    const body = (await response.json()) as { ok: boolean; error?: string };
    return body.ok ? null : (body.error ?? "The request failed.");
  } catch {
    return "Could not reach the Forge server. Check your connection.";
  }
}
