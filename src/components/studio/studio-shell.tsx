import { useEffect, useState } from "react";
import { BottomPanel } from "@/components/studio/bottom-panel";
import { StudioDialog, type StudioDialogKind } from "@/components/studio/dialogs";
import { SideDock } from "@/components/studio/dock";
import { Explorer } from "@/components/studio/explorer";
import { Properties } from "@/components/studio/properties";
import { Toolbar } from "@/components/studio/toolbar";
import { Viewport } from "@/components/studio/viewport";
import { bindStudioPersistence, useStudio } from "@/lib/studio/store";

const READY = "Forge Studio ready.";

export function StudioShell() {
  const [dialog, setDialog] = useState<StudioDialogKind | null>(null);

  useEffect(() => {
    const stop = bindStudioPersistence();
    const { logs, log } = useStudio.getState();
    if (!logs.some((line) => line.message === READY)) log(READY, "stage");
    return stop;
  }, []);

  return (
    <div className="safe-area flex h-dvh flex-col overflow-hidden bg-bg text-fg">
      <Toolbar onOpen={setDialog} />
      <div className="flex min-h-0 flex-1">
        <SideDock side="explorer" label="Explorer">
          <Explorer />
        </SideDock>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-h-0 flex-1">
            <Viewport />
          </div>
          <BottomPanel />
        </div>
        <SideDock side="properties" label="Properties">
          <Properties />
        </SideDock>
      </div>
      <StudioDialog kind={dialog} onKind={setDialog} onClose={() => setDialog(null)} />
    </div>
  );
}
