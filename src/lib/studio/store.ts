import { create } from "zustand";
import { defaultExpanded, SERVICE_BY_ID } from "@/lib/studio/services";

export type LogLevel = "info" | "stage";

export type LogLine = {
  id: number;
  time: string;
  level: LogLevel;
  message: string;
};

export type PanelId = "explorer" | "properties" | "output";

export type PanelState = Record<PanelId, boolean>;
export type SideId = "explorer" | "properties";
export type BottomTab = "output" | "script";
/** Side widths are % of screen width; the bottom panel is % of the work area height. */
export type Sizes = Record<PanelId, number>;

const LIMITS: Record<PanelId, [number, number]> = {
  explorer: [18, 28],
  properties: [18, 28],
  output: [25, 55],
};
const INITIAL_SIZES: Sizes = { explorer: 22, properties: 24, output: 40 };

function clampSize(panel: PanelId, value: number): number {
  const [min, max] = LIMITS[panel];
  return Math.min(max, Math.max(min, value));
}

const STORAGE_KEY = "forge-studio-shell-v2";

type Persisted = {
  projectName: string;
  selectedId: string;
  expanded: Record<string, boolean>;
  panels: PanelState;
  sizes: Sizes;
};

type StudioState = Persisted & {
  logs: LogLine[];
  bottomTab: BottomTab;
  openTab: (tab: BottomTab) => void;
  resize: (panel: PanelId, value: number) => void;
  togglePanel: (panel: PanelId) => void;
  showAllPanels: () => void;
  select: (id: string) => void;
  toggleExpanded: (id: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  log: (message: string, level?: LogLevel) => void;
  clearLogs: () => void;
  newProject: (name: string) => void;
  renameProject: (name: string) => void;
};

const INITIAL_PANELS: PanelState = {
  explorer: true,
  properties: true,
  output: false, // short landscape screens: keep the viewport tall until asked for
};

function stamp(): string {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function sanitize(raw: unknown): Partial<Persisted> | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const patch: Partial<Persisted> = {};

  if (typeof value.projectName === "string") {
    const name = value.projectName.trim().replace(/\s+/g, " ");
    if (name && name.length <= 48) patch.projectName = name;
  }

  if (typeof value.selectedId === "string" && SERVICE_BY_ID.has(value.selectedId)) {
    patch.selectedId = value.selectedId;
  }

  if (value.expanded && typeof value.expanded === "object") {
    const expanded: Record<string, boolean> = {};
    const source = value.expanded as Record<string, unknown>;
    for (const id of SERVICE_BY_ID.keys()) {
      if (source[id] === true) expanded[id] = true;
    }
    patch.expanded = expanded;
  }

  if (value.panels && typeof value.panels === "object") {
    const panels = value.panels as Record<string, unknown>;
    patch.panels = {
      explorer: panels.explorer !== false,
      properties: panels.properties !== false,
      output: panels.output === true,
    };
  }

  if (value.sizes && typeof value.sizes === "object") {
    const source = value.sizes as Record<string, unknown>;
    const sizes = { ...INITIAL_SIZES };
    for (const panel of Object.keys(sizes) as PanelId[]) {
      const size = source[panel];
      if (typeof size === "number" && Number.isFinite(size)) sizes[panel] = clampSize(panel, size);
    }
    patch.sizes = sizes;
  }

  return patch;
}

export function cleanProjectName(input: string): string | null {
  const name = input.trim().replace(/\s+/g, " ");
  if (!name || name.length > 48) return null;
  return name;
}

export const useStudio = create<StudioState>((set, get) => ({
  projectName: "Untitled Place",
  selectedId: "workspace",
  expanded: defaultExpanded(),
  panels: INITIAL_PANELS,
  logs: [],
  sizes: { ...INITIAL_SIZES },
  bottomTab: "output",
  openTab: (bottomTab) => set((state) => ({ bottomTab, panels: { ...state.panels, output: true } })),
  resize: (panel, value) =>
    set((state) => ({ sizes: { ...state.sizes, [panel]: clampSize(panel, value) } })),
  togglePanel: (panel) =>
    set((state) => ({ panels: { ...state.panels, [panel]: !state.panels[panel] } })),
  showAllPanels: () =>
    set({ panels: { explorer: true, properties: true, output: true }, sizes: { ...INITIAL_SIZES } }),
  select: (selectedId) => set({ selectedId }),
  toggleExpanded: (id) =>
    set((state) => ({
      expanded: { ...state.expanded, [id]: !state.expanded[id] },
    })),
  expandAll: () => {
    const expanded: Record<string, boolean> = {};
    for (const id of SERVICE_BY_ID.keys()) expanded[id] = true;
    set({ expanded });
  },
  collapseAll: () => set({ expanded: {} }),
  log: (message, level = "info") =>
    set((state) => {
      const id = state.logs.length > 0 ? state.logs[state.logs.length - 1].id + 1 : 1;
      const line: LogLine = { id, time: stamp(), level, message };
      return { logs: [...state.logs, line].slice(-200) };
    }),
  clearLogs: () => set({ logs: [] }),
  newProject: (name) => {
    set({
      projectName: name,
      selectedId: "workspace",
      expanded: defaultExpanded(),
      logs: [],
    });
    get().log(`Created project "${name}".`, "stage");
  },
  renameProject: (name) => {
    set({ projectName: name });
    get().log(`Renamed project to "${name}".`, "stage");
  },
}));

export function bindStudioPersistence(): () => void {
  try {
    const saved = sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
    if (saved) useStudio.setState(saved);
  } catch {
    // Ignore unreadable shell preferences and keep defaults.
  }

  return useStudio.subscribe((state) => {
    const payload: Persisted = {
      projectName: state.projectName,
      selectedId: state.selectedId,
      expanded: state.expanded,
      panels: state.panels,
      sizes: state.sizes,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Private mode can reject writes. The session still works.
    }
  });
}
