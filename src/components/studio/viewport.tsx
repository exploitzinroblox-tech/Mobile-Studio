import { useEffect, useRef, useState } from "react";
import { Crosshair, EyeOff, RotateCcw } from "lucide-react";
import { createViewportEngine, type AxisProjection } from "@/lib/studio/viewport-engine";
import { isSceneObjectId, useStudio } from "@/lib/studio/store";

const DEFAULT_AXES: AxisProjection = {
  x: [1, 0, 0],
  y: [0, 1, 0],
  z: [0, 0, 1],
};

export function Viewport() {
  const mountRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ReturnType<typeof createViewportEngine> | null>(null);
  const [axes, setAxes] = useState<AxisProjection>(DEFAULT_AXES);
  const [webglError, setWebglError] = useState<string | null>(null);

  const selectedId = useStudio((state) => state.selectedId);
  const objectCount = useStudio((state) => state.objects.length);
  const previewMode = useStudio((state) => state.previewMode);
  const setPreviewMode = useStudio((state) => state.setPreviewMode);
  const focusObject = useStudio((state) => state.focusObject);
  const tool = useStudio((state) => state.tool);
  const selectedObj = useStudio((state) =>
    state.objects.find((o) => o.id === state.selectedId),
  );

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    try {
      const engine = createViewportEngine({
        container: mount,
        onAxesUpdate: setAxes,
      });
      engineRef.current = engine;
      setWebglError(null);
      return () => {
        engine.dispose();
        engineRef.current = null;
      };
    } catch (error) {
      setWebglError(
        error instanceof Error ? error.message : "Could not initialize 3D WebGL viewport.",
      );
      return undefined;
    }
  }, []);

  return (
    <div className="relative h-full min-h-0 w-full touch-none overflow-hidden bg-[#1a2232] select-none">
      {/* Isolated WebGL canvas host */}
      <div ref={mountRef} className="absolute inset-0 touch-none" />

      {webglError ? (
        <div className="relative z-20 flex h-full flex-col items-center justify-center bg-bg/95 px-6 text-center">
          <p className="text-sm font-medium text-fg">3D viewport unavailable</p>
          <p className="mt-1 max-w-sm text-xs text-muted">{webglError}</p>
        </div>
      ) : null}

      {/* Exit preview mode pill when inspecting full screen */}
      {previewMode ? (
        <button
          type="button"
          onClick={() => setPreviewMode(false)}
          className="absolute top-2.5 right-2.5 z-20 flex h-10 items-center gap-2 rounded-md border border-line bg-[#181b22]/90 px-3.5 text-xs font-medium text-fg shadow-pop hover:bg-raised"
        >
          <EyeOff className="size-4 text-accent-text" aria-hidden="true" />
          Exit preview
        </button>
      ) : null}

      {/* Live 3D world axis triad */}
      <div
        className="pointer-events-none absolute bottom-2 left-2 z-10 rounded-md border border-white/10 bg-[#181b22]/85 p-1 shadow-pop"
        aria-hidden="true"
      >
        <AxisTriad axes={axes} />
      </div>

      {/* Subtle corner camera quick controls + status */}
      <div className="absolute right-2 bottom-2 z-10 flex items-center gap-1">
        {!previewMode && selectedObj ? (
          <div className="pointer-events-none hidden items-center gap-1.5 rounded-md border border-white/10 bg-[#181b22]/85 px-2.5 py-1.5 text-[11px] text-muted sm:flex">
            <span
              className="size-2.5 shrink-0 rounded-full border border-white/25"
              style={{ backgroundColor: selectedObj.color }}
            />
            <span className="max-w-28 truncate font-medium text-fg">{selectedObj.name}</span>
            <span className="font-mono text-faint tabular-nums">
              {selectedObj.locked ? "Locked" : tool.toUpperCase()}
            </span>
          </div>
        ) : !previewMode ? (
          <span className="pointer-events-none hidden rounded-md border border-white/10 bg-[#181b22]/85 px-2.5 py-1.5 text-[11px] text-muted sm:inline">
            {objectCount} {objectCount === 1 ? "object" : "objects"}
          </span>
        ) : null}

        <button
          type="button"
          aria-label="Focus selected"
          title="Focus selected (F)"
          className="grid size-9 place-items-center rounded-md border border-white/10 bg-[#181b22]/85 text-muted hover:bg-raised hover:text-fg"
          onClick={() => focusObject(isSceneObjectId(selectedId) ? selectedId : null)}
        >
          <Crosshair className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Reset camera"
          title="Reset camera"
          className="grid size-9 place-items-center rounded-md border border-white/10 bg-[#181b22]/85 text-muted hover:bg-raised hover:text-fg"
          onClick={() => engineRef.current?.resetCamera()}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function AxisTriad({ axes }: { axes: AxisProjection }) {
  const cx = 24;
  const cy = 24;
  const len = 17;
  const lines = [
    { key: "X", vec: axes.x, color: "#f87171" },
    { key: "Y", vec: axes.y, color: "#4ade80" },
    { key: "Z", vec: axes.z, color: "#60a5fa" },
  ].sort((a, b) => a.vec[2] - b.vec[2]);

  return (
    <svg viewBox="0 0 48 48" className="size-10">
      {lines.map(({ key, vec, color }) => {
        const ex = cx + vec[0] * len;
        const ey = cy - vec[1] * len;
        const tx = cx + vec[0] * (len + 6);
        const ty = cy - vec[1] * (len + 6);
        return (
          <g key={key}>
            <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={color} strokeWidth="2" strokeLinecap="round" />
            <text
              x={tx}
              y={ty + 3}
              textAnchor="middle"
              fill={color}
              fontSize="8"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {key}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="2" fill="#e8ecf4" />
    </svg>
  );
}
