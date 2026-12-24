export type Vec3 = [number, number, number];

export type ShapeKind = "Part" | "Sphere" | "Cylinder" | "Wedge" | "Cone" | "Torus";

export type MaterialKind =
  | "Plastic"
  | "SmoothPlastic"
  | "Metal"
  | "Neon"
  | "Wood"
  | "Glass"
  | "Concrete"
  | "Marble"
  | "Grass";

export type ToolMode = "select" | "move" | "rotate" | "scale";

export type TransformSpace = "world" | "local";

export type SnapConfig = {
  enabled: boolean;
  moveStep: number;
  rotateStep: number;
  scaleStep: number;
};

export type SceneObject = {
  id: string;
  name: string;
  shape: ShapeKind;
  position: Vec3;
  rotation: Vec3; // degrees [x, y, z]
  size: Vec3; // studs [x, y, z]
  color: string; // #rrggbb
  transparency: number; // 0 (opaque) to 1 (invisible)
  material: MaterialKind;
  anchored: boolean;
  canCollide: boolean;
  locked: boolean;
  castShadow: boolean;
  visible: boolean;
};

export const SHAPES: readonly ShapeKind[] = [
  "Part",
  "Sphere",
  "Cylinder",
  "Wedge",
  "Cone",
  "Torus",
] as const;

export const MATERIALS: readonly MaterialKind[] = [
  "Plastic",
  "SmoothPlastic",
  "Metal",
  "Neon",
  "Wood",
  "Glass",
  "Concrete",
  "Marble",
  "Grass",
] as const;

export const STUDIO_COLORS: readonly { name: string; hex: string }[] = [
  { name: "Medium stone grey", hex: "#a3a2a5" },
  { name: "Dark stone grey", hex: "#5a6270" },
  { name: "Really black", hex: "#232730" },
  { name: "Institutional white", hex: "#eef1f6" },
  { name: "Bright red", hex: "#df4848" },
  { name: "Bright orange", hex: "#eb8334" },
  { name: "Bright yellow", hex: "#f2c94c" },
  { name: "Lime green", hex: "#52c46b" },
  { name: "Forest green", hex: "#2f7d4b" },
  { name: "Cyan", hex: "#38b6d9" },
  { name: "Bright blue", hex: "#3b82f6" },
  { name: "Royal purple", hex: "#7c5ce6" },
  { name: "Hot pink", hex: "#e0569b" },
  { name: "Warm brown", hex: "#8d5b3c" },
  { name: "Sand", hex: "#cbb692" },
  { name: "Steel blue", hex: "#4a6fa5" },
] as const;

export const DEFAULT_SNAP: SnapConfig = {
  enabled: true,
  moveStep: 0.5,
  rotateStep: 15,
  scaleStep: 0.25,
};

export const DEFAULT_BASEPLATE = {
  visible: true,
  size: 128,
  color: "#3f4654",
  showGrid: true,
} as const;

export const DEFAULT_CLOCK_TIME = 13.5;

