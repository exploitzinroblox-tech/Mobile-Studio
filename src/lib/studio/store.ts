import { create } from "zustand";
import { defaultExpanded, SERVICE_BY_ID } from "@/lib/studio/services";
import {
  clamp,
  createStarterObjects,
  DEFAULT_BASEPLATE,
  DEFAULT_CLOCK_TIME,
  DEFAULT_SNAP,
  defaultColorForShape,
  defaultSizeForShape,
  isHexColor,
  isToolMode,
  nextObjectName,
  roundNum,
  sanitizeSceneObject,
  type SceneObject,
  type ShapeKind,
  type SnapConfig,
  type ToolMode,
  type TransformSpace,
  type Vec3,
} from "@/lib/studio/scene-types";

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
  explorer: [14, 36],
  properties: [16, 38],
  output: [22, 55],
};
// Keep the viewport wider on landscape phones while leaving both side panels usable.
const INITIAL_SIZES: Sizes = { explorer: 16, properties: 18, output: 36 };

function clampSize(panel: PanelId, value: number): number {
  const [min, max] = LIMITS[panel];
  return Math.min(max, Math.max(min, value));
}

const STORAGE_KEY = "forge-studio-project-v3";
const LEGACY_STORAGE_KEY = "forge-studio-shell-v2";
const MAX_HISTORY = 50;

type HistorySnapshot = {
  objects: SceneObject[];
  selectedId: string;
};

type Persisted = {
  projectName: string;
  selectedId: string;
  expanded: Record<string, boolean>;
  panels: PanelState;
  sizes: Sizes;
  objects: SceneObject[];
  tool: ToolMode;
  transformSpace: TransformSpace;
  snap: SnapConfig;
  showGrid: boolean;
  baseplateVisible: boolean;
  baseplateColor: string;
  baseplateSize: number;
  clockTime: number;
  localSaveTimestamp: number | null;
};

type CameraFocusTrigger = {
  id: string | null;
  seq: number;
};

