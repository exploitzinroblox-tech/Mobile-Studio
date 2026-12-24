import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CircleUserRound } from "lucide-react";
import { endRobloxSession, useRobloxSession } from "@/lib/roblox/client";
import type { RobloxProfile } from "@/lib/roblox/types";

export const Route = createFileRoute("/account")({ component: Account });

const ERRORS: Record<string, string> = {
  denied: "You cancelled on Roblox, so nothing was connected.",
  state: "That sign-in link was old or did not match this browser. Start again from this screen.",
  exchange: "Roblox did not complete the sign-in. Try again. If it repeats, check the app settings on the server.",
  roblox: "Roblox returned an error during sign-in. Try again.",
  not_configured: "Roblox sign-in is not set up on this server yet.",
};

const PRIMARY = "flex h-12 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-fg disabled:opacity-60";
const SECONDARY = "flex h-12 items-center justify-center rounded-md bg-raised px-5 text-sm font-medium text-fg disabled:opacity-60";

function Account() {
  const { session, reload } = useRobloxSession();
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
    const code = new URLSearchParams(window.location.search).get("error");
    if (code) setNotice(ERRORS[code] ?? ERRORS.roblox);
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
  }, []);

  async function end(mode: "logout" | "disconnect") {
    setBusy(true);
    setNotice(await endRobloxSession(mode));
    await reload();
    setBusy(false);
  }

  const profile = "profile" in session ? session.profile : null;

  return (
    <main className="safe-area flex h-dvh flex-col bg-bg text-fg">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line bg-surface px-1">
        <Link to="/" className="grid size-11 place-items-center rounded-md text-muted hover:bg-raised" aria-label="Back to studio">
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-sm font-semibold">Roblox account</h1>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="mx-auto max-w-2xl">
          {notice ? (
            <p role="alert" className="mb-3 rounded-md border border-line bg-raised px-3 py-2 text-sm">
              {notice}
            </p>
          ) : null}

          {session.state === "loading" ? <p className="text-sm text-muted">Checking your connection…</p> : null}

          {session.state === "error" ? (
            <Panel title="Connection check failed" body={session.message}>
              <button type="button" className={PRIMARY} onClick={() => void reload()}>Try again</button>
            </Panel>
          ) : null}

          {session.state === "disconnected" || session.state === "expired" ? (
            <Panel
              title={session.state === "expired" ? "Your Roblox connection expired" : "Connect your Roblox account"}
              body="You sign in on Roblox’s own page, including any 2-step verification. Forge never asks for your password or codes. It requests only your user ID and public profile."
            >
              <a href="/api/roblox/login" className={PRIMARY}>
                {session.state === "expired" ? "Reconnect with Roblox" : "Continue with Roblox"}
              </a>
            </Panel>
          ) : null}

          {session.state === "not_configured" ? (
            <Panel
              title="Sign-in needs one-time setup"
              body="Register an OAuth app in the Roblox Creator Dashboard (your account must be ID verified), then set these values on your server."
            >
              <div className="w-full text-sm">
                <p className="text-muted">Redirect URL to register</p>
                <p className="font-mono break-all select-all">{origin}/api/roblox/callback</p>
                <p className="mt-2 text-muted">Missing or invalid server settings</p>
                <p className="font-mono break-all">{session.missing.join(", ")}</p>
              </div>
            </Panel>
          ) : null}

          {profile ? (
            <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
              <Avatar profile={profile} />
              <div className="min-w-0">
                <dl className="grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
                  <Row label="Status" value={session.state === "connected" ? "Connected" : "Connected, but Roblox is unreachable"} />
                  <Row label="Username" value={profile.username ? `@${profile.username}` : "Not provided"} />
                  <Row label="Display name" value={profile.displayName || "Not provided"} />
                  <Row label="User ID" value={profile.userId} />
                </dl>
                {session.state === "unreachable" ? <p className="mt-2 text-sm text-muted">{session.message}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" className={SECONDARY} disabled={busy} onClick={() => void end("logout")}>Log out</button>
                  <button type="button" className={SECONDARY} disabled={busy} onClick={() => void end("disconnect")}>Disconnect</button>
                  <button type="button" className={SECONDARY} disabled={busy} onClick={() => void reload()}>Refresh</button>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Log out forgets the account on this device. Disconnect also revokes Forge’s access at Roblox.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

function Panel({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-muted">{body}</p>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words select-text">{value}</dd>
    </>
  );
}

function Avatar({ profile }: { profile: RobloxProfile }) {
  const [broken, setBroken] = useState(false);
  return profile.avatarUrl && !broken ? (
    <img
      src={profile.avatarUrl}
      alt={`${profile.displayName}’s Roblox avatar`}
      className="size-28 rounded-xl bg-raised"
      onError={() => setBroken(true)}
    />
  ) : (
    <div className="grid size-28 place-items-center rounded-xl bg-raised text-faint" aria-label="No avatar available">
      <CircleUserRound className="size-12" />
    </div>
  );
}
