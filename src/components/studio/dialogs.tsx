import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { STAGES } from "@/lib/studio/stages";
import { cleanProjectName, useStudio } from "@/lib/studio/store";

export type StudioDialogKind = "new" | "rename" | "about";

export function StudioDialog({
  kind,
  onClose,
}: {
  kind: StudioDialogKind | null;
  onKind: (kind: StudioDialogKind) => void;
  onClose: () => void;
}) {
  const projectName = useStudio((state) => state.projectName);
  const newProject = useStudio((state) => state.newProject);
  const renameProject = useStudio((state) => state.renameProject);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (kind === "new") setDraft("");
    if (kind === "rename") setDraft(projectName);
    setError("");
  }, [kind, projectName]);

  function submitName() {
    const name = cleanProjectName(draft);
    if (!name) {
      setError("Use 1 to 48 characters.");
      return;
    }
    if (kind === "new") newProject(name);
    if (kind === "rename") renameProject(name);
    onClose();
  }

  const naming = kind === "new" || kind === "rename";
  const title =
    kind === "new"
      ? "New project"
      : kind === "rename"
        ? "Rename project"
        : "Forge Studio";

  return (
    <Dialog.Root
      open={kind !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-scrim" />
        <Dialog.Content className="studio-dialog fixed top-1/2 right-4 left-4 z-50 mx-auto max-w-md -translate-y-1/2 overflow-y-auto rounded-xl bg-surface p-5 shadow-pop">
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-lg font-semibold text-balance text-fg">{title}</Dialog.Title>
            <Dialog.Close
              className="grid size-10 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg"
              aria-label="Close"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {naming ? (
            <form
              className="mt-4"
              onSubmit={(event) => {
                event.preventDefault();
                submitName();
              }}
            >
              <Dialog.Description className="text-sm text-pretty text-muted">
                {kind === "new"
                  ? "Starts a fresh baseplate with a SpawnPad saved locally on this device."
                  : "Updates the project name shown in the toolbar and exported JSON file."}
              </Dialog.Description>
              <label className="mt-4 block text-sm text-muted" htmlFor="project-name">
                Project name
              </label>
              <input
                id="project-name"
                value={draft}
                maxLength={48}
                autoComplete="off"
                onChange={(event) => {
                  setDraft(event.target.value);
                  setError("");
                }}
                className="mt-1 h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg outline-none focus:border-accent"
              />
              {error ? <p className="mt-2 text-sm text-accent-text">{error}</p> : null}
              <div className="mt-5 flex justify-end gap-2">
                <Dialog.Close className="h-11 rounded-md bg-raised px-4 text-sm font-medium text-fg">
                  Cancel
                </Dialog.Close>
                <button type="submit" className="h-11 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg">
                  {kind === "new" ? "Create" : "Rename"}
                </button>
              </div>
            </form>
          ) : null}

          {kind === "about" ? (
            <>
              <Dialog.Description className="mt-3 text-sm text-pretty text-muted">
                Unofficial mobile 3D place editor built for landscape phones and tablets. Works offline locally
                without Roblox login. Not affiliated with Roblox.
              </Dialog.Description>
              <ol className="mt-4 flex flex-col gap-3">
                {STAGES.map((stage) => (
                  <li key={stage.id} className="flex gap-3">
                    <span
                      className={cn(
                        "w-6 shrink-0 font-mono text-xs tabular-nums pt-0.5",
                        stage.live ? "text-accent-text" : "text-faint",
                      )}
                    >
                      {stage.id}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-fg">
                        {stage.title}
                        {stage.live ? <span className="ml-2 text-xs font-medium text-accent-text">Live</span> : null}
                      </span>
                      <span className="block text-xs text-pretty text-muted">{stage.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
