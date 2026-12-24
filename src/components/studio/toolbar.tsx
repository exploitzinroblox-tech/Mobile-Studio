import { useState, type ReactNode } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Link } from "@tanstack/react-router";
import { CircleUserRound, Play, Save, Upload } from "lucide-react";
import { noteUnavailable, type StudioDialogKind } from "@/components/studio/dialogs";
import { cn } from "@/lib/cn";
import { enterLandscape } from "@/lib/landscape";
import { useRobloxSession } from "@/lib/roblox/client";
import { useStudio, type PanelId } from "@/lib/studio/store";

const ITEM =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 text-left text-sm text-fg outline-none data-[highlighted]:bg-raised";

function MenuItem({
  label,
  detail,
  onSelect,
}: {
  label: string;
  detail?: string;
  onSelect: () => void;
}) {
  return (
    <DropdownMenu.Item className={ITEM} onSelect={onSelect}>
      <span className="flex-1">{label}</span>
      {detail ? <span className="text-xs text-faint">{detail}</span> : null}
    </DropdownMenu.Item>
  );
}

export function Toolbar({ onOpen }: { onOpen: (kind: StudioDialogKind) => void }) {
  const panels = useStudio((state) => state.panels);
  const togglePanel = useStudio((state) => state.togglePanel);
  const showAllPanels = useStudio((state) => state.showAllPanels);
  const expandAll = useStudio((state) => state.expandAll);
  const collapseAll = useStudio((state) => state.collapseAll);
  const clearLogs = useStudio((state) => state.clearLogs);
  const select = useStudio((state) => state.select);
  const log = useStudio((state) => state.log);
  const projectName = useStudio((state) => state.projectName);

  async function fullScreen() {
    const problem = await enterLandscape();
    if (problem) log(problem);
  }

  const shown = (panel: PanelId) => (panels[panel] ? "Shown" : "Hidden");

  return (
    <header className="flex h-12 shrink-0 items-center gap-1 border-b border-line bg-surface px-1">
      <button
        type="button"
        className="flex h-11 items-center gap-2 rounded-md px-2 hover:bg-raised"
        aria-label="About Forge"
        onClick={() => onOpen("about")}
      >
        <StudioMark />
        <span className="hidden text-sm font-semibold tracking-tight text-fg md:inline">Forge</span>
      </button>
      <Menu label="File">
        <MenuItem label="New project" onSelect={() => onOpen("new")} />
        <MenuItem label="Rename project" onSelect={() => onOpen("rename")} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="About this stage" onSelect={() => onOpen("about")} />
      </Menu>
      <Menu label="Edit">
        <MenuItem label="Select Workspace" onSelect={() => select("workspace")} />
        <MenuItem label="Expand all" onSelect={() => expandAll()} />
        <MenuItem label="Collapse all" onSelect={() => collapseAll()} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Clear output" onSelect={() => clearLogs()} />
      </Menu>
      <Menu label="View">
        <MenuItem label="Explorer" detail={shown("explorer")} onSelect={() => togglePanel("explorer")} />
        <MenuItem label="Properties" detail={shown("properties")} onSelect={() => togglePanel("properties")} />
        <MenuItem label="Output" detail={shown("output")} onSelect={() => togglePanel("output")} />
        <DropdownMenu.Separator className="my-1 h-px bg-line" />
        <MenuItem label="Full screen landscape" onSelect={() => void fullScreen()} />
        <MenuItem label="Reset layout" onSelect={() => showAllPanels()} />
      </Menu>
      <button
        type="button"
        className="h-11 min-w-0 flex-1 truncate px-2 text-center text-xs text-muted"
        aria-label={`Rename ${projectName}`}
        onClick={() => onOpen("rename")}
      >
        {projectName}
      </button>
      <ActionButtons onOpen={onOpen} />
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
      className="relative grid size-11 shrink-0 place-items-center rounded-md text-muted hover:bg-raised"
      aria-label={profile ? `Roblox account: ${profile.username}` : "Connect Roblox account"}
    >
      {profile?.avatarUrl && !broken ? (
        <img src={profile.avatarUrl} alt="" className="size-8 rounded-full bg-raised" onError={() => setBroken(true)} />
      ) : (
        <CircleUserRound className="size-6" aria-hidden="true" />
      )}
      {session.state === "connected" ? (
        <span className="absolute right-1 bottom-1 size-2.5 rounded-full border border-surface bg-emerald-400" />
      ) : null}
    </Link>
  );
}

function ActionButtons({ onOpen }: { onOpen: (kind: StudioDialogKind) => void }) {
  const actions = [
    { kind: "play", label: "Play", Icon: Play, tone: "bg-accent text-accent-fg" },
    { kind: "save", label: "Save", Icon: Save, tone: "bg-raised text-fg" },
    { kind: "publish", label: "Publish", Icon: Upload, tone: "bg-raised text-fg" },
  ] as const;

  return (
    <>
      {actions.map(({ kind, label, Icon, tone }) => (
        <button
          key={kind}
          type="button"
          aria-label={label}
          className={cn("flex h-10 min-w-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium", tone)}
          onClick={() => {
            noteUnavailable(kind);
            onOpen(kind);
          }}
        >
          <Icon className="size-4" aria-hidden="true" />
          <span className="hidden min-[760px]:inline">{label}</span>
        </button>
      ))}
    </>
  );
}

function Menu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="h-11 rounded-md px-3 text-sm font-medium text-muted hover:bg-raised hover:text-fg data-[state=open]:bg-raised data-[state=open]:text-fg">
        {label}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={6}
          align="start"
          className="z-50 min-w-56 rounded-lg bg-overlay p-1 shadow-pop"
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
