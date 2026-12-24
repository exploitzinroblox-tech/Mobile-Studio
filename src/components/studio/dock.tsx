import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { PanelLeft, PanelRight } from "lucide-react";
import { useStudio, type SideId } from "@/lib/studio/store";

/** A collapsible, finger-resizable side panel. Width is a share of the screen so the viewport stays largest. */
export function SideDock({ side, label, children }: { side: SideId; label: string; children: ReactNode }) {
  const open = useStudio((state) => state.panels[side]);
  const size = useStudio((state) => state.sizes[side]);
  const togglePanel = useStudio((state) => state.togglePanel);
  const resize = useStudio((state) => state.resize);
  const left = side === "explorer";
  const Icon = left ? PanelLeft : PanelRight;

  if (!open) {
    return (
      <button
        type="button"
        aria-label={`Show ${label}`}
        className={`flex w-9 shrink-0 items-start justify-center bg-surface pt-2.5 text-faint hover:bg-raised hover:text-fg ${left ? "border-r" : "border-l"} border-line`}
        onClick={() => togglePanel(side)}
      >
        <Icon className="size-4" aria-hidden="true" />
      </button>
    );
  }

  const handle = (
    <Resizer
      label={`Resize ${label}`}
      axis="x"
      value={size}
      onDrag={(event) =>
        resize(side, ((left ? event.clientX : window.innerWidth - event.clientX) / window.innerWidth) * 100)
      }
      onStep={(step) => resize(side, size + (left ? step : -step))}
    />
  );

  return (
    <>
      {left ? null : handle}
      <aside className="min-w-36 shrink-0 overflow-hidden" style={{ width: `${size}%` }} aria-label={label}>
        {children}
      </aside>
      {left ? handle : null}
    </>
  );
}

export function Resizer({
  label,
  axis,
  value,
  onDrag,
  onStep,
}: {
  label: string;
  axis: "x" | "y";
  value: number;
  onDrag: (event: ReactPointerEvent) => void;
  onStep: (step: number) => void;
}) {
  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={Math.round(value)}
      aria-orientation={axis === "x" ? "vertical" : "horizontal"}
      className={`relative z-20 shrink-0 touch-none bg-line ${axis === "x" ? "w-px cursor-col-resize" : "h-px cursor-row-resize"}`}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) onDrag(event);
      }}
      onKeyDown={(event) => {
        const forward = axis === "x" ? "ArrowRight" : "ArrowDown";
        const back = axis === "x" ? "ArrowLeft" : "ArrowUp";
        if (event.key === forward) onStep(2);
        if (event.key === back) onStep(-2);
      }}
    >
      {/* wider invisible touch target */}
      <span className={`absolute ${axis === "x" ? "-inset-x-2.5 inset-y-0" : "-inset-y-2.5 inset-x-0"}`} />
    </div>
  );
}
