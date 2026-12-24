import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  Box,
  ChevronDown,
  Copy,
  Globe,
  Grid3x3,
  Magnet,
  Maximize2,
  MousePointer2,
  Move,
  RotateCw,
  Trash2,
} from "lucide-react";
import { ShapeIcon } from "@/components/studio/class-icon";
import { cn } from "@/lib/cn";
import { SHAPES, type ToolMode } from "@/lib/studio/scene-types";
import { useStudio } from "@/lib/studio/store";

const TOOL_ITEMS: { id: ToolMode; label: string; shortcut: string; Icon: typeof MousePointer2 }[] = [
  { id: "select", label: "Select", shortcut: "1", Icon: MousePointer2 },
  { id: "move", label: "Move", shortcut: "2", Icon: Move },
  { id: "rotate", label: "Rotate", shortcut: "3", Icon: RotateCw },
  { id: "scale", label: "Scale", shortcut: "4", Icon: Maximize2 },
];

export function ToolStrip() {
  const tool = useStudio((state) => state.tool);
  const setTool = useStudio((state) => state.setTool);
  const transformSpace = useStudio((state) => state.transformSpace);
  const setTransformSpace = useStudio((state) => state.setTransformSpace);
  const snap = useStudio((state) => state.snap);
  const setSnap = useStudio((state) => state.setSnap);
  const showGrid = useStudio((state) => state.showGrid);
  const toggleGrid = useStudio((state) => state.toggleGrid);
  const addObject = useStudio((state) => state.addObject);
  const duplicateObject = useStudio((state) => state.duplicateObject);
  const deleteObject = useStudio((state) => state.deleteObject);
  const hasSelection = useStudio((state) =>
    state.objects.some((o) => o.id === state.selectedId),
  );

  return (
    <div
      role="toolbar"
      aria-label="3D editing tools"
      className="flex h-10 shrink-0 items-center gap-1 overflow-x-auto overscroll-x-contain border-b border-line bg-bg px-1.5"
    >
      {/* Core transform tools */}
      <div className="flex shrink-0 items-center gap-0.5">
        {TOOL_ITEMS.map(({ id, label, shortcut, Icon }) => {
          const active = tool === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={active}
              title={`${label} (${shortcut})`}
              onClick={() => setTool(id)}
              className={cn(
                "flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
                active
                  ? "bg-accent text-accent-fg"
                  : "text-muted hover:bg-raised hover:text-fg",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span className="hidden min-[680px]:inline">{label}</span>
            </button>
          );
        })}
      </div>

      <Divider />

      {/* Insert Part / Shapes */}
      <div className="flex shrink-0 items-center">
        <button
          type="button"
          onClick={() => addObject("Part")}
          className="flex h-8 shrink-0 items-center gap-1.5 rounded-l-md bg-raised px-2.5 text-xs font-medium text-fg hover:bg-overlay"
          title="Insert Part"
        >
          <Box className="size-3.5 text-accent-text" aria-hidden="true" />
          <span>Part</span>
        </button>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger
            aria-label="Insert shape"
            title="More shapes"
            className="grid h-8 w-7 shrink-0 place-items-center rounded-r-md border-l border-line bg-raised text-muted hover:bg-overlay hover:text-fg"
          >
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              sideOffset={4}
              align="start"
              className="z-50 min-w-44 rounded-lg bg-overlay p-1 shadow-pop"
            >
              {SHAPES.map((shape) => (
                <DropdownMenu.Item
                  key={shape}
                  className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md px-3 text-sm text-fg outline-none data-[highlighted]:bg-raised"
                  onSelect={() => addObject(shape)}
                >
                  <ShapeIcon shape={shape} className="size-4 text-accent-text" />
                  <span>{shape}</span>
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      <Divider />

      {/* Duplicate & Delete */}
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          disabled={!hasSelection}
          aria-label="Duplicate selected"
          title="Duplicate (Ctrl+D)"
          onClick={() => duplicateObject()}
          className="grid h-8 w-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35"
        >
          <Copy className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={!hasSelection}
          aria-label="Delete selected"
          title="Delete"
          onClick={() => deleteObject()}
          className="grid h-8 w-9 shrink-0 place-items-center rounded-md text-red-400 hover:bg-raised hover:text-red-300 disabled:text-muted disabled:opacity-35"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <Divider />

      {/* Space, Snap, Grid toggles */}
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <button
          type="button"
          aria-label={`Transform space: ${transformSpace}`}
          title="Toggle World / Local space"
          onClick={() => setTransformSpace(transformSpace === "world" ? "local" : "world")}
          className="flex h-8 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-muted hover:bg-raised hover:text-fg"
        >
          <Globe className="size-3.5" aria-hidden="true" />
          <span className="capitalize">{transformSpace}</span>
        </button>
        <button
          type="button"
          aria-label="Toggle snapping"
          aria-pressed={snap.enabled}
          title={`Snap: ${snap.enabled ? `${snap.moveStep} / ${snap.rotateStep}°` : "Off"}`}
          onClick={() => setSnap({ enabled: !snap.enabled })}
          className={cn(
            "flex h-8 shrink-0 items-center gap-1 rounded-md border px-2 text-[11px] font-medium",
            snap.enabled
              ? "border-accent/60 bg-accent/15 text-accent-text"
              : "border-line bg-surface text-muted hover:bg-raised hover:text-fg",
          )}
        >
          <Magnet className="size-3.5" aria-hidden="true" />
          <span className="hidden min-[780px]:inline">
            {snap.enabled ? `${snap.moveStep}` : "Snap"}
          </span>
        </button>
        <button
          type="button"
          aria-label="Toggle grid"
          aria-pressed={showGrid}
          title="Toggle grid"
          onClick={toggleGrid}
          className={cn(
            "grid h-8 w-9 shrink-0 place-items-center rounded-md border",
            showGrid
              ? "border-accent/60 bg-accent/15 text-accent-text"
              : "border-line bg-surface text-muted hover:bg-raised hover:text-fg",
          )}
        >
          <Grid3x3 className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function Divider() {
  return <span className="mx-0.5 h-5 w-px shrink-0 bg-line" aria-hidden="true" />;
}
