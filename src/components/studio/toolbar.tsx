import { useRef, useState, type ReactNode } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Link } from "@tanstack/react-router";
import {
  Check,
  CircleUserRound,
  Eye,
  Redo2,
  Save,
  Undo2,
} from "lucide-react";
import { ShapeIcon } from "@/components/studio/class-icon";
import type { StudioDialogKind } from "@/components/studio/dialogs";
import { cn } from "@/lib/cn";
import { enterLandscape } from "@/lib/landscape";
import { useRobloxSession } from "@/lib/roblox/client";
import { SHAPES } from "@/lib/studio/scene-types";
import { useStudio, type PanelId } from "@/lib/studio/store";

const ITEM =
  "flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-left text-sm text-fg outline-none data-[highlighted]:bg-raised data-[disabled]:opacity-40";

function MenuItem({
  label,
  detail,
  disabled,
  icon,
  onSelect,
}: {
  label: string;
  detail?: string;
  disabled?: boolean;
  icon?: ReactNode;
  onSelect: () => void;
}) {
  return (
    <DropdownMenu.Item className={ITEM} disabled={disabled} onSelect={onSelect}>
      {icon}
      <span className="flex-1">{label}</span>
      {detail ? <span className="font-mono text-[11px] text-faint">{detail}</span> : null}
    </DropdownMenu.Item>
  );
}

export function Toolbar({ onOpen }: { onOpen: (kind: StudioDialogKind) => void }) {
  const panels = useStudio((state) => state.panels);
  const togglePanel = useStudio((state) => state.togglePanel);
  const setPreviewMode = useStudio((state) => state.setPreviewMode);
  const showAllPanels = useStudio((state) => state.showAllPanels);
  const expandAll = useStudio((state) => state.expandAll);
  const collapseAll = useStudio((state) => state.collapseAll);
  const clearLogs = useStudio((state) => state.clearLogs);
  const select = useStudio((state) => state.select);
  const log = useStudio((state) => state.log);
  const projectName = useStudio((state) => state.projectName);
  const undo = useStudio((state) => state.undo);
  const redo = useStudio((state) => state.redo);
  const canUndo = useStudio((state) => state.historyPast.length > 0);
  const canRedo = useStudio((state) => state.historyFuture.length > 0);
  const addObject = useStudio((state) => state.addObject);
  const duplicateObject = useStudio((state) => state.duplicateObject);
  const deleteObject = useStudio((state) => state.deleteObject);
  const hasSelection = useStudio((state) =>
    state.objects.some((o) => o.id === state.selectedId),
  );
  const showGrid = useStudio((state) => state.showGrid);
  const toggleGrid = useStudio((state) => state.toggleGrid);
  const baseplateVisible = useStudio((state) => state.baseplateVisible);
  const setBaseplate = useStudio((state) => state.setBaseplate);
  const snapEnabled = useStudio((state) => state.snap.enabled);
  const setSnap = useStudio((state) => state.setSnap);
  const saveLocalProject = useStudio((state) => state.saveLocalProject);
  const exportProjectJson = useStudio((state) => state.exportProjectJson);
  const importProjectJson = useStudio((state) => state.importProjectJson);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [justSaved, setJustSaved] = useState(false);

  async function fullScreen() {
    const problem = await enterLandscape();
    if (problem) log(problem);
  }

  function handleSave() {
    saveLocalProject();
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1400);
  }

  function handleExport() {
    const json = exportProjectJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "forge-place";
    link.href = url;
    link.download = `${safeName}.forge.json`;
    link.click();
    URL.revokeObjectURL(url);
    log(`Exported "${safeName}.forge.json".`, "stage");
  }

  function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    file.text().then(
      (text) => {
        const res = importProjectJson(text);
        if (!res.ok) log(`Import failed: ${res.error}`, "info");
      },
      () => log("Import failed: could not read file.", "info"),
    );
  }

  const shown = (panel: PanelId) => (panels[panel] ? "Shown" : "Hidden");

  return (
    <header className="flex h-10 shrink-0 items-center gap-0.5 border-b border-line bg-surface px-1">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={handleImportFile}
      />
      <button
        type="button"
        className="flex h-9 items-center gap-1.5 rounded-md px-1.5 hover:bg-raised"
        aria-label="About Forge"
        onClick={() => onOpen("about")}
      >
        <StudioMark />
        <span className="hidden text-sm font-semibold tracking-tight text-fg lg:inline">Forge</span>
      </button>

      <Menu label="File">
        <MenuItem label="New project" onSelect={() => onOpen("new")} />
        <MenuItem label="Rename project" onSelect={() => onOpen("rename")} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Save on device" detail="Local" onSelect={handleSave} />
        <MenuItem label="Export JSON file" onSelect={handleExport} />
        <MenuItem
          label="Import JSON file"
          onSelect={() => fileInputRef.current?.click()}
        />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="About Forge Studio" onSelect={() => onOpen("about")} />
      </Menu>

      <Menu label="Edit">
        <MenuItem label="Undo" detail="Ctrl+Z" disabled={!canUndo} onSelect={undo} />
        <MenuItem label="Redo" detail="Ctrl+Y" disabled={!canRedo} onSelect={redo} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem
          label="Duplicate selected"
          detail="Ctrl+D"
          disabled={!hasSelection}
          onSelect={() => duplicateObject()}
        />
        <MenuItem
          label="Delete selected"
          detail="Del"
          disabled={!hasSelection}
          onSelect={() => deleteObject()}
        />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Select Workspace" onSelect={() => select("workspace")} />
        <MenuItem label="Expand all" onSelect={expandAll} />
        <MenuItem label="Collapse all" onSelect={collapseAll} />
        <MenuItem label="Clear output" onSelect={clearLogs} />
      </Menu>

      <Menu label="Insert">
        {SHAPES.map((shape) => (
          <MenuItem
            key={shape}
            label={shape}
            icon={<ShapeIcon shape={shape} className="size-4 text-accent-text" />}
            onSelect={() => addObject(shape)}
          />
        ))}
      </Menu>

      <Menu label="View">
        <MenuItem label="Explorer" detail={shown("explorer")} onSelect={() => togglePanel("explorer")} />
        <MenuItem label="Properties" detail={shown("properties")} onSelect={() => togglePanel("properties")} />
        <MenuItem label="Output" detail={shown("output")} onSelect={() => togglePanel("output")} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Grid" detail={showGrid ? "On" : "Off"} onSelect={toggleGrid} />
        <MenuItem
          label="Baseplate"
          detail={baseplateVisible ? "Shown" : "Hidden"}
          onSelect={() => setBaseplate({ visible: !baseplateVisible })}
        />
        <MenuItem
          label="Snapping"
          detail={snapEnabled ? "On" : "Off"}
          onSelect={() => setSnap({ enabled: !snapEnabled })}
        />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Full screen landscape" onSelect={() => void fullScreen()} />
        <MenuItem label="Reset layout" onSelect={showAllPanels} />
      </Menu>

      <button
        type="button"
        className="h-9 min-w-0 flex-1 truncate px-2 text-center text-xs text-muted hover:text-fg"
        aria-label={`Rename ${projectName}`}
        onClick={() => onOpen("rename")}
      >
        {projectName}
      </button>

      {/* Undo / Redo */}
      <button
        type="button"
        disabled={!canUndo}
        aria-label="Undo"
        title="Undo (Ctrl+Z)"
        onClick={undo}
        className="grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35"
      >
        <Undo2 className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        disabled={!canRedo}
        aria-label="Redo"
        title="Redo (Ctrl+Y)"
        onClick={redo}
        className="grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35"
      >
        <Redo2 className="size-4" aria-hidden="true" />
      </button>

      {/* Preview full 3D scene without chrome/gizmo */}
      <button
        type="button"
        aria-label="Preview scene"
        title="Hide panels & grid to preview"
        onClick={() => setPreviewMode(true)}
        className="flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-raised px-2.5 text-xs font-medium text-fg hover:bg-overlay"
      >
        <Eye className="size-3.5 text-accent-text" aria-hidden="true" />
        <span className="hidden min-[820px]:inline">Preview</span>
      </button>

      {/* Real local Save */}
      <button
        type="button"
        aria-label={justSaved ? "Saved locally" : "Save project"}
        title="Save project on this device"
        onClick={handleSave}
        className={cn(
          "ml-0.5 flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
          justSaved
            ? "bg-emerald-500/20 text-emerald-300"
            : "bg-accent text-accent-fg hover:brightness-110",
        )}
      >
        {justSaved ? (
          <Check className="size-3.5" aria-hidden="true" />
        ) : (
          <Save className="size-3.5" aria-hidden="true" />
        )}
        <span className="hidden min-[760px]:inline">{justSaved ? "Saved" : "Save"}</span>
      </button>

      <AccountButton />
    </header>
  );
}

