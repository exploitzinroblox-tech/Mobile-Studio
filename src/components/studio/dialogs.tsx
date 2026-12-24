import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { STAGES } from "@/lib/studio/stages";
import { cleanProjectName, useStudio } from "@/lib/studio/store";

export type StudioDialogKind = "new" | "rename" | "play" | "save" | "publish" | "about";

const LATER = {
  play: {
    title: "Playtest is not built yet",
    body: "Play will open a separate preview with physics and a character, then return here without losing the place. It is not one of the numbered steps yet. Nothing is simulated from this button.",
    log: "Playtest requested. It is not built yet.",
  },
  save: {
    title: "Saving is not built yet",
    body: "Saving, opening and autosave are step 9. The project name and which panels are open stay on this device as shell preferences only. That is not a place file.",
    log: "Save requested. Project saving is step 9.",
  },
  publish: {
    title: "Publishing is not built yet",
    body: "Step 10 will upload a place file to Roblox through Open Cloud. This button does not contact Roblox and does not upload anything.",
    log: "Publish requested. Open Cloud upload is step 10.",
  },
} as const;

export function noteUnavailable(kind: keyof typeof LATER) {
  useStudio.getState().log(LATER[kind].log, "stage");
}

export function StudioDialog({
  kind,
  onKind,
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
  const later = kind === "play" || kind === "save" || kind === "publish" ? LATER[kind] : null;
  const title =
    kind === "new"
      ? "New project"
      : kind === "rename"
        ? "Rename project"
        : kind === "about"
          ? "Forge Studio"
          : (later?.title ?? "Forge Studio");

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
              className="grid size-11 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg"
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
                  ? "Starts a shell session and selects Workspace. This does not write a place file."
                  : "Changes the name shown in the shell. This does not rename a place file."}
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

          {later ? (
            <>
              <Dialog.Description className="mt-3 text-sm text-pretty text-muted">{later.body}</Dialog.Description>
              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  className="h-11 rounded-md bg-raised px-4 text-sm font-medium text-fg"
                  onClick={() => onKind("about")}
                >
                  See all stages
                </button>
                <Dialog.Close className="h-11 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg">
                  Close
                </Dialog.Close>
              </div>
            </>
          ) : null}

          {kind === "about" ? (
            <>
              <Dialog.Description className="mt-3 text-sm text-pretty text-muted">
                Unofficial mobile place editor. Not affiliated with Roblox. Steps 1 and 2 are built. It runs in the
                browser, is not yet an APK, and does not run Luau.
              </Dialog.Description>
              <ol className="mt-4 flex flex-col gap-3">
                {STAGES.map((stage) => (
                  <li key={stage.id} className="flex gap-3">
                    <span
                      className={cn(
                        "w-6 shrink-0 text-sm tabular-nums",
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
                      <span className="block text-sm text-pretty text-muted">{stage.detail}</span>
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