export function roundNum(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  const rounded = Math.round(value * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

export function isShapeKind(value: unknown): value is ShapeKind {
  return typeof value === "string" && (SHAPES as readonly string[]).includes(value);
}

export function isMaterialKind(value: unknown): value is MaterialKind {
  return typeof value === "string" && (MATERIALS as readonly string[]).includes(value);
}

export function isToolMode(value: unknown): value is ToolMode {
  return value === "select" || value === "move" || value === "rotate" || value === "scale";
}

export function defaultSizeForShape(shape: ShapeKind): Vec3 {
  switch (shape) {
    case "Sphere":
      return [3, 3, 3];
    case "Cylinder":
      return [3, 4, 3];
    case "Wedge":
      return [4, 2.5, 4];
    case "Cone":
      return [3, 4, 3];
    case "Torus":
      return [4, 4, 1.8];
    case "Part":
    default:
      return [4, 2, 4];
  }
}

export function defaultColorForShape(shape: ShapeKind): string {
  switch (shape) {
    case "Sphere":
      return "#3b82f6";
    case "Cylinder":
      return "#52c46b";
    case "Wedge":
      return "#f2c94c";
    case "Cone":
      return "#eb8334";
    case "Torus":
      return "#7c5ce6";
    case "Part":
    default:
      return "#a3a2a5";
  }
}

export function createStarterObjects(): SceneObject[] {
  return [
    {
      id: "obj-spawn-pad",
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
    {
      id: "obj-red-block",
      name: "Block",
      shape: "Part",
      position: [-6, 1.5, -2],
      rotation: [0, 0, 0],
      size: [4, 3, 4],
      color: "#df4848",
      transparency: 0,
      material: "SmoothPlastic",
      anchored: true,
      canCollide: true,
      locked: false,
      castShadow: true,
      visible: true,
    },
    {
      id: "obj-blue-sphere",
      name: "Sphere",
      shape: "Sphere",
      position: [6, 1.5, -2],
      rotation: [0, 0, 0],
      size: [3, 3, 3],
      color: "#3b82f6",
      transparency: 0,
      material: "Metal",
      anchored: true,
      canCollide: true,
      locked: false,
      castShadow: true,
      visible: true,
    },
    {
      id: "obj-yellow-wedge",
      name: "Ramp",
      shape: "Wedge",
      position: [0, 1.25, -7],
      rotation: [0, 0, 0],
      size: [5, 2.5, 4],
      color: "#f2c94c",
      transparency: 0,
      material: "Plastic",
      anchored: true,
      canCollide: true,
      locked: false,
      castShadow: true,
      visible: true,
    },
    {
      id: "obj-green-pillar",
      name: "Pillar",
      shape: "Cylinder",
      position: [-6, 2, -7],
      rotation: [0, 0, 0],
      size: [2.5, 4, 2.5],
      color: "#52c46b",
      transparency: 0,
      material: "Plastic",
      anchored: true,
      canCollide: true,
      locked: false,
      castShadow: true,
      visible: true,
    },
  ];
}

export function nextObjectName(shape: ShapeKind, existing: SceneObject[]): string {
  const taken = new Set(existing.map((o) => o.name));
  if (!taken.has(shape)) return shape;
  let index = 2;
  while (taken.has(`${shape} ${index}`)) index += 1;
  return `${shape} ${index}`;
}

export function sanitizeSceneObject(raw: unknown): SceneObject | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== "string" || !o.id.trim()) return null;
  if (typeof o.name !== "string" || !o.name.trim()) return null;
  const shape = isShapeKind(o.shape) ? o.shape : "Part";
  const material = isMaterialKind(o.material) ? o.material : "Plastic";

  const parseVec3 = (input: unknown, fallback: Vec3, min = -10000, max = 10000): Vec3 => {
    if (!Array.isArray(input) || input.length !== 3) return fallback;
    const nums = input.map((v, i) =>
      typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : fallback[i],
    );
    return [nums[0], nums[1], nums[2]];
  };

  return {
    id: o.id.slice(0, 64),
    name: o.name.trim().replace(/\s+/g, " ").slice(0, 48),
    shape,
    position: parseVec3(o.position, [0, 1, 0], -512, 512),
    rotation: parseVec3(o.rotation, [0, 0, 0], -3600, 3600),
    size: parseVec3(o.size, defaultSizeForShape(shape), 0.1, 256),
    color: isHexColor(o.color) ? o.color : defaultColorForShape(shape),
    transparency:
      typeof o.transparency === "number" && Number.isFinite(o.transparency)
        ? clamp(o.transparency, 0, 1)
        : 0,
    material,
    anchored: typeof o.anchored === "boolean" ? o.anchored : true,
    canCollide: typeof o.canCollide === "boolean" ? o.canCollide : true,
    locked: typeof o.locked === "boolean" ? o.locked : false,
    castShadow: typeof o.castShadow === "boolean" ? o.castShadow : true,
    visible: typeof o.visible === "boolean" ? o.visible : true,
  };
}
