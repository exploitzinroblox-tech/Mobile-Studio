import { useRef } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { Resizer } from "@/components/studio/dock";
import { Output } from "@/components/studio/output";
import { cn } from "@/lib/cn";
import { useStudio, type BottomTab } from "@/lib/studio/store";

const TABS: { id: BottomTab; label: string }[] = [
  { id: "output", label: "Output" },
  { id: "script", label: "Script Editor" },
];

export function BottomPanel() {
  const open = useStudio((state) => state.panels.output);
  const size = useStudio((state) => state.sizes.output);
  const tab = useStudio((state) => state.bottomTab);
  const resize = useStudio((state) => state.resize);
  const togglePanel = useStudio((state) => state.togglePanel);
  const openTab = useStudio((state) => state.openTab);
  const clearLogs = useStudio((state) => state.clearLogs);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={ref}
      className="flex shrink-0 flex-col border-t border-line bg-bg"
      style={open ? { height: `${size}%` } : undefined}
    >
      {open ? (
        <Resizer
          label="Resize bottom panel"
          axis="y"
          value={size}
          onDrag={(event) => {
            const parent = ref.current?.parentElement?.getBoundingClientRect();
            if (parent) resize("output", ((parent.bottom - event.clientY) / parent.height) * 100);
          }}
          onStep={(step) => resize("output", size - step)}
        />
      ) : null}
      <div className="flex h-9 shrink-0 items-center bg-surface">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={open && tab === item.id}
            className={cn("h-9 px-3.5 text-xs font-medium", open && tab === item.id ? "text-accent-text" : "text-muted hover:text-fg")}
            onClick={() => openTab(item.id)}
          >
            {item.label}
          </button>
        ))}
        <div className="ml-auto flex">
          {open && tab === "output" ? (
            <button type="button" className="grid size-9 place-items-center text-muted hover:text-fg" aria-label="Clear output" onClick={clearLogs}>
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            className="grid size-9 place-items-center text-muted hover:text-fg"
            aria-label={open ? "Collapse bottom panel" : "Expand bottom panel"}
            onClick={() => togglePanel("output")}
          >
            {open ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="min-h-0 flex-1 overflow-hidden">
          {tab === "output" ? (
            <Output />
          ) : (
            <p className="p-3 text-xs text-muted">Luau script editing is planned for a future update.</p>
          )}
        </div>
      ) : null}
    </section>
  );
}
