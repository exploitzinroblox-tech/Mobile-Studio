export type ServiceDef = {
  id: string;
  name: string;
  className: string;
  parentId: string | null;
  summary: string;
};

export const SERVICES: ServiceDef[] = [
  {
    id: "workspace",
    name: "Workspace",
    className: "Workspace",
    parentId: null,
    summary: "The live 3D world containing the baseplate, grid, and all editable objects.",
  },
  {
    id: "camera",
    name: "Camera",
    className: "Camera",
    parentId: "workspace",
    summary: "Touch orbit camera: one-finger drag to rotate, two-finger pinch to zoom, two-finger drag to pan.",
  },
  {
    id: "terrain",
    name: "Terrain",
    className: "Terrain",
    parentId: "workspace",
    summary: "Voxel terrain service. Terrain sculpting is not included yet.",
  },
  {
    id: "players",
    name: "Players",
    className: "Players",
    parentId: null,
    summary: "Players who join at runtime. The list stays empty while you edit.",
  },
  {
    id: "lighting",
    name: "Lighting",
    className: "Lighting",
    parentId: null,
    summary: "Adjust ClockTime to rotate the sun, shift sky tone, and preview shadows across the place.",
  },
  {
    id: "replicated-storage",
    name: "ReplicatedStorage",
    className: "ReplicatedStorage",
    parentId: null,
    summary: "Shared storage. Both the server and clients can see what is stored here.",
  },
  {
    id: "server-storage",
    name: "ServerStorage",
    className: "ServerStorage",
    parentId: null,
    summary: "Server-only storage. Clients do not receive these instances.",
  },
  {
    id: "server-script-service",
    name: "ServerScriptService",
    className: "ServerScriptService",
    parentId: null,
    summary: "Home for server scripts. The script editor is a later stage, and scripts do not run in this app.",
  },
  {
    id: "starter-gui",
    name: "StarterGui",
    className: "StarterGui",
    parentId: null,
    summary: "Screen interface copied into each player when they join.",
  },
  {
    id: "starter-pack",
    name: "StarterPack",
    className: "StarterPack",
    parentId: null,
    summary: "Tools copied into each player’s backpack when they join.",
  },
  {
    id: "starter-player",
    name: "StarterPlayer",
    className: "StarterPlayer",
    parentId: null,
    summary: "Player defaults, plus scripts copied onto the player and the character.",
  },
  {
    id: "starter-player-scripts",
    name: "StarterPlayerScripts",
    className: "StarterPlayerScripts",
    parentId: "starter-player",
    summary: "Local scripts copied into PlayerScripts. Editing them comes later.",
  },
  {
    id: "starter-character-scripts",
    name: "StarterCharacterScripts",
    className: "StarterCharacterScripts",
    parentId: "starter-player",
    summary: "Scripts copied onto the player character. Editing them comes later.",
  },
];

export const SERVICE_BY_ID = new Map(SERVICES.map((service) => [service.id, service]));

export function childrenOf(parentId: string | null): ServiceDef[] {
  return SERVICES.filter((service) => service.parentId === parentId);
}

export function parentName(service: ServiceDef): string {
  if (!service.parentId) return "DataModel";
  return SERVICE_BY_ID.get(service.parentId)?.name ?? "DataModel";
}

export function pathOf(id: string): string[] {
  const names: string[] = [];
  let current = SERVICE_BY_ID.get(id);
  let guard = 0;
  while (current && guard < 12) {
    names.push(current.name);
    current = current.parentId ? SERVICE_BY_ID.get(current.parentId) : undefined;
    guard += 1;
  }
  return names.reverse();
}

export function defaultExpanded(): Record<string, boolean> {
  const expanded: Record<string, boolean> = {};
  const parents = new Set(SERVICES.map((service) => service.parentId).filter((id) => id !== null));
  for (const id of parents) expanded[id] = true;
  return expanded;
}
