import { ChevronRight } from "lucide-react";
import { CollapseButton } from "@/components/studio/collapse-button";
import { ClassIcon } from "@/components/studio/class-icon";
import { cn } from "@/lib/cn";
import { childrenOf, type ServiceDef } from "@/lib/studio/services";
import { useStudio } from "@/lib/studio/store";

const INDENT = ["pl-0", "pl-4", "pl-8", "pl-12"] as const;

function ServiceRow({ service, depth }: { service: ServiceDef; depth: number }) {
  const children = childrenOf(service.id);
  const expanded = useStudio((state) => Boolean(state.expanded[service.id]));
  const selected = useStudio((state) => state.selectedId === service.id);
  const toggleExpanded = useStudio((state) => state.toggleExpanded);
  const select = useStudio((state) => state.select);
  const hasChildren = children.length > 0;
  const indent = INDENT[Math.min(depth, INDENT.length - 1)];

  return (
    <li>
      <div className={cn("relative flex items-stretch", indent, selected && "bg-raised")}>
        {selected ? (
          <span className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-accent" aria-hidden="true" />
        ) : null}
        {hasChildren ? (
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center text-muted"
            aria-label={expanded ? `Collapse ${service.name}` : `Expand ${service.name}`}
            aria-expanded={expanded}
            onClick={() => toggleExpanded(service.id)}
          >
            <ChevronRight className={cn("size-4 transition-transform", expanded && "rotate-90")} />
          </button>
        ) : (
          <span className="size-11 shrink-0" aria-hidden="true" />
        )}
        <button
          type="button"
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2 pr-3 text-left"
          aria-current={selected ? "true" : undefined}
          onClick={() => select(service.id)}
        >
          <ClassIcon serviceClass={service.className} />
          <span className={cn("truncate text-sm", selected ? "text-accent-text" : "text-fg")}>{service.name}</span>
        </button>
      </div>
      {expanded && hasChildren ? (
        <ul role="group">
          {children.map((child) => (
            <ServiceRow key={child.id} service={child} depth={depth + 1} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function Explorer() {
  const roots = childrenOf(null);

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-line pl-3">
        <h2 className="text-sm font-medium text-fg">Explorer</h2>
        <CollapseButton panel="explorer" />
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
