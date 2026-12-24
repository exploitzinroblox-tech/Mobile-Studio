import { useState } from "react";
import { Smartphone } from "lucide-react";
import { enterLandscape } from "@/lib/landscape";

/** Covers the app on a phone held upright. CSS decides when it shows. */
export function RotateGate() {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <div className="rotate-gate fixed inset-0 z-[100] flex-col items-center justify-center gap-4 bg-bg px-8 text-center">
      <Smartphone className="size-12 rotate-90 text-accent-text" aria-hidden="true" />
      <p className="text-lg font-semibold text-fg">Turn your phone sideways</p>
      <p className="text-sm text-muted">Forge is built for landscape.</p>
      <button
        type="button"
        className="h-12 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg"
        onClick={async () => setMessage(await enterLandscape())}
      >
        Full screen landscape
      </button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </div>
  );
}