function AccountButton() {
  const { session } = useRobloxSession();
  const profile = "profile" in session ? session.profile : null;
  const [broken, setBroken] = useState(false);
  return (
    <Link
      to="/account"
      className="relative grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised"
      aria-label={profile ? `Roblox account: ${profile.username}` : "Roblox account"}
      title={profile ? `Roblox: ${profile.username}` : "Roblox account (disconnected)"}
    >
      {profile?.avatarUrl && !broken ? (
        <img src={profile.avatarUrl} alt="" className="size-6 rounded-full bg-raised" onError={() => setBroken(true)} />
      ) : (
        <CircleUserRound className="size-5" aria-hidden="true" />
      )}
      {session.state === "connected" ? (
        <span className="absolute right-1 bottom-1 size-2 rounded-full border border-surface bg-emerald-400" />
      ) : null}
    </Link>
  );
}

function Menu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="h-9 rounded-md px-2 text-xs font-medium text-muted hover:bg-raised hover:text-fg data-[state=open]:bg-raised data-[state=open]:text-fg sm:px-2.5 sm:text-sm">
        {label}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={6}
          align="start"
          className="z-50 min-w-52 rounded-lg bg-overlay p-1 shadow-pop"
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function StudioMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" className="fill-accent" />
      <path
        d="M7.5 16.5v-9h5.2a2.7 2.7 0 0 1 0 5.4H7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="text-accent-fg"
      />
    </svg>
  );
}
