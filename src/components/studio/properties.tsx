import { CollapseButton } from "@/components/studio/collapse-button";
import { ClassIcon } from "@/components/studio/class-icon";
import { parentName, SERVICE_BY_ID } from "@/lib/studio/services";
import { useStudio } from "@/lib/studio/store";

export function Properties() {
  const selectedId = useStudio((state) => state.selectedId);
  const service = SERVICE_BY_ID.get(selectedId) ?? SERVICE_BY_ID.get("workspace");

  if (!service) return null;

  const fields = [
    { label: "Name", value: service.name },
    { label: "ClassName", value: service.className },
    { label: "Parent", value: parentName(service) },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line pl-3">
        <ClassIcon serviceClass={service.className} />
        <h2 className="min-w-0 flex-1 truncate text-sm font-medium text-fg">{service.name}</h2>
        <CollapseButton panel="properties" />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <dl>
          {fields.map((field) => (
            <div key={field.label} className="grid grid-cols-[2fr_3fr] gap-2 border-b border-line px-3 py-2.5">
              <dt className="text-sm text-muted">{field.label}</dt>
              <dd className="truncate text-sm text-fg select-text">{field.value}</dd>
            </div>
          ))}
        </dl>
        <p className="px-3 pt-3 text-sm text-pretty text-muted">{service.summary}</p>
        <p className="px-3 py-3 text-xs text-pretty text-faint">
          Read-only in this stage. Creating instances and editing position, size, color, and the other
          part fields comes later.
        </p>
      </div>
    </div>
  );
}