type StudioState = Persisted & {
  logs: LogLine[];
  bottomTab: BottomTab;
  previewMode: boolean;
  cameraFocusTrigger: CameraFocusTrigger;
  historyPast: HistorySnapshot[];
  historyFuture: HistorySnapshot[];
  openTab: (tab: BottomTab) => void;
  resize: (panel: PanelId, value: number) => void;
  togglePanel: (panel: PanelId) => void;
  setPreviewMode: (enabled: boolean) => void;
  showAllPanels: () => void;
  select: (id: string) => void;
  toggleExpanded: (id: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  log: (message: string, level?: LogLevel) => void;
  clearLogs: () => void;
  newProject: (name: string) => void;
  renameProject: (name: string) => void;
  // 3D Editor actions
  setTool: (tool: ToolMode) => void;
  setTransformSpace: (space: TransformSpace) => void;
  setSnap: (patch: Partial<SnapConfig>) => void;
  toggleGrid: () => void;
  setBaseplate: (
    patch: Partial<{ visible: boolean; color: string; size: number }>,
  ) => void;
  setClockTime: (hours: number) => void;
  focusObject: (id: string | null) => void;
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
  addObject: (shape: ShapeKind, customName?: string) => SceneObject;
  updateObject: (
    id: string,
    patch: Partial<Omit<SceneObject, "id">>,
    options?: { recordHistory?: boolean; logMessage?: string },
  ) => void;
  renameObject: (id: string, rawName: string) => boolean;
  duplicateObject: (id?: string) => SceneObject | null;
  deleteObject: (id?: string) => boolean;
  resetObjectTransform: (id: string) => void;
  saveLocalProject: () => void;
  exportProjectJson: () => string;
  importProjectJson: (raw: string) => { ok: true; count: number } | { ok: false; error: string };
};

const INITIAL_PANELS: PanelState = {
  explorer: true,
  properties: true,
  output: false,
};

function stamp(): string {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function cloneObjects(objects: SceneObject[]): SceneObject[] {
  return objects.map((o) => ({
    ...o,
    position: [o.position[0], o.position[1], o.position[2]],
    rotation: [o.rotation[0], o.rotation[1], o.rotation[2]],
    size: [o.size[0], o.size[1], o.size[2]],
  }));
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `obj-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `obj-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function snapValue(val: number, step: number): number {
  if (!Number.isFinite(step) || step <= 0) return val;
  return roundNum(Math.round(val / step) * step, 3);
}

function validSelectedId(id: unknown, objects: SceneObject[]): string {
  if (typeof id === "string") {
    if (SERVICE_BY_ID.has(id)) return id;
    if (objects.some((o) => o.id === id)) return id;
  }
  return "workspace";
}

function sanitizePersisted(raw: unknown): Partial<Persisted> | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const patch: Partial<Persisted> = {};

  if (typeof value.projectName === "string") {
    const name = value.projectName.trim().replace(/\s+/g, " ");
    if (name && name.length <= 48) patch.projectName = name;
  }

  let objects: SceneObject[] | undefined;
  if (Array.isArray(value.objects)) {
    const parsed: SceneObject[] = [];
    const seen = new Set<string>();
    for (const item of value.objects) {
      const clean = sanitizeSceneObject(item);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        parsed.push(clean);
      }
    }
    objects = parsed;
    patch.objects = parsed;
  }

  if (typeof value.selectedId === "string") {
    patch.selectedId = validSelectedId(value.selectedId, objects ?? []);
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
      if (typeof size === "number" && Number.isFinite(size)) {
        sizes[panel] = clampSize(panel, size);
      }
    }
    patch.sizes = sizes;
  }

  if (isToolMode(value.tool)) patch.tool = value.tool;
  if (value.transformSpace === "world" || value.transformSpace === "local") {
    patch.transformSpace = value.transformSpace;
  }
  if (value.snap && typeof value.snap === "object") {
    const s = value.snap as Record<string, unknown>;
    patch.snap = {
      enabled: typeof s.enabled === "boolean" ? s.enabled : DEFAULT_SNAP.enabled,
      moveStep:
        typeof s.moveStep === "number" && Number.isFinite(s.moveStep)
          ? clamp(s.moveStep, 0.1, 16)
          : DEFAULT_SNAP.moveStep,
      rotateStep:
        typeof s.rotateStep === "number" && Number.isFinite(s.rotateStep)
          ? clamp(s.rotateStep, 1, 90)
          : DEFAULT_SNAP.rotateStep,
      scaleStep:
        typeof s.scaleStep === "number" && Number.isFinite(s.scaleStep)
          ? clamp(s.scaleStep, 0.05, 8)
          : DEFAULT_SNAP.scaleStep,
    };
  }
  if (typeof value.showGrid === "boolean") patch.showGrid = value.showGrid;
  if (typeof value.baseplateVisible === "boolean") {
    patch.baseplateVisible = value.baseplateVisible;
  }
  if (isHexColor(value.baseplateColor)) patch.baseplateColor = value.baseplateColor;
  if (typeof value.baseplateSize === "number" && Number.isFinite(value.baseplateSize)) {
    patch.baseplateSize = clamp(Math.round(value.baseplateSize), 32, 256);
  }
  if (typeof value.clockTime === "number" && Number.isFinite(value.clockTime)) {
    patch.clockTime = clamp(value.clockTime, 0, 24);
  }
  if (typeof value.localSaveTimestamp === "number" && Number.isFinite(value.localSaveTimestamp)) {
    patch.localSaveTimestamp = value.localSaveTimestamp;
  }

  return patch;
}

export function cleanProjectName(input: string): string | null {
  const name = input.trim().replace(/\s+/g, " ");
  if (!name || name.length > 48) return null;
  return name;
}

export function cleanObjectName(input: string): string | null {
  const name = input.trim().replace(/\s+/g, " ");
  if (!name || name.length > 48) return null;
  return name;
}

