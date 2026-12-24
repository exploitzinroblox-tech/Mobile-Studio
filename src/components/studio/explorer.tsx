import { useEffect, useRef, useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronRight, Eye, EyeOff, Lock, Pencil, Plus, Unlock } from "lucide-react";
import { CollapseButton } from "@/components/studio/collapse-button";
import { ClassIcon, ShapeIcon } from "@/components/studio/class-icon";
import { cn } from "@/lib/cn";
import { SHAPES, type SceneObject } from "@/lib/studio/scene-types";
import { childrenOf, type ServiceDef } from "@/lib/studio/services";
import { useStudio } from "@/lib/studio/store";

const INDENT = ["pl-0", "pl-3", "pl-6", "pl-9"] as const;

function SceneObjectRow({ obj, depth }: { obj: SceneObject; depth: number }) {
  const selected = useStudio((state) => state.selectedId === obj.id);
  const select = useStudio((state) => state.select);
  const renameObject = useStudio((state) => state.renameObject);
  const updateObject = useStudio((state) => state.updateObject);
  const focusObject = useStudio((state) => state.focusObject);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(obj.name);
  const rowRef = useRef<HTMLLIElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selected && rowRef.current) {
      rowRef.current.scrollIntoView({ block: "nearest" });
    }
  }, [selected]);

  useEffect(() => {
    if (editing) {
      setDraft(obj.name);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
    }
  }, [editing, obj.name]);

  function commitRename() {
    renameObject(obj.id, draft);
    setEditing(false);
  }

  const indent = INDENT[Math.min(depth, INDENT.length - 1)];

  return (
    <li ref={rowRef}>
      <div
        className={cn(
          "group relative flex min-h-9 items-center pr-1",
          indent,
          selected ? "bg-raised" : "hover:bg-raised/50",
        )}
      >
        {selected ? (
          <span
            className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-accent"
            aria-hidden="true"
          />
        ) : null}
        <span className="size-6 shrink-0" aria-hidden="true" />
        {editing ? (
          <form
            className="flex min-w-0 flex-1 items-center gap-1.5 py-0.5 pr-1"
            onSubmit={(event) => {
              event.preventDefault();
              commitRename();
            }}
          >
            <ShapeIcon shape={obj.shape} className="size-3.5 shrink-0 text-accent-text" />
            <input
              ref={inputRef}
              value={draft}
              maxLength={48}
              aria-label={`Rename ${obj.name}`}
              className="h-7 min-w-0 flex-1 rounded border border-accent bg-bg px-1.5 text-xs text-fg outline-none"
              onChange={(event) => setDraft(event.target.value)}
              onBlur={commitRename}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.stopPropagation();
                  setEditing(false);
                }
              }}
            />
          </form>
        ) : (
          <>
            <button
              type="button"
              className="flex min-h-9 min-w-0 flex-1 items-center gap-1.5 text-left"
              aria-current={selected ? "true" : undefined}
              onClick={() => select(obj.id)}
              onDoubleClick={() => {
                select(obj.id);
                focusObject(obj.id);
              }}
            >
              <span
                className="size-2.5 shrink-0 rounded-full border border-white/25"
                style={{ backgroundColor: obj.color, opacity: obj.visible ? 1 : 0.35 }}
                aria-hidden="true"
              />
              <ShapeIcon
                shape={obj.shape}
                className={cn(
                  "size-3.5 shrink-0",
                  selected ? "text-accent-text" : "text-muted",
                )}
              />
              <span
                className={cn(
                  "truncate text-xs",
                  selected ? "font-medium text-accent-text" : "text-fg",
                  !obj.visible && "opacity-50",
                )}
              >
                {obj.name}
              </span>
            </button>
            <div className={cn("flex shrink-0 items-center", selected ? "opacity-100" : "opacity-60")}>
              {selected ? (
                <button
                  type="button"
                  aria-label={`Rename ${obj.name}`}
                  title="Rename"
                  className="grid size-7 place-items-center rounded text-muted hover:bg-overlay hover:text-fg"
                  onClick={(event) => {
                    event.stopPropagation();
                    setEditing(true);
                  }}
                >
                  <Pencil className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                aria-label={obj.locked ? `Unlock ${obj.name}` : `Lock ${obj.name}`}
                title={obj.locked ? "Unlock" : "Lock"}
                className={cn(
                  "grid size-7 place-items-center rounded hover:bg-overlay",
                  obj.locked ? "text-amber-400" : "text-faint hover:text-fg",
                )}
                onClick={(event) => {
                  event.stopPropagation();
                  updateObject(
                    obj.id,
                    { locked: !obj.locked },
                    { recordHistory: true, logMessage: `${obj.locked ? "Unlocked" : "Locked"} "${obj.name}".` },
                  );
                }}
              >
                {obj.locked ? <Lock className="size-3" aria-hidden="true" /> : <Unlock className="size-3" aria-hidden="true" />}
              </button>
              <button
                type="button"
                aria-label={obj.visible ? `Hide ${obj.name}` : `Show ${obj.name}`}
                title={obj.visible ? "Hide" : "Show"}
                className={cn(
                  "grid size-7 place-items-center rounded hover:bg-overlay",
                  obj.visible ? "text-faint hover:text-fg" : "text-muted",
                )}
                onClick={(event) => {
                  event.stopPropagation();
                  updateObject(
                    obj.id,
                    { visible: !obj.visible },
                    { recordHistory: true, logMessage: `${obj.visible ? "Hidden" : "Shown"} "${obj.name}".` },
                  );
                }}
              >
                {obj.visible ? <Eye className="size-3.5" aria-hidden="true" /> : <EyeOff className="size-3.5" aria-hidden="true" />}
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}

function ServiceRow({ service, depth }: { service: ServiceDef; depth: number }) {
  const childServices = childrenOf(service.id);
  const objects = useStudio((state) => (service.id === "workspace" ? state.objects : null));
  const expanded = useStudio((state) => Boolean(state.expanded[service.id]));
  const selected = useStudio((state) => state.selectedId === service.id);
  const toggleExpanded = useStudio((state) => state.toggleExpanded);
  const select = useStudio((state) => state.select);

  const hasChildren = childServices.length > 0 || (objects !== null && objects.length > 0);
  const indent = INDENT[Math.min(depth, INDENT.length - 1)];

  return (
    <li>
      <div className={cn("relative flex min-h-9 items-stretch", indent, selected ? "bg-raised" : "hover:bg-raised/50")}>
        {selected ? (
          <span className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-accent" aria-hidden="true" />
        ) : null}
        {hasChildren ? (
          <button
            type="button"
            className="grid size-8 shrink-0 place-items-center text-muted hover:text-fg"
            aria-label={expanded ? `Collapse ${service.name}` : `Expand ${service.name}`}
            aria-expanded={expanded}
            onClick={() => toggleExpanded(service.id)}
          >
            <ChevronRight className={cn("size-3.5 transition-transform", expanded && "rotate-90")} />
          </button>
        ) : (
          <span className="size-8 shrink-0" aria-hidden="true" />
        )}
        <button
          type="button"
          className="flex min-h-9 min-w-0 flex-1 items-center gap-1.5 pr-2 text-left"
          aria-current={selected ? "true" : undefined}
          onClick={() => select(service.id)}
        >
          <ClassIcon
            serviceClass={service.className}
            className={cn("size-3.5 shrink-0", selected ? "text-accent-text" : "text-muted")}
          />
          <span className={cn("truncate text-xs", selected ? "font-medium text-accent-text" : "text-fg")}>
            {service.name}
          </span>
          {service.id === "workspace" && objects ? (
            <span className="ml-auto font-mono text-[10px] text-faint tabular-nums">
              {objects.length}
            </span>
          ) : null}
        </button>
      </div>
      {expanded && hasChildren ? (
        <ul role="group">
          {childServices.map((child) => (
            <ServiceRow key={child.id} service={child} depth={depth + 1} />
          ))}
          {objects?.map((obj) => (
            <SceneObjectRow key={obj.id} obj={obj} depth={depth + 1} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function Explorer() {
  const roots = childrenOf(null);
  const addObject = useStudio((state) => state.addObject);

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-line pl-2.5">
        <h2 className="text-xs font-semibold tracking-wide text-fg uppercase">Explorer</h2>
        <div className="flex items-center">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger
              aria-label="Insert object"
              title="Insert object"
              className="grid size-9 place-items-center text-accent-text hover:bg-raised"
            >
              <Plus className="size-4" aria-hidden="true" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                sideOffset={4}
                align="end"
                className="z-50 min-w-40 rounded-lg bg-overlay p-1 shadow-pop"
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
          <CollapseButton panel="explorer" />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1">
        <ul role="tree" aria-label="Place hierarchy">
          {roots.map((service) => (
            <ServiceRow key={service.id} service={service} depth={0} />
          ))}
        </ul>
      </div>
    </div>
  );
}
