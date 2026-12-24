export const STAGES = [
  { id: 1, title: "Landscape interface", live: true, detail: "Fullscreen mobile toolbar, resizable collapsible Explorer and Properties, compact tool strip." },
  { id: 2, title: "Roblox sign-in and profile", live: true, detail: "Official Roblox OAuth with PKCE (stays disconnected until configured). Forge never asks for passwords." },
  { id: 3, title: "3D viewport and touch camera", live: true, detail: "Real Three.js editor with baseplate, grid, one-finger orbit, two-finger pinch zoom & pan, and tap selection." },
  { id: 4, title: "Object editing & transform tools", live: true, detail: "Part, Sphere, Cylinder, Wedge, Cone, Torus with Move, Rotate, Scale gizmos, snapping, duplicate, delete, undo/redo." },
  { id: 5, title: "Explorer and Properties", live: true, detail: "Scrollable live hierarchy with inline rename, visibility/lock toggles, and real-time Position, Size, Rotation, Color, Transparency, Material editing." },
  { id: 6, title: "Local saving and JSON export", live: true, detail: "Autosaves on this device with manual save, JSON export, and JSON import." },
  { id: 7, title: "Luau script editor", live: false, detail: "Write scripts locally. Forge does not execute Luau." },
  { id: 8, title: "Roblox Open Cloud publishing", live: false, detail: "Upload a place file once Roblox OAuth/Open Cloud credentials are configured." },
  { id: 9, title: "Android APK packaging", live: false, detail: "Landscape-locked packaged app build." },
] as const;
