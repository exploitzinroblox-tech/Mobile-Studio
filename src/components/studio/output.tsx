import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useStudio } from "@/lib/studio/store";

export function Output() {
  const logs = useStudio((state) => state.logs);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [logs]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1 font-mono" role="log" aria-live="polite">
        {logs.length === 0 ? (
          <p className="px-3 py-2 text-xs text-faint">No messages. Project actions will show up here.</p>
        ) : (
          logs.map((line) => (
            <p key={line.id} className="flex gap-3 px-3 py-1 text-xs">
              <time className="shrink-0 text-faint tabular-nums">{line.time}</time>
              <span className={cn("text-pretty", line.level === "stage" ? "text-accent-text" : "text-fg")}>
                {line.message}
              </span>
            </p>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
