import { X } from "lucide-react";
import { useStudio, type SideId } from "@/lib/studio/store";

export function CollapseButton({ panel }: { panel: SideId }) {
  const togglePanel = useStudio((state) => state.togglePanel);
  return (
    <button
      type="button"
      className="grid size-11 shrink-0 place-items-center text-muted"
      aria-label={`Collapse ${panel === "explorer" ? "Explorer" : "Properties"}`}
      onClick={() => togglePanel(panel)}
    >
      <X className="size-4" aria-hidden="true" />
    </button>
  );
}