export function isSceneObjectId(id: string): boolean {
  return !SERVICE_BY_ID.has(id);
}

function writeStorage(state: StudioState): void {
  const payload: Persisted = {
    projectName: state.projectName,
    selectedId: state.selectedId,
    expanded: state.expanded,
    panels: state.panels,
    sizes: state.sizes,
    objects: state.objects,
    tool: state.tool,
    transformSpace: state.transformSpace,
    snap: state.snap,
    showGrid: state.showGrid,
    baseplateVisible: state.baseplateVisible,
    baseplateColor: state.baseplateColor,
    baseplateSize: state.baseplateSize,
    clockTime: state.clockTime,
    localSaveTimestamp: state.localSaveTimestamp,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Private mode can reject writes. The session still works.
  }
}

export const useStudio = create<StudioState>((set, get) => ({
  projectName: "Untitled Place",
  selectedId: "obj-red-block",
  expanded: defaultExpanded(),
  panels: INITIAL_PANELS,
  logs: [],
  sizes: { ...INITIAL_SIZES },
  bottomTab: "output",
  previewMode: false,
  objects: createStarterObjects(),
  tool: "move",
  transformSpace: "world",
  snap: { ...DEFAULT_SNAP },
  showGrid: DEFAULT_BASEPLATE.showGrid,
  baseplateVisible: DEFAULT_BASEPLATE.visible,
  baseplateColor: DEFAULT_BASEPLATE.color,
  baseplateSize: DEFAULT_BASEPLATE.size,
  clockTime: DEFAULT_CLOCK_TIME,
  localSaveTimestamp: null,
  cameraFocusTrigger: { id: null, seq: 0 },
  historyPast: [],
  historyFuture: [],

  openTab: (bottomTab) =>
    set((state) => ({
      bottomTab,
      previewMode: false,
      panels: { ...state.panels, output: true },
    })),
  resize: (panel, value) =>
    set((state) => ({
      sizes: { ...state.sizes, [panel]: clampSize(panel, value) },
    })),
  togglePanel: (panel) =>
    set((state) => ({
      previewMode: false,
      panels: { ...state.panels, [panel]: !state.panels[panel] },
    })),
  setPreviewMode: (enabled) => set({ previewMode: enabled }),
  showAllPanels: () =>
    set({
      previewMode: false,
      panels: { explorer: true, properties: true, output: false },
      sizes: { ...INITIAL_SIZES },
    }),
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
      objects: [
        {
          id: createId(),
          name: "SpawnPad",
          shape: "Part",
          position: [0, 0.25, 0],
          rotation: [0, 0, 0],
          size: [8, 0.5, 8],
          color: "#5a6270",
          transparency: 0,
          material: "Concrete",
          anchored: true,
          canCollide: true,
          locked: false,
          castShadow: true,
          visible: true,
        },
      ],
      selectedId: "workspace",
      expanded: defaultExpanded(),
      baseplateVisible: DEFAULT_BASEPLATE.visible,
      baseplateColor: DEFAULT_BASEPLATE.color,
      baseplateSize: DEFAULT_BASEPLATE.size,
      showGrid: DEFAULT_BASEPLATE.showGrid,
      clockTime: DEFAULT_CLOCK_TIME,
      historyPast: [],
      historyFuture: [],
      logs: [],
      cameraFocusTrigger: { id: null, seq: get().cameraFocusTrigger.seq + 1 },
    });
    get().log(`Created project "${name}".`, "stage");
  },
  renameProject: (name) => {
    set({ projectName: name });
    get().log(`Renamed project to "${name}".`, "stage");
  },

  setTool: (tool) => set({ tool }),
  setTransformSpace: (transformSpace) => set({ transformSpace }),
  setSnap: (patch) =>
    set((state) => ({
      snap: {
        ...state.snap,
        ...patch,
      },
    })),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  setBaseplate: (patch) =>
    set((state) => ({
      baseplateVisible:
        typeof patch.visible === "boolean" ? patch.visible : state.baseplateVisible,
      baseplateColor:
        patch.color && isHexColor(patch.color) ? patch.color : state.baseplateColor,
      baseplateSize:
        typeof patch.size === "number" && Number.isFinite(patch.size)
          ? clamp(Math.round(patch.size), 32, 256)
          : state.baseplateSize,
    })),
  setClockTime: (hours) => set({ clockTime: clamp(hours, 0, 24) }),
  focusObject: (id) =>
    set((state) => ({
      cameraFocusTrigger: { id, seq: state.cameraFocusTrigger.seq + 1 },
    })),

  pushHistory: () =>
    set((state) => ({
      historyPast: [
        ...state.historyPast.slice(-(MAX_HISTORY - 1)),
        { objects: cloneObjects(state.objects), selectedId: state.selectedId },
      ],
      historyFuture: [],
    })),

  undo: () => {
    const state = get();
    if (state.historyPast.length === 0) return;
    const previous = state.historyPast[state.historyPast.length - 1];
    const currentSnapshot: HistorySnapshot = {
      objects: cloneObjects(state.objects),
      selectedId: state.selectedId,
    };
    set({
      objects: cloneObjects(previous.objects),
      selectedId: validSelectedId(previous.selectedId, previous.objects),
      historyPast: state.historyPast.slice(0, -1),
      historyFuture: [currentSnapshot, ...state.historyFuture.slice(0, MAX_HISTORY - 1)],
    });
    get().log("Undo", "info");
  },

  redo: () => {
    const state = get();
    if (state.historyFuture.length === 0) return;
    const next = state.historyFuture[0];
    const currentSnapshot: HistorySnapshot = {
      objects: cloneObjects(state.objects),
      selectedId: state.selectedId,
    };
    set({
      objects: cloneObjects(next.objects),
      selectedId: validSelectedId(next.selectedId, next.objects),
      historyPast: [...state.historyPast.slice(-(MAX_HISTORY - 1)), currentSnapshot],
      historyFuture: state.historyFuture.slice(1),
    });
    get().log("Redo", "info");
  },

  addObject: (shape, customName) => {
    const state = get();
    const size = defaultSizeForShape(shape);
    const step = state.snap.enabled ? state.snap.moveStep : 0;
    // Slight deterministic offset based on count so repeated inserts don't overlap identically.
    const count = state.objects.length;
    const spread = ((count % 5) - 2) * 2;
    const x = step ? snapValue(spread, step) : spread;
    const z = step ? snapValue(Math.floor(count / 5) * 2, step) : Math.floor(count / 5) * 2;
    const obj: SceneObject = {
      id: createId(),
      name: customName ? customName : nextObjectName(shape, state.objects),
      shape,
      position: [roundNum(x), roundNum(size[1] / 2), roundNum(z)],
      rotation: [0, 0, 0],
      size,
      color: defaultColorForShape(shape),
      transparency: 0,
      material: shape === "Sphere" ? "SmoothPlastic" : "Plastic",
      anchored: true,
      canCollide: true,
      locked: false,
      castShadow: true,
      visible: true,
    };

    set({
      historyPast: [
        ...state.historyPast.slice(-(MAX_HISTORY - 1)),
        { objects: cloneObjects(state.objects), selectedId: state.selectedId },
      ],
      historyFuture: [],
      objects: [...state.objects, obj],
      selectedId: obj.id,
      expanded: { ...state.expanded, workspace: true },
    });
    get().log(`Inserted ${obj.shape} "${obj.name}".`, "stage");
    return obj;
  },

  updateObject: (id, patch, options) => {
    const state = get();
    const index = state.objects.findIndex((o) => o.id === id);
    if (index === -1) return;

    const current = state.objects[index];
    const nextSize: Vec3 = patch.size
      ? [
          clamp(roundNum(patch.size[0], 3), 0.1, 256),
          clamp(roundNum(patch.size[1], 3), 0.1, 256),
          clamp(roundNum(patch.size[2], 3), 0.1, 256),
        ]
      : current.size;
    const nextPos: Vec3 = patch.position
      ? [
          clamp(roundNum(patch.position[0], 3), -512, 512),
          clamp(roundNum(patch.position[1], 3), -512, 512),
          clamp(roundNum(patch.position[2], 3), -512, 512),
        ]
      : current.position;
    const nextRot: Vec3 = patch.rotation
      ? [
          roundNum(patch.rotation[0], 2),
          roundNum(patch.rotation[1], 2),
          roundNum(patch.rotation[2], 2),
        ]
      : current.rotation;

    const updated: SceneObject = {
      ...current,
      ...patch,
      position: nextPos,
      rotation: nextRot,
      size: nextSize,
      transparency:
        typeof patch.transparency === "number"
          ? clamp(roundNum(patch.transparency, 2), 0, 1)
          : current.transparency,
      color: patch.color && isHexColor(patch.color) ? patch.color : current.color,
    };

    const nextObjects = [...state.objects];
    nextObjects[index] = updated;

    set({
      objects: nextObjects,
      ...(options?.recordHistory
        ? {
            historyPast: [
              ...state.historyPast.slice(-(MAX_HISTORY - 1)),
              { objects: cloneObjects(state.objects), selectedId: state.selectedId },
            ],
            historyFuture: [],
          }
        : {}),
    });
    if (options?.logMessage) get().log(options.logMessage, "info");
  },

  renameObject: (id, rawName) => {
    const clean = cleanObjectName(rawName);
    if (!clean) return false;
    const current = get().objects.find((o) => o.id === id);
    if (!current || current.name === clean) return Boolean(current);
    get().updateObject(id, { name: clean }, {
      recordHistory: true,
      logMessage: `Renamed "${current.name}" to "${clean}".`,
    });
    return true;
  },

  duplicateObject: (targetId) => {
    const state = get();
    const id = targetId ?? state.selectedId;
    const source = state.objects.find((o) => o.id === id);
    if (!source) return null;

    const offset = state.snap.enabled ? Math.max(1, state.snap.moveStep * 2) : 2;
    const copy: SceneObject = {
      ...source,
      id: createId(),
      name: nextObjectName(source.shape, state.objects),
      position: [
        roundNum(source.position[0] + offset, 3),
        source.position[1],
        roundNum(source.position[2] + offset, 3),
      ],
      rotation: [...source.rotation] as Vec3,
      size: [...source.size] as Vec3,
      locked: false,
    };

    set({
      historyPast: [
        ...state.historyPast.slice(-(MAX_HISTORY - 1)),
        { objects: cloneObjects(state.objects), selectedId: state.selectedId },
      ],
      historyFuture: [],
      objects: [...state.objects, copy],
      selectedId: copy.id,
      expanded: { ...state.expanded, workspace: true },
    });
    get().log(`Duplicated "${source.name}" → "${copy.name}".`, "info");
    return copy;
  },

  deleteObject: (targetId) => {
    const state = get();
    const id = targetId ?? state.selectedId;
    const index = state.objects.findIndex((o) => o.id === id);
    if (index === -1) return false;

    const removed = state.objects[index];
    const remaining = state.objects.filter((o) => o.id !== id);
    const nextSelected =
      state.selectedId === id
        ? (remaining[Math.min(index, remaining.length - 1)]?.id ?? "workspace")
        : state.selectedId;

    set({
      historyPast: [
        ...state.historyPast.slice(-(MAX_HISTORY - 1)),
        { objects: cloneObjects(state.objects), selectedId: state.selectedId },
      ],
      historyFuture: [],
      objects: remaining,
      selectedId: nextSelected,
    });
    get().log(`Deleted "${removed.name}".`, "info");
    return true;
  },

  resetObjectTransform: (id) => {
    const obj = get().objects.find((o) => o.id === id);
    if (!obj) return;
    get().updateObject(
      id,
      {
        position: [0, roundNum(obj.size[1] / 2, 3), 0],
        rotation: [0, 0, 0],
      },
      {
        recordHistory: true,
        logMessage: `Reset transform for "${obj.name}".`,
      },
    );
  },

  saveLocalProject: () => {
    const ts = Date.now();
    set({ localSaveTimestamp: ts });
    writeStorage(get());
    get().log(`Saved "${get().projectName}" (${get().objects.length} objects) on this device.`, "stage");
  },

  exportProjectJson: () => {
    const s = get();
    return JSON.stringify(
      {
        format: "forge-studio-place",
        version: 1,
        projectName: s.projectName,
        exportedAt: new Date().toISOString(),
        baseplate: {
          visible: s.baseplateVisible,
          color: s.baseplateColor,
          size: s.baseplateSize,
          showGrid: s.showGrid,
        },
        lighting: {
          clockTime: s.clockTime,
        },
        objects: s.objects,
      },
      null,
      2,
    );
  },

  importProjectJson: (raw) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ok: false, error: "File is not valid JSON." };
    }
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "Project data must be a JSON object." };
    }
    const data = parsed as Record<string, unknown>;
    if (!Array.isArray(data.objects)) {
      return { ok: false, error: "Missing objects array in project file." };
    }
    const nextObjects: SceneObject[] = [];
    const seen = new Set<string>();
    for (const item of data.objects) {
      const clean = sanitizeSceneObject(item);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        nextObjects.push(clean);
      }
    }
    const name =
      typeof data.projectName === "string"
        ? (cleanProjectName(data.projectName) ?? get().projectName)
        : get().projectName;
    const bp =
      data.baseplate && typeof data.baseplate === "object"
        ? (data.baseplate as Record<string, unknown>)
        : {};
    const lighting =
      data.lighting && typeof data.lighting === "object"
        ? (data.lighting as Record<string, unknown>)
        : {};

    get().pushHistory();
    set({
      projectName: name,
      objects: nextObjects,
      selectedId: nextObjects[0]?.id ?? "workspace",
      expanded: { ...get().expanded, workspace: true },
      baseplateVisible:
        typeof bp.visible === "boolean" ? bp.visible : get().baseplateVisible,
      baseplateColor: isHexColor(bp.color) ? bp.color : get().baseplateColor,
      baseplateSize:
        typeof bp.size === "number" && Number.isFinite(bp.size)
          ? clamp(Math.round(bp.size), 32, 256)
          : get().baseplateSize,
      showGrid: typeof bp.showGrid === "boolean" ? bp.showGrid : get().showGrid,
      clockTime:
        typeof lighting.clockTime === "number" && Number.isFinite(lighting.clockTime)
          ? clamp(lighting.clockTime, 0, 24)
          : get().clockTime,
      localSaveTimestamp: Date.now(),
    });
    writeStorage(get());
    get().log(`Imported "${name}" (${nextObjects.length} objects).`, "stage");
    return { ok: true, count: nextObjects.length };
  },
}));

export function bindStudioPersistence(): () => void {
  try {
    const rawV3 = localStorage.getItem(STORAGE_KEY);
    if (rawV3) {
      const saved = sanitizePersisted(JSON.parse(rawV3));
      if (saved) useStudio.setState(saved);
    } else {
      const rawV2 = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (rawV2) {
        const legacy = sanitizePersisted(JSON.parse(rawV2));
        if (legacy) {
          useStudio.setState({
            projectName: legacy.projectName ?? useStudio.getState().projectName,
            panels: legacy.panels ?? useStudio.getState().panels,
            sizes: legacy.sizes ?? useStudio.getState().sizes,
          });
        }
      }
    }
  } catch {
    // Ignore unreadable preferences and keep defaults.
  }

  let timer: number | null = null;
  const unsub = useStudio.subscribe((state) => {
    if (timer !== null) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      timer = null;
      writeStorage(state);
    }, 150);
  });

  return () => {
    if (timer !== null) window.clearTimeout(timer);
    unsub();
  };
}
