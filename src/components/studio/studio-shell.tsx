import { useEffect, useState } from "react";
import { BottomPanel } from "@/components/studio/bottom-panel";
import { StudioDialog, type StudioDialogKind } from "@/components/studio/dialogs";
import { SideDock } from "@/components/studio/dock";
import { Explorer } from "@/components/studio/explorer";
import { Properties } from "@/components/studio/properties";
import { Toolbar } from "@/components/studio/toolbar";
import { ToolStrip } from "@/components/studio/tool-strip";
import { Viewport } from "@/components/studio/viewport";
import { bindStudioPersistence, isSceneObjectId, useStudio } from "@/lib/studio/store";

const READY = "Forge 3D Studio ready. Drag to orbit, pinch to zoom, tap objects to select.";

function isTextInput(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function StudioShell() {
  const [dialog, setDialog] = useState<StudioDialogKind | null>(null);
  const previewMode = useStudio((state) => state.previewMode);

  useEffect(() => {
    const stop = bindStudioPersistence();
    const { logs, log } = useStudio.getState();
    if (!logs.some((line) => line.message === READY)) log(READY, "stage");
    return stop;
  }, []);

  // Global keyboard shortcuts (desktop / Bluetooth keyboard on tablets)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTextInput(event.target)) return;
      const store = useStudio.getState();
      const mod = event.metaKey || event.ctrlKey;

      if (mod && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) store.redo();
        else store.undo();
        return;
      }
      if (mod && event.key.toLowerCase() === "y") {
        event.preventDefault();
        store.redo();
        return;
      }
      if (mod && event.key.toLowerCase() === "d") {
        event.preventDefault();
        store.duplicateObject();
        return;
      }
      if (mod && event.key.toLowerCase() === "s") {
        event.preventDefault();
        store.saveLocalProject();
        return;
      }

      switch (event.key.toLowerCase()) {
        case "1":
        case "q":
          store.setTool("select");
          break;
        case "2":
        case "w":
        case "g":
          store.setTool("move");
          break;
        case "3":
        case "e":
        case "r":
          store.setTool("rotate");
          break;
        case "4":
        case "s":
          store.setTool("scale");
          break;
        case "f":
          store.focusObject(isSceneObjectId(store.selectedId) ? store.selectedId : null);
          break;
        case "delete":
        case "backspace":
          if (isSceneObjectId(store.selectedId)) {
            event.preventDefault();
            store.deleteObject();
          }
          break;
        case "escape":
          if (store.previewMode) store.setPreviewMode(false);
          else store.select("workspace");
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="safe-area flex h-dvh w-screen flex-col overflow-hidden bg-bg text-fg">
      {!previewMode ? (
        <>
          <Toolbar onOpen={setDialog} />
          <ToolStrip />
        </>
      ) : null}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {!previewMode ? (
          <SideDock side="explorer" label="Explorer">
            <Explorer />
          </SideDock>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 overflow-hidden">
            <Viewport />
          </div>
          {!previewMode ? <BottomPanel /> : null}
        </div>
        {!previewMode ? (
          <SideDock side="properties" label="Properties">
            <Properties />
          </SideDock>
        ) : null}
      </div>
      <StudioDialog kind={dialog} onKind={setDialog} onClose={() => setDialog(null)} />
    </div>
  );
}
