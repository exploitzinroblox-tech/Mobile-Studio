export const STAGES = [
  { id: 1, title: "Landscape interface", live: true, detail: "Top toolbar, resizable Explorer and Properties, viewport, bottom tabs." },
  { id: 2, title: "Roblox sign-in and profile", live: true, detail: "Official Roblox OAuth with PKCE. Forge never sees your password." },
  { id: 3, title: "My Experiences", live: false, detail: "List the experiences your account can manage, where Roblox APIs allow it." },
  { id: 4, title: "Experience and place selection", live: false, detail: "Pick an experience and place, or enter the IDs by hand." },
  { id: 5, title: "Create experience", live: false, detail: "Templates for a local project, plus the manual Creator Dashboard steps." },
  { id: 6, title: "3D editing tools", live: false, detail: "Touch camera, selection, move, rotate and scale." },
  { id: 7, title: "Explorer and Properties", live: false, detail: "Create, rename, reparent, delete and edit instances." },
  { id: 8, title: "Luau editor", live: false, detail: "Write scripts. Forge will not run them." },
  { id: 9, title: "Local saving and loading", live: false, detail: "Save, open and autosave projects on this device." },
  { id: 10, title: "Roblox export and publishing", live: false, detail: "Write a real place file and upload it through Open Cloud." },
  { id: 11, title: "Android APK", live: false, detail: "A packaged, landscape-locked app." },
] as const;
