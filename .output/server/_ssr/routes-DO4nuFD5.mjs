import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as Eye, B as ChevronRight, C as Maximize2, D as HardDrive, E as LockOpen, F as Copy, G as Backpack, H as Check, I as Cone, L as Circle, M as Database, N as Cylinder, O as Grid3x3, P as Crosshair, R as CircleUserRound, S as Mountain, T as Lock, U as Camera, V as ChevronDown, W as Box, _ as Pencil, b as Move, c as Sun, d as Save, f as RotateCw, g as PersonStanding, h as Plus, i as Triangle, j as EyeOff, k as Globe, m as Redo2, n as Users, o as Trash2, p as RotateCcw, q as AppWindow, r as Undo2, s as Torus, t as X, u as ScrollText, v as PanelRight, w as Magnet, x as MousePointer2, y as PanelLeft, z as ChevronUp } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as DropdownMenuSeparator, i as DropdownMenuPortal, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { A as SphereGeometry, C as PerspectiveCamera, D as SRGBColorSpace, E as RepeatWrapping, M as TorusGeometry, N as Vector2, O as Scene, P as Vector3, S as MeshStandardMaterial, T as Raycaster, _ as HemisphereLight, a as WebGLRenderer, b as MathUtils, c as CanvasTexture, d as CylinderGeometry, f as DirectionalLight, g as GridHelper, h as Fog, i as PMREMGenerator, j as TOUCH, k as Shape, l as Color, m as ExtrudeGeometry, n as TransformControls, o as Box3, p as EdgesGeometry, r as OrbitControls, s as BoxGeometry, t as RoomEnvironment, u as ConeGeometry, v as LineBasicMaterial, w as Quaternion, x as Mesh, y as LineSegments } from "../_libs/three.mjs";
import { n as enterLandscape } from "./router-ycfQLNhv.mjs";
import { n as useRobloxSession } from "./client-DCa2m3KV.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DO4nuFD5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SERVICES = [
	{
		id: "workspace",
		name: "Workspace",
		className: "Workspace",
		parentId: null,
		summary: "The live 3D world containing the baseplate, grid, and all editable objects."
	},
	{
		id: "camera",
		name: "Camera",
		className: "Camera",
		parentId: "workspace",
		summary: "Touch orbit camera: one-finger drag to rotate, two-finger pinch to zoom, two-finger drag to pan."
	},
	{
		id: "terrain",
		name: "Terrain",
		className: "Terrain",
		parentId: "workspace",
		summary: "Voxel terrain service. Terrain sculpting is not included yet."
	},
	{
		id: "players",
		name: "Players",
		className: "Players",
		parentId: null,
		summary: "Players who join at runtime. The list stays empty while you edit."
	},
	{
		id: "lighting",
		name: "Lighting",
		className: "Lighting",
		parentId: null,
		summary: "Adjust ClockTime to rotate the sun, shift sky tone, and preview shadows across the place."
	},
	{
		id: "replicated-storage",
		name: "ReplicatedStorage",
		className: "ReplicatedStorage",
		parentId: null,
		summary: "Shared storage. Both the server and clients can see what is stored here."
	},
	{
		id: "server-storage",
		name: "ServerStorage",
		className: "ServerStorage",
		parentId: null,
		summary: "Server-only storage. Clients do not receive these instances."
	},
	{
		id: "server-script-service",
		name: "ServerScriptService",
		className: "ServerScriptService",
		parentId: null,
		summary: "Home for server scripts. The script editor is a later stage, and scripts do not run in this app."
	},
	{
		id: "starter-gui",
		name: "StarterGui",
		className: "StarterGui",
		parentId: null,
		summary: "Screen interface copied into each player when they join."
	},
	{
		id: "starter-pack",
		name: "StarterPack",
		className: "StarterPack",
		parentId: null,
		summary: "Tools copied into each player’s backpack when they join."
	},
	{
		id: "starter-player",
		name: "StarterPlayer",
		className: "StarterPlayer",
		parentId: null,
		summary: "Player defaults, plus scripts copied onto the player and the character."
	},
	{
		id: "starter-player-scripts",
		name: "StarterPlayerScripts",
		className: "StarterPlayerScripts",
		parentId: "starter-player",
		summary: "Local scripts copied into PlayerScripts. Editing them comes later."
	},
	{
		id: "starter-character-scripts",
		name: "StarterCharacterScripts",
		className: "StarterCharacterScripts",
		parentId: "starter-player",
		summary: "Scripts copied onto the player character. Editing them comes later."
	}
];
var SERVICE_BY_ID = new Map(SERVICES.map((service) => [service.id, service]));
function childrenOf(parentId) {
	return SERVICES.filter((service) => service.parentId === parentId);
}
function parentName(service) {
	if (!service.parentId) return "DataModel";
	return SERVICE_BY_ID.get(service.parentId)?.name ?? "DataModel";
}
function defaultExpanded() {
	const expanded = {};
	const parents = new Set(SERVICES.map((service) => service.parentId).filter((id) => id !== null));
	for (const id of parents) expanded[id] = true;
	return expanded;
}
var SHAPES = [
	"Part",
	"Sphere",
	"Cylinder",
	"Wedge",
	"Cone",
	"Torus"
];
var MATERIALS = [
	"Plastic",
	"SmoothPlastic",
	"Metal",
	"Neon",
	"Wood",
	"Glass",
	"Concrete",
	"Marble",
	"Grass"
];
var STUDIO_COLORS = [
	{
		name: "Medium stone grey",
		hex: "#a3a2a5"
	},
	{
		name: "Dark stone grey",
		hex: "#5a6270"
	},
	{
		name: "Really black",
		hex: "#232730"
	},
	{
		name: "Institutional white",
		hex: "#eef1f6"
	},
	{
		name: "Bright red",
		hex: "#df4848"
	},
	{
		name: "Bright orange",
		hex: "#eb8334"
	},
	{
		name: "Bright yellow",
		hex: "#f2c94c"
	},
	{
		name: "Lime green",
		hex: "#52c46b"
	},
	{
		name: "Forest green",
		hex: "#2f7d4b"
	},
	{
		name: "Cyan",
		hex: "#38b6d9"
	},
	{
		name: "Bright blue",
		hex: "#3b82f6"
	},
	{
		name: "Royal purple",
		hex: "#7c5ce6"
	},
	{
		name: "Hot pink",
		hex: "#e0569b"
	},
	{
		name: "Warm brown",
		hex: "#8d5b3c"
	},
	{
		name: "Sand",
		hex: "#cbb692"
	},
	{
		name: "Steel blue",
		hex: "#4a6fa5"
	}
];
var DEFAULT_SNAP = {
	enabled: true,
	moveStep: .5,
	rotateStep: 15,
	scaleStep: .25
};
var DEFAULT_BASEPLATE = {
	visible: true,
	size: 128,
	color: "#3f4654",
	showGrid: true
};
var DEFAULT_CLOCK_TIME = 13.5;
function roundNum(value, decimals = 2) {
	const factor = 10 ** decimals;
	const rounded = Math.round(value * factor) / factor;
	return Object.is(rounded, -0) ? 0 : rounded;
}
function clamp(value, min, max) {
	return Math.min(max, Math.max(min, value));
}
function isHexColor(value) {
	return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}
function isShapeKind(value) {
	return typeof value === "string" && SHAPES.includes(value);
}
function isMaterialKind(value) {
	return typeof value === "string" && MATERIALS.includes(value);
}
function isToolMode(value) {
	return value === "select" || value === "move" || value === "rotate" || value === "scale";
}
function defaultSizeForShape(shape) {
	switch (shape) {
		case "Sphere": return [
			3,
			3,
			3
		];
		case "Cylinder": return [
			3,
			4,
			3
		];
		case "Wedge": return [
			4,
			2.5,
			4
		];
		case "Cone": return [
			3,
			4,
			3
		];
		case "Torus": return [
			4,
			4,
			1.8
		];
		default: return [
			4,
			2,
			4
		];
	}
}
function defaultColorForShape(shape) {
	switch (shape) {
		case "Sphere": return "#3b82f6";
		case "Cylinder": return "#52c46b";
		case "Wedge": return "#f2c94c";
		case "Cone": return "#eb8334";
		case "Torus": return "#7c5ce6";
		default: return "#a3a2a5";
	}
}
function createStarterObjects() {
	return [
		{
			id: "obj-spawn-pad",
			name: "SpawnPad",
			shape: "Part",
			position: [
				0,
				.25,
				0
			],
			rotation: [
				0,
				0,
				0
			],
			size: [
				8,
				.5,
				8
			],
			color: "#5a6270",
			transparency: 0,
			material: "Concrete",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		},
		{
			id: "obj-red-block",
			name: "Block",
			shape: "Part",
			position: [
				-6,
				1.5,
				-2
			],
			rotation: [
				0,
				0,
				0
			],
			size: [
				4,
				3,
				4
			],
			color: "#df4848",
			transparency: 0,
			material: "SmoothPlastic",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		},
		{
			id: "obj-blue-sphere",
			name: "Sphere",
			shape: "Sphere",
			position: [
				6,
				1.5,
				-2
			],
			rotation: [
				0,
				0,
				0
			],
			size: [
				3,
				3,
				3
			],
			color: "#3b82f6",
			transparency: 0,
			material: "Metal",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		},
		{
			id: "obj-yellow-wedge",
			name: "Ramp",
			shape: "Wedge",
			position: [
				0,
				1.25,
				-7
			],
			rotation: [
				0,
				0,
				0
			],
			size: [
				5,
				2.5,
				4
			],
			color: "#f2c94c",
			transparency: 0,
			material: "Plastic",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		},
		{
			id: "obj-green-pillar",
			name: "Pillar",
			shape: "Cylinder",
			position: [
				-6,
				2,
				-7
			],
			rotation: [
				0,
				0,
				0
			],
			size: [
				2.5,
				4,
				2.5
			],
			color: "#52c46b",
			transparency: 0,
			material: "Plastic",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		}
	];
}
function nextObjectName(shape, existing) {
	const taken = new Set(existing.map((o) => o.name));
	if (!taken.has(shape)) return shape;
	let index = 2;
	while (taken.has(`${shape} ${index}`)) index += 1;
	return `${shape} ${index}`;
}
function sanitizeSceneObject(raw) {
	if (!raw || typeof raw !== "object") return null;
	const o = raw;
	if (typeof o.id !== "string" || !o.id.trim()) return null;
	if (typeof o.name !== "string" || !o.name.trim()) return null;
	const shape = isShapeKind(o.shape) ? o.shape : "Part";
	const material = isMaterialKind(o.material) ? o.material : "Plastic";
	const parseVec3 = (input, fallback, min = -1e4, max = 1e4) => {
		if (!Array.isArray(input) || input.length !== 3) return fallback;
		const nums = input.map((v, i) => typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : fallback[i]);
		return [
			nums[0],
			nums[1],
			nums[2]
		];
	};
	return {
		id: o.id.slice(0, 64),
		name: o.name.trim().replace(/\s+/g, " ").slice(0, 48),
		shape,
		position: parseVec3(o.position, [
			0,
			1,
			0
		], -512, 512),
		rotation: parseVec3(o.rotation, [
			0,
			0,
			0
		], -3600, 3600),
		size: parseVec3(o.size, defaultSizeForShape(shape), .1, 256),
		color: isHexColor(o.color) ? o.color : defaultColorForShape(shape),
		transparency: typeof o.transparency === "number" && Number.isFinite(o.transparency) ? clamp(o.transparency, 0, 1) : 0,
		material,
		anchored: typeof o.anchored === "boolean" ? o.anchored : true,
		canCollide: typeof o.canCollide === "boolean" ? o.canCollide : true,
		locked: typeof o.locked === "boolean" ? o.locked : false,
		castShadow: typeof o.castShadow === "boolean" ? o.castShadow : true,
		visible: typeof o.visible === "boolean" ? o.visible : true
	};
}
var LIMITS = {
	explorer: [14, 36],
	properties: [16, 38],
	output: [22, 55]
};
var INITIAL_SIZES = {
	explorer: 20,
	properties: 23,
	output: 36
};
function clampSize(panel, value) {
	const [min, max] = LIMITS[panel];
	return Math.min(max, Math.max(min, value));
}
var STORAGE_KEY = "forge-studio-project-v3";
var LEGACY_STORAGE_KEY = "forge-studio-shell-v2";
var INITIAL_PANELS = {
	explorer: true,
	properties: true,
	output: false
};
function stamp() {
	return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false
	});
}
function cloneObjects(objects) {
	return objects.map((o) => ({
		...o,
		position: [
			o.position[0],
			o.position[1],
			o.position[2]
		],
		rotation: [
			o.rotation[0],
			o.rotation[1],
			o.rotation[2]
		],
		size: [
			o.size[0],
			o.size[1],
			o.size[2]
		]
	}));
}
function createId() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `obj-${crypto.randomUUID().slice(0, 8)}`;
	return `obj-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
function snapValue(val, step) {
	if (!Number.isFinite(step) || step <= 0) return val;
	return roundNum(Math.round(val / step) * step, 3);
}
function validSelectedId(id, objects) {
	if (typeof id === "string") {
		if (SERVICE_BY_ID.has(id)) return id;
		if (objects.some((o) => o.id === id)) return id;
	}
	return "workspace";
}
function sanitizePersisted(raw) {
	if (!raw || typeof raw !== "object") return null;
	const value = raw;
	const patch = {};
	if (typeof value.projectName === "string") {
		const name = value.projectName.trim().replace(/\s+/g, " ");
		if (name && name.length <= 48) patch.projectName = name;
	}
	let objects;
	if (Array.isArray(value.objects)) {
		const parsed = [];
		const seen = /* @__PURE__ */ new Set();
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
	if (typeof value.selectedId === "string") patch.selectedId = validSelectedId(value.selectedId, objects ?? []);
	if (value.expanded && typeof value.expanded === "object") {
		const expanded = {};
		const source = value.expanded;
		for (const id of SERVICE_BY_ID.keys()) if (source[id] === true) expanded[id] = true;
		patch.expanded = expanded;
	}
	if (value.panels && typeof value.panels === "object") {
		const panels = value.panels;
		patch.panels = {
			explorer: panels.explorer !== false,
			properties: panels.properties !== false,
			output: panels.output === true
		};
	}
	if (value.sizes && typeof value.sizes === "object") {
		const source = value.sizes;
		const sizes = { ...INITIAL_SIZES };
		for (const panel of Object.keys(sizes)) {
			const size = source[panel];
			if (typeof size === "number" && Number.isFinite(size)) sizes[panel] = clampSize(panel, size);
		}
		patch.sizes = sizes;
	}
	if (isToolMode(value.tool)) patch.tool = value.tool;
	if (value.transformSpace === "world" || value.transformSpace === "local") patch.transformSpace = value.transformSpace;
	if (value.snap && typeof value.snap === "object") {
		const s = value.snap;
		patch.snap = {
			enabled: typeof s.enabled === "boolean" ? s.enabled : DEFAULT_SNAP.enabled,
			moveStep: typeof s.moveStep === "number" && Number.isFinite(s.moveStep) ? clamp(s.moveStep, .1, 16) : DEFAULT_SNAP.moveStep,
			rotateStep: typeof s.rotateStep === "number" && Number.isFinite(s.rotateStep) ? clamp(s.rotateStep, 1, 90) : DEFAULT_SNAP.rotateStep,
			scaleStep: typeof s.scaleStep === "number" && Number.isFinite(s.scaleStep) ? clamp(s.scaleStep, .05, 8) : DEFAULT_SNAP.scaleStep
		};
	}
	if (typeof value.showGrid === "boolean") patch.showGrid = value.showGrid;
	if (typeof value.baseplateVisible === "boolean") patch.baseplateVisible = value.baseplateVisible;
	if (isHexColor(value.baseplateColor)) patch.baseplateColor = value.baseplateColor;
	if (typeof value.baseplateSize === "number" && Number.isFinite(value.baseplateSize)) patch.baseplateSize = clamp(Math.round(value.baseplateSize), 32, 256);
	if (typeof value.clockTime === "number" && Number.isFinite(value.clockTime)) patch.clockTime = clamp(value.clockTime, 0, 24);
	if (typeof value.localSaveTimestamp === "number" && Number.isFinite(value.localSaveTimestamp)) patch.localSaveTimestamp = value.localSaveTimestamp;
	return patch;
}
function cleanProjectName(input) {
	const name = input.trim().replace(/\s+/g, " ");
	if (!name || name.length > 48) return null;
	return name;
}
function cleanObjectName(input) {
	const name = input.trim().replace(/\s+/g, " ");
	if (!name || name.length > 48) return null;
	return name;
}
function isSceneObjectId(id) {
	return !SERVICE_BY_ID.has(id);
}
function writeStorage(state) {
	const payload = {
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
		localSaveTimestamp: state.localSaveTimestamp
	};
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
	} catch {}
}
var useStudio = create((set, get) => ({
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
	cameraFocusTrigger: {
		id: null,
		seq: 0
	},
	historyPast: [],
	historyFuture: [],
	openTab: (bottomTab) => set((state) => ({
		bottomTab,
		previewMode: false,
		panels: {
			...state.panels,
			output: true
		}
	})),
	resize: (panel, value) => set((state) => ({ sizes: {
		...state.sizes,
		[panel]: clampSize(panel, value)
	} })),
	togglePanel: (panel) => set((state) => ({
		previewMode: false,
		panels: {
			...state.panels,
			[panel]: !state.panels[panel]
		}
	})),
	setPreviewMode: (enabled) => set({ previewMode: enabled }),
	showAllPanels: () => set({
		previewMode: false,
		panels: {
			explorer: true,
			properties: true,
			output: false
		},
		sizes: { ...INITIAL_SIZES }
	}),
	select: (selectedId) => set({ selectedId }),
	toggleExpanded: (id) => set((state) => ({ expanded: {
		...state.expanded,
		[id]: !state.expanded[id]
	} })),
	expandAll: () => {
		const expanded = {};
		for (const id of SERVICE_BY_ID.keys()) expanded[id] = true;
		set({ expanded });
	},
	collapseAll: () => set({ expanded: {} }),
	log: (message, level = "info") => set((state) => {
		const line = {
			id: state.logs.length > 0 ? state.logs[state.logs.length - 1].id + 1 : 1,
			time: stamp(),
			level,
			message
		};
		return { logs: [...state.logs, line].slice(-200) };
	}),
	clearLogs: () => set({ logs: [] }),
	newProject: (name) => {
		set({
			projectName: name,
			objects: [{
				id: createId(),
				name: "SpawnPad",
				shape: "Part",
				position: [
					0,
					.25,
					0
				],
				rotation: [
					0,
					0,
					0
				],
				size: [
					8,
					.5,
					8
				],
				color: "#5a6270",
				transparency: 0,
				material: "Concrete",
				anchored: true,
				canCollide: true,
				locked: false,
				castShadow: true,
				visible: true
			}],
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
			cameraFocusTrigger: {
				id: null,
				seq: get().cameraFocusTrigger.seq + 1
			}
		});
		get().log(`Created project "${name}".`, "stage");
	},
	renameProject: (name) => {
		set({ projectName: name });
		get().log(`Renamed project to "${name}".`, "stage");
	},
	setTool: (tool) => set({ tool }),
	setTransformSpace: (transformSpace) => set({ transformSpace }),
	setSnap: (patch) => set((state) => ({ snap: {
		...state.snap,
		...patch
	} })),
	toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
	setBaseplate: (patch) => set((state) => ({
		baseplateVisible: typeof patch.visible === "boolean" ? patch.visible : state.baseplateVisible,
		baseplateColor: patch.color && isHexColor(patch.color) ? patch.color : state.baseplateColor,
		baseplateSize: typeof patch.size === "number" && Number.isFinite(patch.size) ? clamp(Math.round(patch.size), 32, 256) : state.baseplateSize
	})),
	setClockTime: (hours) => set({ clockTime: clamp(hours, 0, 24) }),
	focusObject: (id) => set((state) => ({ cameraFocusTrigger: {
		id,
		seq: state.cameraFocusTrigger.seq + 1
	} })),
	pushHistory: () => set((state) => ({
		historyPast: [...state.historyPast.slice(-49), {
			objects: cloneObjects(state.objects),
			selectedId: state.selectedId
		}],
		historyFuture: []
	})),
	undo: () => {
		const state = get();
		if (state.historyPast.length === 0) return;
		const previous = state.historyPast[state.historyPast.length - 1];
		const currentSnapshot = {
			objects: cloneObjects(state.objects),
			selectedId: state.selectedId
		};
		set({
			objects: cloneObjects(previous.objects),
			selectedId: validSelectedId(previous.selectedId, previous.objects),
			historyPast: state.historyPast.slice(0, -1),
			historyFuture: [currentSnapshot, ...state.historyFuture.slice(0, 49)]
		});
		get().log("Undo", "info");
	},
	redo: () => {
		const state = get();
		if (state.historyFuture.length === 0) return;
		const next = state.historyFuture[0];
		const currentSnapshot = {
			objects: cloneObjects(state.objects),
			selectedId: state.selectedId
		};
		set({
			objects: cloneObjects(next.objects),
			selectedId: validSelectedId(next.selectedId, next.objects),
			historyPast: [...state.historyPast.slice(-49), currentSnapshot],
			historyFuture: state.historyFuture.slice(1)
		});
		get().log("Redo", "info");
	},
	addObject: (shape, customName) => {
		const state = get();
		const size = defaultSizeForShape(shape);
		const step = state.snap.enabled ? state.snap.moveStep : 0;
		const count = state.objects.length;
		const spread = (count % 5 - 2) * 2;
		const x = step ? snapValue(spread, step) : spread;
		const z = step ? snapValue(Math.floor(count / 5) * 2, step) : Math.floor(count / 5) * 2;
		const obj = {
			id: createId(),
			name: customName ? customName : nextObjectName(shape, state.objects),
			shape,
			position: [
				roundNum(x),
				roundNum(size[1] / 2),
				roundNum(z)
			],
			rotation: [
				0,
				0,
				0
			],
			size,
			color: defaultColorForShape(shape),
			transparency: 0,
			material: shape === "Sphere" ? "SmoothPlastic" : "Plastic",
			anchored: true,
			canCollide: true,
			locked: false,
			castShadow: true,
			visible: true
		};
		set({
			historyPast: [...state.historyPast.slice(-49), {
				objects: cloneObjects(state.objects),
				selectedId: state.selectedId
			}],
			historyFuture: [],
			objects: [...state.objects, obj],
			selectedId: obj.id,
			expanded: {
				...state.expanded,
				workspace: true
			}
		});
		get().log(`Inserted ${obj.shape} "${obj.name}".`, "stage");
		return obj;
	},
	updateObject: (id, patch, options) => {
		const state = get();
		const index = state.objects.findIndex((o) => o.id === id);
		if (index === -1) return;
		const current = state.objects[index];
		const nextSize = patch.size ? [
			clamp(roundNum(patch.size[0], 3), .1, 256),
			clamp(roundNum(patch.size[1], 3), .1, 256),
			clamp(roundNum(patch.size[2], 3), .1, 256)
		] : current.size;
		const nextPos = patch.position ? [
			clamp(roundNum(patch.position[0], 3), -512, 512),
			clamp(roundNum(patch.position[1], 3), -512, 512),
			clamp(roundNum(patch.position[2], 3), -512, 512)
		] : current.position;
		const nextRot = patch.rotation ? [
			roundNum(patch.rotation[0], 2),
			roundNum(patch.rotation[1], 2),
			roundNum(patch.rotation[2], 2)
		] : current.rotation;
		const updated = {
			...current,
			...patch,
			position: nextPos,
			rotation: nextRot,
			size: nextSize,
			transparency: typeof patch.transparency === "number" ? clamp(roundNum(patch.transparency, 2), 0, 1) : current.transparency,
			color: patch.color && isHexColor(patch.color) ? patch.color : current.color
		};
		const nextObjects = [...state.objects];
		nextObjects[index] = updated;
		set({
			objects: nextObjects,
			...options?.recordHistory ? {
				historyPast: [...state.historyPast.slice(-49), {
					objects: cloneObjects(state.objects),
					selectedId: state.selectedId
				}],
				historyFuture: []
			} : {}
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
			logMessage: `Renamed "${current.name}" to "${clean}".`
		});
		return true;
	},
	duplicateObject: (targetId) => {
		const state = get();
		const id = targetId ?? state.selectedId;
		const source = state.objects.find((o) => o.id === id);
		if (!source) return null;
		const offset = state.snap.enabled ? Math.max(1, state.snap.moveStep * 2) : 2;
		const copy = {
			...source,
			id: createId(),
			name: nextObjectName(source.shape, state.objects),
			position: [
				roundNum(source.position[0] + offset, 3),
				source.position[1],
				roundNum(source.position[2] + offset, 3)
			],
			rotation: [...source.rotation],
			size: [...source.size],
			locked: false
		};
		set({
			historyPast: [...state.historyPast.slice(-49), {
				objects: cloneObjects(state.objects),
				selectedId: state.selectedId
			}],
			historyFuture: [],
			objects: [...state.objects, copy],
			selectedId: copy.id,
			expanded: {
				...state.expanded,
				workspace: true
			}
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
		const nextSelected = state.selectedId === id ? remaining[Math.min(index, remaining.length - 1)]?.id ?? "workspace" : state.selectedId;
		set({
			historyPast: [...state.historyPast.slice(-49), {
				objects: cloneObjects(state.objects),
				selectedId: state.selectedId
			}],
			historyFuture: [],
			objects: remaining,
			selectedId: nextSelected
		});
		get().log(`Deleted "${removed.name}".`, "info");
		return true;
	},
	resetObjectTransform: (id) => {
		const obj = get().objects.find((o) => o.id === id);
		if (!obj) return;
		get().updateObject(id, {
			position: [
				0,
				roundNum(obj.size[1] / 2, 3),
				0
			],
			rotation: [
				0,
				0,
				0
			]
		}, {
			recordHistory: true,
			logMessage: `Reset transform for "${obj.name}".`
		});
	},
	saveLocalProject: () => {
		set({ localSaveTimestamp: Date.now() });
		writeStorage(get());
		get().log(`Saved "${get().projectName}" (${get().objects.length} objects) on this device.`, "stage");
	},
	exportProjectJson: () => {
		const s = get();
		return JSON.stringify({
			format: "forge-studio-place",
			version: 1,
			projectName: s.projectName,
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			baseplate: {
				visible: s.baseplateVisible,
				color: s.baseplateColor,
				size: s.baseplateSize,
				showGrid: s.showGrid
			},
			lighting: { clockTime: s.clockTime },
			objects: s.objects
		}, null, 2);
	},
	importProjectJson: (raw) => {
		let parsed;
		try {
			parsed = JSON.parse(raw);
		} catch {
			return {
				ok: false,
				error: "File is not valid JSON."
			};
		}
		if (!parsed || typeof parsed !== "object") return {
			ok: false,
			error: "Project data must be a JSON object."
		};
		const data = parsed;
		if (!Array.isArray(data.objects)) return {
			ok: false,
			error: "Missing objects array in project file."
		};
		const nextObjects = [];
		const seen = /* @__PURE__ */ new Set();
		for (const item of data.objects) {
			const clean = sanitizeSceneObject(item);
			if (clean && !seen.has(clean.id)) {
				seen.add(clean.id);
				nextObjects.push(clean);
			}
		}
		const name = typeof data.projectName === "string" ? cleanProjectName(data.projectName) ?? get().projectName : get().projectName;
		const bp = data.baseplate && typeof data.baseplate === "object" ? data.baseplate : {};
		const lighting = data.lighting && typeof data.lighting === "object" ? data.lighting : {};
		get().pushHistory();
		set({
			projectName: name,
			objects: nextObjects,
			selectedId: nextObjects[0]?.id ?? "workspace",
			expanded: {
				...get().expanded,
				workspace: true
			},
			baseplateVisible: typeof bp.visible === "boolean" ? bp.visible : get().baseplateVisible,
			baseplateColor: isHexColor(bp.color) ? bp.color : get().baseplateColor,
			baseplateSize: typeof bp.size === "number" && Number.isFinite(bp.size) ? clamp(Math.round(bp.size), 32, 256) : get().baseplateSize,
			showGrid: typeof bp.showGrid === "boolean" ? bp.showGrid : get().showGrid,
			clockTime: typeof lighting.clockTime === "number" && Number.isFinite(lighting.clockTime) ? clamp(lighting.clockTime, 0, 24) : get().clockTime,
			localSaveTimestamp: Date.now()
		});
		writeStorage(get());
		get().log(`Imported "${name}" (${nextObjects.length} objects).`, "stage");
		return {
			ok: true,
			count: nextObjects.length
		};
	}
}));
function bindStudioPersistence() {
	try {
		const rawV3 = localStorage.getItem(STORAGE_KEY);
		if (rawV3) {
			const saved = sanitizePersisted(JSON.parse(rawV3));
			if (saved) useStudio.setState(saved);
		} else {
			const rawV2 = localStorage.getItem(LEGACY_STORAGE_KEY);
			if (rawV2) {
				const legacy = sanitizePersisted(JSON.parse(rawV2));
				if (legacy) useStudio.setState({
					projectName: legacy.projectName ?? useStudio.getState().projectName,
					panels: legacy.panels ?? useStudio.getState().panels,
					sizes: legacy.sizes ?? useStudio.getState().sizes
				});
			}
		}
	} catch {}
	let timer = null;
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
/** A collapsible, finger-resizable side panel. Width is a share of the screen so the viewport stays largest. */
function SideDock({ side, label, children }) {
	const open = useStudio((state) => state.panels[side]);
	const size = useStudio((state) => state.sizes[side]);
	const togglePanel = useStudio((state) => state.togglePanel);
	const resize = useStudio((state) => state.resize);
	const left = side === "explorer";
	const Icon = left ? PanelLeft : PanelRight;
	if (!open) return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		"aria-label": `Show ${label}`,
		className: `flex w-9 shrink-0 items-start justify-center bg-surface pt-2.5 text-faint hover:bg-raised hover:text-fg ${left ? "border-r" : "border-l"} border-line`,
		onClick: () => togglePanel(side),
		children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
			className: "size-4",
			"aria-hidden": "true"
		})
	});
	const handle = /* @__PURE__ */ import_jsx_runtime.jsx(Resizer, {
		label: `Resize ${label}`,
		axis: "x",
		value: size,
		onDrag: (event) => resize(side, (left ? event.clientX : window.innerWidth - event.clientX) / window.innerWidth * 100),
		onStep: (step) => resize(side, size + (left ? step : -step))
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		left ? null : handle,
		/* @__PURE__ */ import_jsx_runtime.jsx("aside", {
			className: "min-w-36 shrink-0 overflow-hidden",
			style: { width: `${size}%` },
			"aria-label": label,
			children
		}),
		left ? handle : null
	] });
}
function Resizer({ label, axis, value, onDrag, onStep }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		role: "separator",
		tabIndex: 0,
		"aria-label": label,
		"aria-valuenow": Math.round(value),
		"aria-orientation": axis === "x" ? "vertical" : "horizontal",
		className: `relative z-20 shrink-0 touch-none bg-line ${axis === "x" ? "w-px cursor-col-resize" : "h-px cursor-row-resize"}`,
		onPointerDown: (event) => event.currentTarget.setPointerCapture(event.pointerId),
		onPointerMove: (event) => {
			if (event.currentTarget.hasPointerCapture(event.pointerId)) onDrag(event);
		},
		onKeyDown: (event) => {
			const forward = axis === "x" ? "ArrowRight" : "ArrowDown";
			const back = axis === "x" ? "ArrowLeft" : "ArrowUp";
			if (event.key === forward) onStep(2);
			if (event.key === back) onStep(-2);
		},
		children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `absolute ${axis === "x" ? "-inset-x-2.5 inset-y-0" : "-inset-y-2.5 inset-x-0"}` })
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Output() {
	const logs = useStudio((state) => state.logs);
	const endRef = import_react.useRef(null);
	import_react.useEffect(() => {
		endRef.current?.scrollIntoView({ block: "nearest" });
	}, [logs]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex h-full min-h-0 flex-col bg-bg",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain py-1 font-mono",
			role: "log",
			"aria-live": "polite",
			children: [logs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "px-3 py-2 text-xs text-faint",
				children: "No messages. Project actions will show up here."
			}) : logs.map((line) => /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
				className: "flex gap-3 px-3 py-1 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("time", {
					className: "shrink-0 text-faint tabular-nums",
					children: line.time
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: cn("text-pretty", line.level === "stage" ? "text-accent-text" : "text-fg"),
					children: line.message
				})]
			}, line.id)), /* @__PURE__ */ import_jsx_runtime.jsx("div", { ref: endRef })]
		})
	});
}
var TABS = [{
	id: "output",
	label: "Output"
}, {
	id: "script",
	label: "Script Editor"
}];
function BottomPanel() {
	const open = useStudio((state) => state.panels.output);
	const size = useStudio((state) => state.sizes.output);
	const tab = useStudio((state) => state.bottomTab);
	const resize = useStudio((state) => state.resize);
	const togglePanel = useStudio((state) => state.togglePanel);
	const openTab = useStudio((state) => state.openTab);
	const clearLogs = useStudio((state) => state.clearLogs);
	const ref = import_react.useRef(null);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		ref,
		className: "flex shrink-0 flex-col border-t border-line bg-bg",
		style: open ? { height: `${size}%` } : void 0,
		children: [
			open ? /* @__PURE__ */ import_jsx_runtime.jsx(Resizer, {
				label: "Resize bottom panel",
				axis: "y",
				value: size,
				onDrag: (event) => {
					const parent = ref.current?.parentElement?.getBoundingClientRect();
					if (parent) resize("output", (parent.bottom - event.clientY) / parent.height * 100);
				},
				onStep: (step) => resize("output", size - step)
			}) : null,
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex h-9 shrink-0 items-center bg-surface",
				children: [TABS.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					"aria-pressed": open && tab === item.id,
					className: cn("h-9 px-3.5 text-xs font-medium", open && tab === item.id ? "text-accent-text" : "text-muted hover:text-fg"),
					onClick: () => openTab(item.id),
					children: item.label
				}, item.id)), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "ml-auto flex",
					children: [open && tab === "output" ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						className: "grid size-9 place-items-center text-muted hover:text-fg",
						"aria-label": "Clear output",
						onClick: clearLogs,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}) : null, /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						className: "grid size-9 place-items-center text-muted hover:text-fg",
						"aria-label": open ? "Collapse bottom panel" : "Expand bottom panel",
						onClick: () => togglePanel("output"),
						children: open ? /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "size-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronUp, { className: "size-4" })
					})]
				})]
			}),
			open ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "min-h-0 flex-1 overflow-hidden",
				children: tab === "output" ? /* @__PURE__ */ import_jsx_runtime.jsx(Output, {}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "p-3 text-xs text-muted",
					children: "Luau script editing is planned for a future update."
				})
			}) : null
		]
	});
}
var STAGES = [
	{
		id: 1,
		title: "Landscape interface",
		live: true,
		detail: "Fullscreen mobile toolbar, resizable collapsible Explorer and Properties, compact tool strip."
	},
	{
		id: 2,
		title: "Roblox sign-in and profile",
		live: true,
		detail: "Official Roblox OAuth with PKCE (stays disconnected until configured). Forge never asks for passwords."
	},
	{
		id: 3,
		title: "3D viewport and touch camera",
		live: true,
		detail: "Real Three.js editor with baseplate, grid, one-finger orbit, two-finger pinch zoom & pan, and tap selection."
	},
	{
		id: 4,
		title: "Object editing & transform tools",
		live: true,
		detail: "Part, Sphere, Cylinder, Wedge, Cone, Torus with Move, Rotate, Scale gizmos, snapping, duplicate, delete, undo/redo."
	},
	{
		id: 5,
		title: "Explorer and Properties",
		live: true,
		detail: "Scrollable live hierarchy with inline rename, visibility/lock toggles, and real-time Position, Size, Rotation, Color, Transparency, Material editing."
	},
	{
		id: 6,
		title: "Local saving and JSON export",
		live: true,
		detail: "Autosaves on this device with manual save, JSON export, and JSON import."
	},
	{
		id: 7,
		title: "Luau script editor",
		live: false,
		detail: "Write scripts locally. Forge does not execute Luau."
	},
	{
		id: 8,
		title: "Roblox Open Cloud publishing",
		live: false,
		detail: "Upload a place file once Roblox OAuth/Open Cloud credentials are configured."
	},
	{
		id: 9,
		title: "Android APK packaging",
		live: false,
		detail: "Landscape-locked packaged app build."
	}
];
function StudioDialog({ kind, onClose }) {
	const projectName = useStudio((state) => state.projectName);
	const newProject = useStudio((state) => state.newProject);
	const renameProject = useStudio((state) => state.renameProject);
	const [draft, setDraft] = import_react.useState("");
	const [error, setError] = import_react.useState("");
	import_react.useEffect(() => {
		if (kind === "new") setDraft("");
		if (kind === "rename") setDraft(projectName);
		setError("");
	}, [kind, projectName]);
	function submitName() {
		const name = cleanProjectName(draft);
		if (!name) {
			setError("Use 1 to 48 characters.");
			return;
		}
		if (kind === "new") newProject(name);
		if (kind === "rename") renameProject(name);
		onClose();
	}
	const naming = kind === "new" || kind === "rename";
	const title = kind === "new" ? "New project" : kind === "rename" ? "Rename project" : "Forge Studio";
	return /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
		open: kind !== null,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogPortal, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogOverlay, { className: "fixed inset-0 z-40 bg-scrim" }), /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
			className: "studio-dialog fixed top-1/2 right-4 left-4 z-50 mx-auto max-w-md -translate-y-1/2 overflow-y-auto rounded-xl bg-surface p-5 shadow-pop",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle, {
						className: "text-lg font-semibold text-balance text-fg",
						children: title
					}), /* @__PURE__ */ import_jsx_runtime.jsx(DialogClose, {
						className: "grid size-10 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg",
						"aria-label": "Close",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, {
							className: "size-4",
							"aria-hidden": "true"
						})
					})]
				}),
				naming ? /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					className: "mt-4",
					onSubmit: (event) => {
						event.preventDefault();
						submitName();
					},
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(DialogDescription, {
							className: "text-sm text-pretty text-muted",
							children: kind === "new" ? "Starts a fresh baseplate with a SpawnPad saved locally on this device." : "Updates the project name shown in the toolbar and exported JSON file."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "mt-4 block text-sm text-muted",
							htmlFor: "project-name",
							children: "Project name"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							id: "project-name",
							value: draft,
							maxLength: 48,
							autoComplete: "off",
							onChange: (event) => {
								setDraft(event.target.value);
								setError("");
							},
							className: "mt-1 h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg outline-none focus:border-accent"
						}),
						error ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-sm text-accent-text",
							children: error
						}) : null,
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-5 flex justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogClose, {
								className: "h-11 rounded-md bg-raised px-4 text-sm font-medium text-fg",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "submit",
								className: "h-11 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg",
								children: kind === "new" ? "Create" : "Rename"
							})]
						})
					]
				}) : null,
				kind === "about" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogDescription, {
					className: "mt-3 text-sm text-pretty text-muted",
					children: "Unofficial mobile 3D place editor built for landscape phones and tablets. Works offline locally without Roblox login. Not affiliated with Roblox."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("ol", {
					className: "mt-4 flex flex-col gap-3",
					children: STAGES.map((stage) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: cn("w-6 shrink-0 font-mono text-xs tabular-nums pt-0.5", stage.live ? "text-accent-text" : "text-faint"),
							children: stage.id
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "block text-sm font-medium text-fg",
							children: [stage.title, stage.live ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "ml-2 text-xs font-medium text-accent-text",
								children: "Live"
							}) : null]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "block text-xs text-pretty text-muted",
							children: stage.detail
						})] })]
					}, stage.id))
				})] }) : null
			]
		})] })
	});
}
function CollapseButton({ panel }) {
	const togglePanel = useStudio((state) => state.togglePanel);
	return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		className: "grid size-9 shrink-0 place-items-center text-muted hover:bg-raised hover:text-fg",
		"aria-label": `Collapse ${panel === "explorer" ? "Explorer" : "Properties"}`,
		onClick: () => togglePanel(panel),
		children: /* @__PURE__ */ import_jsx_runtime.jsx(X, {
			className: "size-4",
			"aria-hidden": "true"
		})
	});
}
var ICONS = {
	Workspace: Box,
	Camera,
	Terrain: Mountain,
	Players: Users,
	Lighting: Sun,
	ReplicatedStorage: Database,
	ServerStorage: HardDrive,
	ServerScriptService: ScrollText,
	StarterGui: AppWindow,
	StarterPack: Backpack,
	StarterPlayer: PersonStanding,
	StarterPlayerScripts: ScrollText,
	StarterCharacterScripts: ScrollText,
	Part: Box,
	Sphere: Circle,
	Cylinder,
	Wedge: Triangle,
	Cone,
	Torus
};
function ClassIcon({ serviceClass, className }) {
	const Icon = ICONS[serviceClass] ?? Box;
	return /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
		className: className ?? "size-4 shrink-0 text-muted",
		"aria-hidden": "true"
	});
}
function ShapeIcon({ shape, className }) {
	const Icon = ICONS[shape] ?? Box;
	return /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
		className: className ?? "size-4 shrink-0 text-muted",
		"aria-hidden": "true"
	});
}
var INDENT = [
	"pl-0",
	"pl-3",
	"pl-6",
	"pl-9"
];
function SceneObjectRow({ obj, depth }) {
	const selected = useStudio((state) => state.selectedId === obj.id);
	const select = useStudio((state) => state.select);
	const renameObject = useStudio((state) => state.renameObject);
	const updateObject = useStudio((state) => state.updateObject);
	const focusObject = useStudio((state) => state.focusObject);
	const [editing, setEditing] = import_react.useState(false);
	const [draft, setDraft] = import_react.useState(obj.name);
	const rowRef = import_react.useRef(null);
	const inputRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (selected && rowRef.current) rowRef.current.scrollIntoView({ block: "nearest" });
	}, [selected]);
	import_react.useEffect(() => {
		if (editing) {
			setDraft(obj.name);
			requestAnimationFrame(() => {
				inputRef.current?.focus();
				inputRef.current?.select();
			});
		}
	}, [editing, obj.name]);
	function commitRename() {
		renameObject(obj.id, draft);
		setEditing(false);
	}
	const indent = INDENT[Math.min(depth, INDENT.length - 1)];
	return /* @__PURE__ */ import_jsx_runtime.jsx("li", {
		ref: rowRef,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: cn("group relative flex min-h-9 items-center pr-1", indent, selected ? "bg-raised" : "hover:bg-raised/50"),
			children: [
				selected ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-accent",
					"aria-hidden": "true"
				}) : null,
				/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "size-6 shrink-0",
					"aria-hidden": "true"
				}),
				editing ? /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					className: "flex min-w-0 flex-1 items-center gap-1.5 py-0.5 pr-1",
					onSubmit: (event) => {
						event.preventDefault();
						commitRename();
					},
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
						shape: obj.shape,
						className: "size-3.5 shrink-0 text-accent-text"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						ref: inputRef,
						value: draft,
						maxLength: 48,
						"aria-label": `Rename ${obj.name}`,
						className: "h-7 min-w-0 flex-1 rounded border border-accent bg-bg px-1.5 text-xs text-fg outline-none",
						onChange: (event) => setDraft(event.target.value),
						onBlur: commitRename,
						onKeyDown: (event) => {
							if (event.key === "Escape") {
								event.stopPropagation();
								setEditing(false);
							}
						}
					})]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					className: "flex min-h-9 min-w-0 flex-1 items-center gap-1.5 text-left",
					"aria-current": selected ? "true" : void 0,
					onClick: () => select(obj.id),
					onDoubleClick: () => {
						select(obj.id);
						focusObject(obj.id);
					},
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "size-2.5 shrink-0 rounded-full border border-white/25",
							style: {
								backgroundColor: obj.color,
								opacity: obj.visible ? 1 : .35
							},
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
							shape: obj.shape,
							className: cn("size-3.5 shrink-0", selected ? "text-accent-text" : "text-muted")
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: cn("truncate text-xs", selected ? "font-medium text-accent-text" : "text-fg", !obj.visible && "opacity-50"),
							children: obj.name
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: cn("flex shrink-0 items-center", selected ? "opacity-100" : "opacity-60"),
					children: [
						selected ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"aria-label": `Rename ${obj.name}`,
							title: "Rename",
							className: "grid size-7 place-items-center rounded text-muted hover:bg-overlay hover:text-fg",
							onClick: (event) => {
								event.stopPropagation();
								setEditing(true);
							},
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, {
								className: "size-3.5",
								"aria-hidden": "true"
							})
						}) : null,
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"aria-label": obj.locked ? `Unlock ${obj.name}` : `Lock ${obj.name}`,
							title: obj.locked ? "Unlock" : "Lock",
							className: cn("grid size-7 place-items-center rounded hover:bg-overlay", obj.locked ? "text-amber-400" : "text-faint hover:text-fg"),
							onClick: (event) => {
								event.stopPropagation();
								updateObject(obj.id, { locked: !obj.locked }, {
									recordHistory: true,
									logMessage: `${obj.locked ? "Unlocked" : "Locked"} "${obj.name}".`
								});
							},
							children: obj.locked ? /* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
								className: "size-3",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ import_jsx_runtime.jsx(LockOpen, {
								className: "size-3",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"aria-label": obj.visible ? `Hide ${obj.name}` : `Show ${obj.name}`,
							title: obj.visible ? "Hide" : "Show",
							className: cn("grid size-7 place-items-center rounded hover:bg-overlay", obj.visible ? "text-faint hover:text-fg" : "text-muted"),
							onClick: (event) => {
								event.stopPropagation();
								updateObject(obj.id, { visible: !obj.visible }, {
									recordHistory: true,
									logMessage: `${obj.visible ? "Hidden" : "Shown"} "${obj.name}".`
								});
							},
							children: obj.visible ? /* @__PURE__ */ import_jsx_runtime.jsx(Eye, {
								className: "size-3.5",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, {
								className: "size-3.5",
								"aria-hidden": "true"
							})
						})
					]
				})] })
			]
		})
	});
}
function ServiceRow({ service, depth }) {
	const childServices = childrenOf(service.id);
	const objects = useStudio((state) => service.id === "workspace" ? state.objects : null);
	const expanded = useStudio((state) => Boolean(state.expanded[service.id]));
	const selected = useStudio((state) => state.selectedId === service.id);
	const toggleExpanded = useStudio((state) => state.toggleExpanded);
	const select = useStudio((state) => state.select);
	const hasChildren = childServices.length > 0 || objects !== null && objects.length > 0;
	const indent = INDENT[Math.min(depth, INDENT.length - 1)];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: cn("relative flex min-h-9 items-stretch", indent, selected ? "bg-raised" : "hover:bg-raised/50"),
		children: [
			selected ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-accent",
				"aria-hidden": "true"
			}) : null,
			hasChildren ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				className: "grid size-8 shrink-0 place-items-center text-muted hover:text-fg",
				"aria-label": expanded ? `Collapse ${service.name}` : `Expand ${service.name}`,
				"aria-expanded": expanded,
				onClick: () => toggleExpanded(service.id),
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: cn("size-3.5 transition-transform", expanded && "rotate-90") })
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "size-8 shrink-0",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				className: "flex min-h-9 min-w-0 flex-1 items-center gap-1.5 pr-2 text-left",
				"aria-current": selected ? "true" : void 0,
				onClick: () => select(service.id),
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(ClassIcon, {
						serviceClass: service.className,
						className: cn("size-3.5 shrink-0", selected ? "text-accent-text" : "text-muted")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: cn("truncate text-xs", selected ? "font-medium text-accent-text" : "text-fg"),
						children: service.name
					}),
					service.id === "workspace" && objects ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "ml-auto font-mono text-[10px] text-faint tabular-nums",
						children: objects.length
					}) : null
				]
			})
		]
	}), expanded && hasChildren ? /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
		role: "group",
		children: [childServices.map((child) => /* @__PURE__ */ import_jsx_runtime.jsx(ServiceRow, {
			service: child,
			depth: depth + 1
		}, child.id)), objects?.map((obj) => /* @__PURE__ */ import_jsx_runtime.jsx(SceneObjectRow, {
			obj,
			depth: depth + 1
		}, obj.id))]
	}) : null] });
}
function Explorer() {
	const roots = childrenOf(null);
	const addObject = useStudio((state) => state.addObject);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex h-full min-h-0 flex-col bg-surface",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex h-9 shrink-0 items-center justify-between border-b border-line pl-2.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "text-xs font-semibold tracking-wide text-fg uppercase",
				children: "Explorer"
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenu, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuTrigger, {
					"aria-label": "Insert object",
					title: "Insert object",
					className: "grid size-9 place-items-center text-accent-text hover:bg-raised",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
						className: "size-4",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuPortal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuContent, {
					sideOffset: 4,
					align: "end",
					className: "z-50 min-w-40 rounded-lg bg-overlay p-1 shadow-pop",
					children: SHAPES.map((shape) => /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
						className: "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md px-3 text-sm text-fg outline-none data-[highlighted]:bg-raised",
						onSelect: () => addObject(shape),
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
							shape,
							className: "size-4 text-accent-text"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: shape })]
					}, shape))
				}) })] }), /* @__PURE__ */ import_jsx_runtime.jsx(CollapseButton, { panel: "explorer" })]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain py-1",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
				role: "tree",
				"aria-label": "Place hierarchy",
				children: roots.map((service) => /* @__PURE__ */ import_jsx_runtime.jsx(ServiceRow, {
					service,
					depth: 0
				}, service.id))
			})
		})]
	});
}
function Properties() {
	const selectedId = useStudio((state) => state.selectedId);
	const selectedObject = useStudio((state) => state.objects.find((o) => o.id === selectedId));
	if (selectedObject) return /* @__PURE__ */ import_jsx_runtime.jsx(ObjectProperties, { obj: selectedObject });
	const service = SERVICE_BY_ID.get(selectedId) ?? SERVICE_BY_ID.get("workspace");
	if (!service) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx(ServiceProperties, { serviceId: service.id });
}
function ObjectProperties({ obj }) {
	const updateObject = useStudio((state) => state.updateObject);
	const renameObject = useStudio((state) => state.renameObject);
	const duplicateObject = useStudio((state) => state.duplicateObject);
	const deleteObject = useStudio((state) => state.deleteObject);
	const focusObject = useStudio((state) => state.focusObject);
	const resetObjectTransform = useStudio((state) => state.resetObjectTransform);
	const [nameDraft, setNameDraft] = import_react.useState(obj.name);
	import_react.useEffect(() => setNameDraft(obj.name), [obj.id, obj.name]);
	const commitName = () => {
		if (!renameObject(obj.id, nameDraft)) setNameDraft(obj.name);
	};
	const setVec = (field, axis, val) => {
		const next = [...obj[field]];
		next[axis] = val;
		updateObject(obj.id, { [field]: next }, { recordHistory: true });
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex h-full min-h-0 flex-col bg-surface",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "flex h-9 shrink-0 items-center gap-1.5 border-b border-line pl-2.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "size-2.5 shrink-0 rounded-full border border-white/25",
						style: { backgroundColor: obj.color }
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
						shape: obj.shape,
						className: "size-3.5 shrink-0 text-accent-text"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "min-w-0 flex-1 truncate text-xs font-semibold text-fg",
						children: obj.name
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(CollapseButton, { panel: "properties" })
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid shrink-0 grid-cols-5 border-b border-line bg-bg/50",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(QuickAction, {
						label: "Duplicate",
						onClick: () => duplicateObject(obj.id),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Copy, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(QuickAction, {
						label: "Focus camera",
						onClick: () => focusObject(obj.id),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Crosshair, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(QuickAction, {
						label: "Reset position",
						onClick: () => resetObjectTransform(obj.id),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(QuickAction, {
						label: obj.locked ? "Unlock" : "Lock",
						active: obj.locked,
						onClick: () => updateObject(obj.id, { locked: !obj.locked }, {
							recordHistory: true,
							logMessage: `${obj.locked ? "Unlocked" : "Locked"} "${obj.name}".`
						}),
						children: obj.locked ? /* @__PURE__ */ import_jsx_runtime.jsx(Lock, {
							className: "size-3.5 text-amber-400",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx(LockOpen, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(QuickAction, {
						label: "Delete",
						danger: true,
						onClick: () => deleteObject(obj.id),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Data",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Name",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									value: nameDraft,
									maxLength: 48,
									"aria-label": "Object name",
									onChange: (event) => setNameDraft(event.target.value),
									onBlur: commitName,
									onKeyDown: (event) => {
										if (event.key === "Enter") event.currentTarget.blur();
										else if (event.key === "Escape") {
											setNameDraft(obj.name);
											event.currentTarget.blur();
										}
									},
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Shape",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Object shape",
									value: obj.shape,
									onChange: (event) => updateObject(obj.id, { shape: event.target.value }, {
										recordHistory: true,
										logMessage: `Changed "${obj.name}" to ${event.target.value}.`
									}),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: SHAPES.map((shape) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: shape,
										children: shape
									}, shape))
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Parent",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "truncate font-mono text-xs text-muted",
									children: "Workspace"
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Transform",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Vec3Row, {
								label: "Position",
								value: obj.position,
								step: .5,
								min: -512,
								max: 512,
								onChange: (axis, val) => setVec("position", axis, val)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Vec3Row, {
								label: "Size",
								value: obj.size,
								step: .25,
								min: .1,
								max: 256,
								onChange: (axis, val) => setVec("size", axis, val)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Vec3Row, {
								label: "Rotation",
								value: obj.rotation,
								step: 15,
								min: -3600,
								max: 3600,
								unit: "°",
								onChange: (axis, val) => setVec("rotation", axis, val)
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Appearance",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Color",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex w-full items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
										className: "relative flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded border border-line",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "color",
											"aria-label": "Object color",
											value: obj.color,
											onChange: (event) => updateObject(obj.id, { color: event.target.value }, { recordHistory: false }),
											onBlur: () => updateObject(obj.id, { color: obj.color }, { recordHistory: true }),
											className: "absolute inset-0 h-full w-full cursor-pointer opacity-0"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "size-full",
											style: { backgroundColor: obj.color }
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-xs text-muted uppercase select-all",
										children: obj.color
									})]
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-8 gap-1 px-2.5 pb-2",
								children: STUDIO_COLORS.map((swatch) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									"aria-label": swatch.name,
									title: swatch.name,
									className: cn("aspect-square rounded border transition-transform active:scale-95", obj.color.toLowerCase() === swatch.hex.toLowerCase() ? "border-white ring-1 ring-accent" : "border-white/15"),
									style: { backgroundColor: swatch.hex },
									onClick: () => updateObject(obj.id, { color: swatch.hex }, { recordHistory: true })
								}, swatch.hex))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Material",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Object material",
									value: obj.material,
									onChange: (event) => updateObject(obj.id, { material: event.target.value }, {
										recordHistory: true,
										logMessage: `Set "${obj.name}" material to ${event.target.value}.`
									}),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: MATERIALS.map((mat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: mat,
										children: mat
									}, mat))
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Opacity",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex w-full items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "range",
										"aria-label": "Transparency",
										min: 0,
										max: 1,
										step: .05,
										value: obj.transparency,
										onChange: (event) => updateObject(obj.id, { transparency: Number(event.target.value) }, { recordHistory: false }),
										onPointerUp: () => updateObject(obj.id, { transparency: obj.transparency }, { recordHistory: true }),
										className: "h-6 min-w-0 flex-1 accent-accent"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "w-8 shrink-0 text-right font-mono text-[11px] text-muted tabular-nums",
										children: [Math.round(obj.transparency * 100), "%"]
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Behavior",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Visible",
								checked: obj.visible,
								onChange: (visible) => updateObject(obj.id, { visible }, { recordHistory: true })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Anchored",
								checked: obj.anchored,
								onChange: (anchored) => updateObject(obj.id, { anchored }, { recordHistory: true })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "CanCollide",
								checked: obj.canCollide,
								onChange: (canCollide) => updateObject(obj.id, { canCollide }, { recordHistory: true })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "CastShadow",
								checked: obj.castShadow,
								onChange: (castShadow) => updateObject(obj.id, { castShadow }, { recordHistory: true })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Locked",
								checked: obj.locked,
								onChange: (locked) => updateObject(obj.id, { locked }, { recordHistory: true })
							})
						]
					})
				]
			})
		]
	});
}
function ServiceProperties({ serviceId }) {
	const service = SERVICE_BY_ID.get(serviceId);
	const objectCount = useStudio((state) => state.objects.length);
	const showGrid = useStudio((state) => state.showGrid);
	const toggleGrid = useStudio((state) => state.toggleGrid);
	const baseplateVisible = useStudio((state) => state.baseplateVisible);
	const baseplateColor = useStudio((state) => state.baseplateColor);
	const baseplateSize = useStudio((state) => state.baseplateSize);
	const setBaseplate = useStudio((state) => state.setBaseplate);
	const snap = useStudio((state) => state.snap);
	const setSnap = useStudio((state) => state.setSnap);
	const clockTime = useStudio((state) => state.clockTime);
	const setClockTime = useStudio((state) => state.setClockTime);
	const addObject = useStudio((state) => state.addObject);
	const focusObject = useStudio((state) => state.focusObject);
	if (!service) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex h-full min-h-0 flex-col bg-surface",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
			className: "flex h-9 shrink-0 items-center gap-2 border-b border-line pl-2.5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(ClassIcon, {
					serviceClass: service.className,
					className: "size-3.5 shrink-0 text-accent-text"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "min-w-0 flex-1 truncate text-xs font-semibold text-fg",
					children: service.name
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(CollapseButton, { panel: "properties" })
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Data",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
							label: "Name",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate text-xs text-fg",
								children: service.name
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
							label: "ClassName",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate font-mono text-xs text-muted",
								children: service.className
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
							label: "Parent",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate font-mono text-xs text-muted",
								children: parentName(service)
							})
						})
					]
				}),
				service.id === "workspace" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Baseplate & Grid",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Baseplate",
								checked: baseplateVisible,
								onChange: (visible) => setBaseplate({ visible })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Show Grid",
								checked: showGrid,
								onChange: toggleGrid
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Size",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Baseplate size",
									value: baseplateSize,
									onChange: (event) => setBaseplate({ size: Number(event.target.value) }),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: [
										32,
										64,
										96,
										128,
										192,
										256
									].map((sz) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: sz,
										children: [
											sz,
											" × ",
											sz
										]
									}, sz))
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Color",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
										className: "relative flex h-7 w-9 cursor-pointer overflow-hidden rounded border border-line",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "color",
											"aria-label": "Baseplate color",
											value: baseplateColor,
											onChange: (event) => setBaseplate({ color: event.target.value }),
											className: "absolute inset-0 h-full w-full cursor-pointer opacity-0"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "size-full",
											style: { backgroundColor: baseplateColor }
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono text-xs text-muted uppercase",
										children: baseplateColor
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
						title: "Snapping",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(ToggleRow, {
								label: "Enabled",
								checked: snap.enabled,
								onChange: (enabled) => setSnap({ enabled })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Move",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Move snap step",
									value: snap.moveStep,
									onChange: (event) => setSnap({ moveStep: Number(event.target.value) }),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: [
										.1,
										.25,
										.5,
										1,
										2,
										4
									].map((step) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: step,
										children: [step, " studs"]
									}, step))
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Rotate",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Rotate snap step",
									value: snap.rotateStep,
									onChange: (event) => setSnap({ rotateStep: Number(event.target.value) }),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: [
										1,
										5,
										15,
										30,
										45,
										90
									].map((step) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: step,
										children: [step, "°"]
									}, step))
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
								label: "Scale",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									"aria-label": "Scale snap step",
									value: snap.scaleStep,
									onChange: (event) => setSnap({ scaleStep: Number(event.target.value) }),
									className: "h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent",
									children: [
										.1,
										.25,
										.5,
										1,
										2
									].map((step) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: step,
										children: [step, " studs"]
									}, step))
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "px-2.5 pt-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mb-2 text-xs text-muted",
							children: [
								objectCount,
								" ",
								objectCount === 1 ? "object" : "objects",
								" in Workspace."
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => addObject("Part"),
							className: "flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-accent-fg",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), "Add Part"]
						})]
					})
				] }) : null,
				service.id === "lighting" ? /* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Atmosphere",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(FieldRow, {
						label: "ClockTime",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex w-full items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "range",
								"aria-label": "Clock time",
								min: 0,
								max: 24,
								step: .25,
								value: clockTime,
								onChange: (event) => setClockTime(Number(event.target.value)),
								className: "h-6 min-w-0 flex-1 accent-accent"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "w-11 shrink-0 text-right font-mono text-[11px] text-muted tabular-nums",
								children: formatClock(clockTime)
							})]
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-4 gap-1 px-2.5 pt-1 pb-2",
						children: [
							{
								label: "Dawn",
								t: 6.5
							},
							{
								label: "Noon",
								t: 13
							},
							{
								label: "Dusk",
								t: 18
							},
							{
								label: "Night",
								t: 22.5
							}
						].map((p) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setClockTime(p.t),
							className: "h-8 rounded border border-line bg-bg text-[11px] font-medium text-muted hover:bg-raised hover:text-fg",
							children: p.label
						}, p.label))
					})]
				}) : null,
				service.id === "camera" ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "px-2.5 pt-3",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => focusObject(null),
						className: "flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-raised px-3 text-xs font-medium text-fg",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), "Reset camera view"]
					})
				}) : null,
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "px-2.5 pt-3 text-xs text-pretty text-muted",
					children: service.summary
				})
			]
		})]
	});
}
function formatClock(hours) {
	const normalized = (hours % 24 + 24) % 24;
	const h = Math.floor(normalized);
	const m = Math.round((normalized - h) * 60) % 60;
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function Section({ title, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "border-b border-line",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
			className: "bg-bg/40 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-faint uppercase",
			children: title
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "flex flex-col gap-1.5 py-2",
			children
		})]
	});
}
function FieldRow({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "grid grid-cols-[4.25rem_1fr] items-center gap-2 px-2.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "truncate text-xs text-muted",
			children: label
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "min-w-0",
			children
		})]
	});
}
function ToggleRow({ label, checked, onChange }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		onClick: () => onChange(!checked),
		className: "flex min-h-8 w-full items-center justify-between px-2.5 text-left hover:bg-raised/40",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: cn("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors", checked ? "border-accent bg-accent" : "border-line bg-bg"),
			children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: cn("size-3.5 rounded-full bg-fg transition-transform", checked ? "translate-x-4.5 bg-accent-fg" : "translate-x-0.5 bg-muted") })
		})]
	});
}
function Vec3Row({ label, value, step, min, max, unit, onChange }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "px-2.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mb-1 flex items-center justify-between",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "text-xs text-muted",
				children: label
			}), unit ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "font-mono text-[10px] text-faint",
				children: unit
			}) : null]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-3 gap-1",
			children: [
				{
					idx: 0,
					tag: "X",
					tint: "text-red-400"
				},
				{
					idx: 1,
					tag: "Y",
					tint: "text-emerald-400"
				},
				{
					idx: 2,
					tag: "Z",
					tint: "text-sky-400"
				}
			].map(({ idx, tag, tint }) => /* @__PURE__ */ import_jsx_runtime.jsx(NumericAxisInput, {
				tag,
				tint,
				value: value[idx],
				step,
				min,
				max,
				ariaLabel: `${label} ${tag}`,
				onCommit: (next) => onChange(idx, next)
			}, tag))
		})]
	});
}
function NumericAxisInput({ tag, tint, value, step, min, max, ariaLabel, onCommit }) {
	const [draft, setDraft] = import_react.useState(String(value));
	const [focused, setFocused] = import_react.useState(false);
	import_react.useEffect(() => {
		if (!focused) setDraft(String(Number(value.toFixed(2))));
	}, [value, focused]);
	const commit = () => {
		const parsed = Number.parseFloat(draft);
		if (Number.isFinite(parsed)) {
			const clamped = Math.min(max, Math.max(min, parsed));
			if (clamped !== value) onCommit(clamped);
			setDraft(String(Number(clamped.toFixed(2))));
		} else setDraft(String(Number(value.toFixed(2))));
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
		className: "flex h-8 min-w-0 items-center gap-1 rounded border border-line bg-bg px-1.5 focus-within:border-accent",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: cn("font-mono text-[10px] font-semibold", tint),
			children: tag
		}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
			type: "number",
			inputMode: "decimal",
			step,
			"aria-label": ariaLabel,
			value: draft,
			onFocus: (event) => {
				setFocused(true);
				event.target.select();
			},
			onChange: (event) => setDraft(event.target.value),
			onBlur: () => {
				setFocused(false);
				commit();
			},
			onKeyDown: (event) => {
				if (event.key === "Enter") event.currentTarget.blur();
				else if (event.key === "Escape") {
					setDraft(String(Number(value.toFixed(2))));
					event.currentTarget.blur();
				}
			},
			className: "min-w-0 flex-1 bg-transparent font-mono text-[11px] text-fg outline-none tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
		})]
	});
}
function QuickAction({ label, danger, active, onClick, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		"aria-label": label,
		title: label,
		onClick,
		className: cn("grid h-9 place-items-center border-r border-line last:border-r-0 transition-colors hover:bg-raised", danger ? "text-red-400 hover:text-red-300" : active ? "bg-raised text-fg" : "text-muted hover:text-fg"),
		children
	});
}
var ITEM = "flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-left text-sm text-fg outline-none data-[highlighted]:bg-raised data-[disabled]:opacity-40";
function MenuItem({ label, detail, disabled, icon, onSelect }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
		className: ITEM,
		disabled,
		onSelect,
		children: [
			icon,
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "flex-1",
				children: label
			}),
			detail ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "font-mono text-[11px] text-faint",
				children: detail
			}) : null
		]
	});
}
function Toolbar({ onOpen }) {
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
	const hasSelection = useStudio((state) => state.objects.some((o) => o.id === state.selectedId));
	const showGrid = useStudio((state) => state.showGrid);
	const toggleGrid = useStudio((state) => state.toggleGrid);
	const baseplateVisible = useStudio((state) => state.baseplateVisible);
	const setBaseplate = useStudio((state) => state.setBaseplate);
	const snapEnabled = useStudio((state) => state.snap.enabled);
	const setSnap = useStudio((state) => state.setSnap);
	const saveLocalProject = useStudio((state) => state.saveLocalProject);
	const exportProjectJson = useStudio((state) => state.exportProjectJson);
	const importProjectJson = useStudio((state) => state.importProjectJson);
	const fileInputRef = import_react.useRef(null);
	const [justSaved, setJustSaved] = import_react.useState(false);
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
	function handleImportFile(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		file.text().then((text) => {
			const res = importProjectJson(text);
			if (!res.ok) log(`Import failed: ${res.error}`, "info");
		}, () => log("Import failed: could not read file.", "info"));
	}
	const shown = (panel) => panels[panel] ? "Shown" : "Hidden";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("header", {
		className: "flex h-10 shrink-0 items-center gap-0.5 border-b border-line bg-surface px-1",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("input", {
				ref: fileInputRef,
				type: "file",
				accept: "application/json,.json",
				className: "hidden",
				onChange: handleImportFile
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				className: "flex h-9 items-center gap-1.5 rounded-md px-1.5 hover:bg-raised",
				"aria-label": "About Forge",
				onClick: () => onOpen("about"),
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(StudioMark, {}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "hidden text-sm font-semibold tracking-tight text-fg lg:inline",
					children: "Forge"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Menu, {
				label: "File",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "New project",
						onSelect: () => onOpen("new")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Rename project",
						onSelect: () => onOpen("rename")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Save on device",
						detail: "Local",
						onSelect: handleSave
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Export JSON file",
						onSelect: handleExport
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Import JSON file",
						onSelect: () => fileInputRef.current?.click()
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "About Forge Studio",
						onSelect: () => onOpen("about")
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Menu, {
				label: "Edit",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Undo",
						detail: "Ctrl+Z",
						disabled: !canUndo,
						onSelect: undo
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Redo",
						detail: "Ctrl+Y",
						disabled: !canRedo,
						onSelect: redo
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Duplicate selected",
						detail: "Ctrl+D",
						disabled: !hasSelection,
						onSelect: () => duplicateObject()
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Delete selected",
						detail: "Del",
						disabled: !hasSelection,
						onSelect: () => deleteObject()
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Select Workspace",
						onSelect: () => select("workspace")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Expand all",
						onSelect: expandAll
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Collapse all",
						onSelect: collapseAll
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Clear output",
						onSelect: clearLogs
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Menu, {
				label: "Insert",
				children: SHAPES.map((shape) => /* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
					label: shape,
					icon: /* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
						shape,
						className: "size-4 text-accent-text"
					}),
					onSelect: () => addObject(shape)
				}, shape))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Menu, {
				label: "View",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Explorer",
						detail: shown("explorer"),
						onSelect: () => togglePanel("explorer")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Properties",
						detail: shown("properties"),
						onSelect: () => togglePanel("properties")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Output",
						detail: shown("output"),
						onSelect: () => togglePanel("output")
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Grid",
						detail: showGrid ? "On" : "Off",
						onSelect: toggleGrid
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Baseplate",
						detail: baseplateVisible ? "Shown" : "Hidden",
						onSelect: () => setBaseplate({ visible: !baseplateVisible })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Snapping",
						detail: snapEnabled ? "On" : "Off",
						onSelect: () => setSnap({ enabled: !snapEnabled })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, { className: "my-1 h-px bg-line" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Full screen landscape",
						onSelect: () => void fullScreen()
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(MenuItem, {
						label: "Reset layout",
						onSelect: showAllPanels
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				className: "h-9 min-w-0 flex-1 truncate px-2 text-center text-xs text-muted hover:text-fg",
				"aria-label": `Rename ${projectName}`,
				onClick: () => onOpen("rename"),
				children: projectName
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				disabled: !canUndo,
				"aria-label": "Undo",
				title: "Undo (Ctrl+Z)",
				onClick: undo,
				className: "grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Undo2, {
					className: "size-4",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				disabled: !canRedo,
				"aria-label": "Redo",
				title: "Redo (Ctrl+Y)",
				onClick: redo,
				className: "grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Redo2, {
					className: "size-4",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				"aria-label": "Preview scene",
				title: "Hide panels & grid to preview",
				onClick: () => setPreviewMode(true),
				className: "flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-raised px-2.5 text-xs font-medium text-fg hover:bg-overlay",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, {
					className: "size-3.5 text-accent-text",
					"aria-hidden": "true"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "hidden min-[820px]:inline",
					children: "Preview"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				"aria-label": justSaved ? "Saved locally" : "Save project",
				title: "Save project on this device",
				onClick: handleSave,
				className: cn("ml-0.5 flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors", justSaved ? "bg-emerald-500/20 text-emerald-300" : "bg-accent text-accent-fg hover:brightness-110"),
				children: [justSaved ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, {
					className: "size-3.5",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(Save, {
					className: "size-3.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "hidden min-[760px]:inline",
					children: justSaved ? "Saved" : "Save"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AccountButton, {})
		]
	});
}
function AccountButton() {
	const { session } = useRobloxSession();
	const profile = "profile" in session ? session.profile : null;
	const [broken, setBroken] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
		to: "/account",
		className: "relative grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised",
		"aria-label": profile ? `Roblox account: ${profile.username}` : "Roblox account",
		title: profile ? `Roblox: ${profile.username}` : "Roblox account (disconnected)",
		children: [profile?.avatarUrl && !broken ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src: profile.avatarUrl,
			alt: "",
			className: "size-6 rounded-full bg-raised",
			onError: () => setBroken(true)
		}) : /* @__PURE__ */ import_jsx_runtime.jsx(CircleUserRound, {
			className: "size-5",
			"aria-hidden": "true"
		}), session.state === "connected" ? /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "absolute right-1 bottom-1 size-2 rounded-full border border-surface bg-emerald-400" }) : null]
	});
}
function Menu({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenu, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuTrigger, {
		className: "h-9 rounded-md px-2 text-xs font-medium text-muted hover:bg-raised hover:text-fg data-[state=open]:bg-raised data-[state=open]:text-fg sm:px-2.5 sm:text-sm",
		children: label
	}), /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuPortal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuContent, {
		sideOffset: 6,
		align: "start",
		className: "z-50 min-w-52 rounded-lg bg-overlay p-1 shadow-pop",
		children
	}) })] });
}
function StudioMark() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 24 24",
		className: "size-6",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
			x: "2",
			y: "2",
			width: "20",
			height: "20",
			rx: "5",
			className: "fill-accent"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M7.5 16.5v-9h5.2a2.7 2.7 0 0 1 0 5.4H7.5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.8",
			className: "text-accent-fg"
		})]
	});
}
var TOOL_ITEMS = [
	{
		id: "select",
		label: "Select",
		shortcut: "1",
		Icon: MousePointer2
	},
	{
		id: "move",
		label: "Move",
		shortcut: "2",
		Icon: Move
	},
	{
		id: "rotate",
		label: "Rotate",
		shortcut: "3",
		Icon: RotateCw
	},
	{
		id: "scale",
		label: "Scale",
		shortcut: "4",
		Icon: Maximize2
	}
];
function ToolStrip() {
	const tool = useStudio((state) => state.tool);
	const setTool = useStudio((state) => state.setTool);
	const transformSpace = useStudio((state) => state.transformSpace);
	const setTransformSpace = useStudio((state) => state.setTransformSpace);
	const snap = useStudio((state) => state.snap);
	const setSnap = useStudio((state) => state.setSnap);
	const showGrid = useStudio((state) => state.showGrid);
	const toggleGrid = useStudio((state) => state.toggleGrid);
	const addObject = useStudio((state) => state.addObject);
	const duplicateObject = useStudio((state) => state.duplicateObject);
	const deleteObject = useStudio((state) => state.deleteObject);
	const hasSelection = useStudio((state) => state.objects.some((o) => o.id === state.selectedId));
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		role: "toolbar",
		"aria-label": "3D editing tools",
		className: "flex h-10 shrink-0 items-center gap-1 overflow-x-auto overscroll-x-contain border-b border-line bg-bg px-1.5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex shrink-0 items-center gap-0.5",
				children: TOOL_ITEMS.map(({ id, label, shortcut, Icon }) => {
					const active = tool === id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"aria-label": label,
						"aria-pressed": active,
						title: `${label} (${shortcut})`,
						onClick: () => setTool(id),
						className: cn("flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors", active ? "bg-accent text-accent-fg" : "text-muted hover:bg-raised hover:text-fg"),
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "hidden min-[680px]:inline",
							children: label
						})]
					}, id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Divider, {}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex shrink-0 items-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => addObject("Part"),
					className: "flex h-8 shrink-0 items-center gap-1.5 rounded-l-md bg-raised px-2.5 text-xs font-medium text-fg hover:bg-overlay",
					title: "Insert Part",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Box, {
						className: "size-3.5 text-accent-text",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Part" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenu, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuTrigger, {
					"aria-label": "Insert shape",
					title: "More shapes",
					className: "grid h-8 w-7 shrink-0 place-items-center rounded-r-md border-l border-line bg-raised text-muted hover:bg-overlay hover:text-fg",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, {
						className: "size-3.5",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuPortal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuContent, {
					sideOffset: 4,
					align: "start",
					className: "z-50 min-w-44 rounded-lg bg-overlay p-1 shadow-pop",
					children: SHAPES.map((shape) => /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
						className: "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md px-3 text-sm text-fg outline-none data-[highlighted]:bg-raised",
						onSelect: () => addObject(shape),
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShapeIcon, {
							shape,
							className: "size-4 text-accent-text"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: shape })]
					}, shape))
				}) })] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Divider, {}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex shrink-0 items-center gap-0.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					disabled: !hasSelection,
					"aria-label": "Duplicate selected",
					title: "Duplicate (Ctrl+D)",
					onClick: () => duplicateObject(),
					className: "grid h-8 w-9 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-fg disabled:opacity-35",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Copy, {
						className: "size-3.5",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					disabled: !hasSelection,
					"aria-label": "Delete selected",
					title: "Delete",
					onClick: () => deleteObject(),
					className: "grid h-8 w-9 shrink-0 place-items-center rounded-md text-red-400 hover:bg-raised hover:text-red-300 disabled:text-muted disabled:opacity-35",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, {
						className: "size-3.5",
						"aria-hidden": "true"
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Divider, {}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "ml-auto flex shrink-0 items-center gap-1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"aria-label": `Transform space: ${transformSpace}`,
						title: "Toggle World / Local space",
						onClick: () => setTransformSpace(transformSpace === "world" ? "local" : "world"),
						className: "flex h-8 shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-muted hover:bg-raised hover:text-fg",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Globe, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "capitalize",
							children: transformSpace
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						"aria-label": "Toggle snapping",
						"aria-pressed": snap.enabled,
						title: `Snap: ${snap.enabled ? `${snap.moveStep} / ${snap.rotateStep}°` : "Off"}`,
						onClick: () => setSnap({ enabled: !snap.enabled }),
						className: cn("flex h-8 shrink-0 items-center gap-1 rounded-md border px-2 text-[11px] font-medium", snap.enabled ? "border-accent/60 bg-accent/15 text-accent-text" : "border-line bg-surface text-muted hover:bg-raised hover:text-fg"),
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Magnet, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "hidden min-[780px]:inline",
							children: snap.enabled ? `${snap.moveStep}` : "Snap"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						"aria-label": "Toggle grid",
						"aria-pressed": showGrid,
						title: "Toggle grid",
						onClick: toggleGrid,
						className: cn("grid h-8 w-9 shrink-0 place-items-center rounded-md border", showGrid ? "border-accent/60 bg-accent/15 text-accent-text" : "border-line bg-surface text-muted hover:bg-raised hover:text-fg"),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Grid3x3, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					})
				]
			})
		]
	});
}
function Divider() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: "mx-0.5 h-5 w-px shrink-0 bg-line",
		"aria-hidden": "true"
	});
}
function makeCanvas(size = 256) {
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("2D canvas unavailable");
	return [canvas, ctx];
}
function finalizeTexture(canvas, anisotropy, colorSpace, repeatX = 1, repeatY = 1) {
	const texture = new CanvasTexture(canvas);
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.repeat.set(repeatX, repeatY);
	texture.colorSpace = colorSpace;
	texture.anisotropy = anisotropy;
	texture.needsUpdate = true;
	return texture;
}
/** Deterministic pseudo-random so textures look consistent across reloads. */
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 0x6d2b79f5 >>> 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function createBaseplateTexture(anisotropy) {
	const size = 256;
	const [canvas, ctx] = makeCanvas(size);
	ctx.fillStyle = "#e6e9ef";
	ctx.fillRect(0, 0, size, size);
	const cells = 4;
	const cell = size / cells;
	ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
	ctx.lineWidth = 2;
	for (let i = 0; i <= cells; i += 1) {
		const p = i * cell;
		ctx.beginPath();
		ctx.moveTo(p, 0);
		ctx.lineTo(p, size);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(0, p);
		ctx.lineTo(size, p);
		ctx.stroke();
	}
	for (let y = 0; y < cells; y += 1) for (let x = 0; x < cells; x += 1) {
		const cx = (x + .5) * cell;
		const cy = (y + .5) * cell;
		const r = cell * .28;
		ctx.beginPath();
		ctx.arc(cx, cy, 20.42, 0, Math.PI * 2);
		ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
		ctx.fill();
		ctx.beginPath();
		ctx.arc(cx, cy, r, 0, Math.PI * 2);
		ctx.fillStyle = "#f4f6fa";
		ctx.fill();
		ctx.beginPath();
		ctx.arc(cx - 2, cy - 2, r * .72, 0, Math.PI * 2);
		ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
		ctx.fill();
	}
	return finalizeTexture(canvas, anisotropy, SRGBColorSpace, 32, 32);
}
function createPlasticStudBump(anisotropy) {
	const size = 256;
	const [canvas, ctx] = makeCanvas(size);
	ctx.fillStyle = "#787878";
	ctx.fillRect(0, 0, size, size);
	const cells = 2;
	const cell = size / cells;
	for (let y = 0; y < cells; y += 1) for (let x = 0; x < cells; x += 1) {
		const cx = (x + .5) * cell;
		const cy = (y + .5) * cell;
		const grad = ctx.createRadialGradient(cx, cy, cell * .16, cx, cy, cell * .34);
		grad.addColorStop(0, "#ffffff");
		grad.addColorStop(.6, "#dadada");
		grad.addColorStop(.85, "#555555");
		grad.addColorStop(1, "#787878");
		ctx.fillStyle = grad;
		ctx.beginPath();
		ctx.arc(cx, cy, cell * .34, 0, Math.PI * 2);
		ctx.fill();
	}
	return finalizeTexture(canvas, anisotropy, "", 2, 2);
}
function createWoodTextures(anisotropy) {
	const size = 256;
	const [cAlbedo, ctxA] = makeCanvas(size);
	const [cBump, ctxB] = makeCanvas(size);
	const rand = mulberry32(42);
	ctxA.fillStyle = "#e0d0be";
	ctxA.fillRect(0, 0, size, size);
	ctxB.fillStyle = "#808080";
	ctxB.fillRect(0, 0, size, size);
	for (let y = 0; y < size; y += 1) {
		const wave = Math.sin(y * .11) * .5 + Math.sin(y * .31 + rand() * .25) * .5;
		const tone = Math.round(205 + wave * 28 - rand() * 14);
		ctxA.fillStyle = `rgb(${tone}, ${Math.round(tone * .91)}, ${Math.round(tone * .8)})`;
		ctxA.fillRect(0, y, size, 1);
		const b = Math.round(128 + wave * 45 - rand() * 18);
		ctxB.fillStyle = `rgb(${b}, ${b}, ${b})`;
		ctxB.fillRect(0, y, size, 1);
	}
	ctxA.fillStyle = "rgba(60, 35, 18, 0.22)";
	ctxB.fillStyle = "#404040";
	for (let i = 0; i < 4; i += 1) {
		const y = i * (size / 4);
		ctxA.fillRect(0, y, size, 2);
		ctxB.fillRect(0, y, size, 2);
	}
	return {
		albedo: finalizeTexture(cAlbedo, anisotropy, SRGBColorSpace, 1, 1),
		bump: finalizeTexture(cBump, anisotropy, "", 1, 1)
	};
}
function createConcreteTexture(anisotropy) {
	const size = 256;
	const [canvas, ctx] = makeCanvas(size);
	const rand = mulberry32(1337);
	ctx.fillStyle = "#d9dce2";
	ctx.fillRect(0, 0, size, size);
	for (let i = 0; i < 2400; i += 1) {
		const x = rand() * size;
		const y = rand() * size;
		const r = .8 + rand() * 2.2;
		const v = Math.round(180 + rand() * 65);
		ctx.fillStyle = `rgba(${v}, ${v}, ${v}, ${.18 + rand() * .2})`;
		ctx.fillRect(x, y, r, r);
	}
	return finalizeTexture(canvas, anisotropy, SRGBColorSpace, 2, 2);
}
function createMarbleTexture(anisotropy) {
	const size = 256;
	const [canvas, ctx] = makeCanvas(size);
	const rand = mulberry32(777);
	ctx.fillStyle = "#f1f2f5";
	ctx.fillRect(0, 0, size, size);
	ctx.strokeStyle = "rgba(130, 140, 160, 0.28)";
	for (let v = 0; v < 9; v += 1) {
		ctx.lineWidth = 1 + rand() * 2.8;
		ctx.beginPath();
		let y = rand() * size;
		ctx.moveTo(0, y);
		for (let x = 0; x <= size; x += 16) {
			y += (rand() - .5) * 26;
			ctx.lineTo(x, y);
		}
		ctx.stroke();
	}
	return finalizeTexture(canvas, anisotropy, SRGBColorSpace, 1, 1);
}
function createGrassTexture(anisotropy) {
	const size = 256;
	const [canvas, ctx] = makeCanvas(size);
	const rand = mulberry32(9001);
	ctx.fillStyle = "#c8ddc0";
	ctx.fillRect(0, 0, size, size);
	for (let i = 0; i < 2600; i += 1) {
		const x = rand() * size;
		const y = rand() * size;
		const len = 3 + rand() * 6;
		const shade = Math.round(160 + rand() * 80);
		ctx.strokeStyle = `rgba(${Math.round(shade * .78)}, ${shade}, ${Math.round(shade * .72)}, 0.48)`;
		ctx.lineWidth = 1.2;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.lineTo(x + (rand() - .5) * 3, y - len);
		ctx.stroke();
	}
	return finalizeTexture(canvas, anisotropy, SRGBColorSpace, 2, 2);
}
function createTextureBundle(renderer) {
	const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
	const baseplate = createBaseplateTexture(anisotropy);
	const plasticStud = createPlasticStudBump(anisotropy);
	const woodPair = createWoodTextures(anisotropy);
	const concrete = createConcreteTexture(anisotropy);
	const marble = createMarbleTexture(anisotropy);
	const grass = createGrassTexture(anisotropy);
	return {
		baseplate,
		plasticStud,
		wood: woodPair.albedo,
		woodBump: woodPair.bump,
		concrete,
		marble,
		grass,
		dispose: () => {
			baseplate.dispose();
			plasticStud.dispose();
			woodPair.albedo.dispose();
			woodPair.bump.dispose();
			concrete.dispose();
			marble.dispose();
			grass.dispose();
		}
	};
}
/**
* Unit-dimension geometries centered at local origin (0, 0, 0) inside [-0.5, 0.5]^3
* so `mesh.scale.set(size[0], size[1], size[2])` maps 1:1 to exact stud dimensions.
*/
function createUnitGeometry(shape) {
	switch (shape) {
		case "Sphere": return new SphereGeometry(.5, 28, 20);
		case "Cylinder": return new CylinderGeometry(.5, .5, 1, 28);
		case "Cone": return new ConeGeometry(.5, 1, 28);
		case "Torus": {
			const geo = new TorusGeometry(.36, .14, 16, 32);
			geo.computeBoundingBox();
			return geo;
		}
		case "Wedge": {
			const shape2d = new Shape();
			shape2d.moveTo(-.5, -.5);
			shape2d.lineTo(.5, -.5);
			shape2d.lineTo(-.5, .5);
			shape2d.closePath();
			const geo = new ExtrudeGeometry(shape2d, {
				depth: 1,
				bevelEnabled: false
			});
			geo.translate(0, 0, -.5);
			geo.rotateY(Math.PI / 2);
			geo.computeVertexNormals();
			return geo;
		}
		default: return new BoxGeometry(1, 1, 1);
	}
}
function createShapeGeometries() {
	return {
		Part: createUnitGeometry("Part"),
		Sphere: createUnitGeometry("Sphere"),
		Cylinder: createUnitGeometry("Cylinder"),
		Wedge: createUnitGeometry("Wedge"),
		Cone: createUnitGeometry("Cone"),
		Torus: createUnitGeometry("Torus")
	};
}
function applyObjectMaterial(mat, kind, colorHex, transparency, textures) {
	const color = new Color(colorHex);
	const opacity = Math.max(0, Math.min(1, 1 - transparency));
	mat.color.copy(color);
	mat.map = null;
	mat.bumpMap = null;
	mat.bumpScale = 0;
	mat.emissive.setHex(0);
	mat.emissiveIntensity = 0;
	mat.metalness = .05;
	mat.roughness = .55;
	mat.transparent = opacity < .995;
	mat.opacity = opacity;
	mat.depthWrite = opacity >= .9;
	switch (kind) {
		case "Plastic":
			mat.roughness = .52;
			mat.metalness = .04;
			mat.bumpMap = textures.plasticStud;
			mat.bumpScale = .035;
			break;
		case "SmoothPlastic":
			mat.roughness = .28;
			mat.metalness = .06;
			break;
		case "Metal":
			mat.roughness = .26;
			mat.metalness = .88;
			break;
		case "Neon":
			mat.emissive.copy(color);
			mat.emissiveIntensity = 1.45;
			mat.roughness = .2;
			mat.metalness = 0;
			break;
		case "Wood":
			mat.map = textures.wood;
			mat.bumpMap = textures.woodBump;
			mat.bumpScale = .03;
			mat.roughness = .78;
			mat.metalness = .02;
			break;
		case "Glass":
			mat.roughness = .08;
			mat.metalness = .12;
			mat.transparent = true;
			mat.opacity = Math.min(opacity, Math.max(.18, opacity * .45));
			mat.depthWrite = false;
			break;
		case "Concrete":
			mat.map = textures.concrete;
			mat.bumpMap = textures.concrete;
			mat.bumpScale = .04;
			mat.roughness = .92;
			mat.metalness = 0;
			break;
		case "Marble":
			mat.map = textures.marble;
			mat.roughness = .22;
			mat.metalness = .08;
			break;
		case "Grass":
			mat.map = textures.grass;
			mat.bumpMap = textures.grass;
			mat.bumpScale = .03;
			mat.roughness = .95;
			mat.metalness = 0;
	}
	mat.needsUpdate = true;
}
var DEG2RAD = Math.PI / 180;
var RAD2DEG = 180 / Math.PI;
var DEFAULT_CAM_POS = new Vector3(16, 13, 20);
var DEFAULT_CAM_TARGET = new Vector3(0, 1.5, -2);
var _vecA = new Vector3();
var _vecB = new Vector3();
var _quatInv = new Quaternion();
var _axisX = new Vector3();
var _axisY = new Vector3();
var _axisZ = new Vector3();
var _box = new Box3();
var _size = new Vector3();
var _center = new Vector3();
var _ndc = new Vector2();
var _skyColor = new Color();
var _groundColor = new Color();
var _sunColor = new Color();
var _fogColor = new Color();
function detectSoftwareGl() {
	try {
		const probe = document.createElement("canvas");
		const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
		if (!gl) return true;
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
		const gpu = String(gl.getParameter(param) ?? "");
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
	} catch {
		return true;
	}
}
function createViewportEngine({ container, onAxesUpdate }) {
	const isSoftwareGl = detectSoftwareGl();
	const renderer = new WebGLRenderer({
		antialias: !isSoftwareGl,
		powerPreference: "high-performance",
		alpha: false
	});
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = 4;
	renderer.toneMappingExposure = 1.08;
	renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
	renderer.shadowMap.enabled = !isSoftwareGl;
	renderer.shadowMap.type = 2;
	renderer.domElement.style.display = "block";
	renderer.domElement.style.width = "100%";
	renderer.domElement.style.height = "100%";
	renderer.domElement.style.touchAction = "none";
	renderer.domElement.style.userSelect = "none";
	renderer.domElement.setAttribute("aria-label", "3D workspace viewport");
	container.appendChild(renderer.domElement);
	const scene = new Scene();
	scene.background = new Color("#1a2232");
	const fog = new Fog("#1a2232", 90, 260);
	scene.fog = fog;
	const pmremGenerator = new PMREMGenerator(renderer);
	const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), .04);
	scene.environment = envTarget.texture;
	pmremGenerator.dispose();
	const width = Math.max(1, container.clientWidth);
	const height = Math.max(1, container.clientHeight);
	const camera = new PerspectiveCamera(48, width / height, .1, 600);
	camera.position.copy(DEFAULT_CAM_POS);
	renderer.setSize(width, height, false);
	const hemiLight = new HemisphereLight("#c9dcf8", "#353c49", .95);
	scene.add(hemiLight);
	const sunLight = new DirectionalLight("#fff2de", 2.05);
	sunLight.position.set(24, 34, 20);
	sunLight.castShadow = !isSoftwareGl;
	sunLight.shadow.mapSize.set(1024, 1024);
	sunLight.shadow.camera.near = 2;
	sunLight.shadow.camera.far = 140;
	const shadowBounds = 38;
	sunLight.shadow.camera.left = -38;
	sunLight.shadow.camera.right = shadowBounds;
	sunLight.shadow.camera.top = shadowBounds;
	sunLight.shadow.camera.bottom = -38;
	sunLight.shadow.bias = -5e-4;
	sunLight.shadow.normalBias = .025;
	scene.add(sunLight);
	const rimLight = new DirectionalLight("#8cb7ff", .55);
	rimLight.position.set(-22, 14, -26);
	scene.add(rimLight);
	const textures = createTextureBundle(renderer);
	const geometries = createShapeGeometries();
	const baseplateGeo = new BoxGeometry(1, 1, 1);
	const baseplateMat = new MeshStandardMaterial({
		color: "#3f4654",
		map: textures.baseplate,
		roughness: .78,
		metalness: .05
	});
	const baseplate = new Mesh(baseplateGeo, baseplateMat);
	baseplate.name = "Baseplate";
	baseplate.receiveShadow = true;
	baseplate.position.set(0, -.5, 0);
	scene.add(baseplate);
	let currentGridSize = 128;
	let gridHelper = createGrid(currentGridSize);
	scene.add(gridHelper);
	function createGrid(size) {
		const divisions = Math.max(8, Math.min(128, Math.round(size / 2)));
		const grid = new GridHelper(size, divisions, 6065904, 3884376);
		grid.position.y = .015;
		const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
		for (const m of mats) {
			m.transparent = true;
			m.opacity = .42;
			m.depthWrite = false;
			m.polygonOffset = true;
			m.polygonOffsetFactor = -1;
			m.polygonOffsetUnits = -1;
		}
		return grid;
	}
	const orbit = new OrbitControls(camera, renderer.domElement);
	orbit.target.copy(DEFAULT_CAM_TARGET);
	orbit.enableDamping = !isSoftwareGl;
	orbit.dampingFactor = .08;
	orbit.screenSpacePanning = true;
	orbit.minDistance = 2;
	orbit.maxDistance = 180;
	orbit.maxPolarAngle = Math.PI * .85;
	orbit.rotateSpeed = .85;
	orbit.panSpeed = .9;
	orbit.zoomSpeed = 1;
	orbit.touches = {
		ONE: TOUCH.ROTATE,
		TWO: TOUCH.DOLLY_PAN
	};
	orbit.update();
	const transform = new TransformControls(camera, renderer.domElement);
	const isTouchLike = typeof window !== "undefined" && (window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 920);
	transform.setSize(isTouchLike ? 1.15 : .92);
	const transformHelper = transform.getHelper();
	scene.add(transformHelper);
	const selectionBoxGeo = new EdgesGeometry(new BoxGeometry(1.015, 1.015, 1.015));
	const selectionBoxMat = new LineBasicMaterial({
		color: 6465791,
		depthTest: true,
		transparent: true,
		opacity: .95
	});
	const selectionOutline = new LineSegments(selectionBoxGeo, selectionBoxMat);
	selectionOutline.visible = false;
	selectionOutline.renderOrder = 2;
	scene.add(selectionOutline);
	const records = /* @__PURE__ */ new Map();
	const raycaster = new Raycaster();
	let isDraggingGizmo = false;
	let lastSeenFocusSeq = useStudio.getState().cameraFocusTrigger.seq;
	let disposed = false;
	let camGoalPos = null;
	let camGoalTarget = null;
	let lastTransitionTime = 0;
	let frameId = 0;
	let renderBusy = false;
	let renderDirty = false;
	function emitAxes() {
		if (!onAxesUpdate) return;
		_quatInv.copy(camera.quaternion).invert();
		_axisX.set(1, 0, 0).applyQuaternion(_quatInv);
		_axisY.set(0, 1, 0).applyQuaternion(_quatInv);
		_axisZ.set(0, 0, 1).applyQuaternion(_quatInv);
		onAxesUpdate({
			x: [
				_axisX.x,
				_axisX.y,
				_axisX.z
			],
			y: [
				_axisY.x,
				_axisY.y,
				_axisY.z
			],
			z: [
				_axisZ.x,
				_axisZ.y,
				_axisZ.z
			]
		});
	}
	function afterDraw(cb) {
		if (disposed) return;
		const gl = renderer.getContext();
		if (typeof gl.fenceSync !== "function") {
			frameId = window.setTimeout(cb, 80);
			return;
		}
		const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
		gl.flush();
		const poll = () => {
			if (disposed) {
				if (sync) gl.deleteSync(sync);
				return;
			}
			if ((sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED) === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
			else {
				if (sync) gl.deleteSync(sync);
				frameId = window.setTimeout(cb, 80);
			}
		};
		frameId = window.setTimeout(poll, 5);
	}
	function requestRender() {
		if (disposed) return;
		if (renderBusy) {
			renderDirty = true;
			return;
		}
		renderBusy = true;
		frameId = requestAnimationFrame((now) => {
			if (disposed) return;
			renderDirty = false;
			let keepGoing = false;
			if (camGoalPos && camGoalTarget) {
				const dt = Math.min(.05, Math.max(.004, (now - lastTransitionTime) / 1e3 || .016));
				lastTransitionTime = now;
				if (isSoftwareGl) {
					camera.position.copy(camGoalPos);
					orbit.target.copy(camGoalTarget);
					camGoalPos = null;
					camGoalTarget = null;
				} else {
					camera.position.x = MathUtils.damp(camera.position.x, camGoalPos.x, 9, dt);
					camera.position.y = MathUtils.damp(camera.position.y, camGoalPos.y, 9, dt);
					camera.position.z = MathUtils.damp(camera.position.z, camGoalPos.z, 9, dt);
					orbit.target.x = MathUtils.damp(orbit.target.x, camGoalTarget.x, 9, dt);
					orbit.target.y = MathUtils.damp(orbit.target.y, camGoalTarget.y, 9, dt);
					orbit.target.z = MathUtils.damp(orbit.target.z, camGoalTarget.z, 9, dt);
					if (camera.position.distanceTo(camGoalPos) < .04 && orbit.target.distanceTo(camGoalTarget) < .04) {
						camera.position.copy(camGoalPos);
						orbit.target.copy(camGoalTarget);
						camGoalPos = null;
						camGoalTarget = null;
					} else keepGoing = true;
				}
			}
			if (orbit.update()) keepGoing = true;
			emitAxes();
			renderer.render(scene, camera);
			const done = () => {
				renderBusy = false;
				if (renderDirty || keepGoing) requestRender();
			};
			if (isSoftwareGl) afterDraw(done);
			else done();
		});
	}
	orbit.addEventListener("start", () => {
		camGoalPos = null;
		camGoalTarget = null;
	});
	orbit.addEventListener("change", requestRender);
	let dragStartSnapshotPushed = false;
	transform.addEventListener("dragging-changed", (event) => {
		isDraggingGizmo = Boolean(event.value);
		orbit.enabled = !isDraggingGizmo;
		if (isDraggingGizmo) {
			dragStartSnapshotPushed = false;
			camGoalPos = null;
			camGoalTarget = null;
		} else if (dragStartSnapshotPushed) {
			dragStartSnapshotPushed = false;
			const obj = transform.object;
			if (obj) {
				const id = obj.userData.objectId;
				const name = useStudio.getState().objects.find((o) => o.id === id)?.name;
				if (name) useStudio.getState().log(`Transformed "${name}".`, "info");
			}
		}
		requestRender();
	});
	transform.addEventListener("objectChange", () => {
		if (!isDraggingGizmo) return;
		const obj = transform.object;
		if (!obj) return;
		const id = obj.userData.objectId;
		if (!id) return;
		if (!dragStartSnapshotPushed) {
			useStudio.getState().pushHistory();
			dragStartSnapshotPushed = true;
		}
		const clampedSize = [
			Math.max(.1, roundNum(obj.scale.x, 3)),
			Math.max(.1, roundNum(obj.scale.y, 3)),
			Math.max(.1, roundNum(obj.scale.z, 3))
		];
		if (obj.scale.x !== clampedSize[0] || obj.scale.y !== clampedSize[1] || obj.scale.z !== clampedSize[2]) obj.scale.set(clampedSize[0], clampedSize[1], clampedSize[2]);
		selectionOutline.position.copy(obj.position);
		selectionOutline.quaternion.copy(obj.quaternion);
		selectionOutline.scale.copy(obj.scale);
		useStudio.getState().updateObject(id, {
			position: [
				roundNum(obj.position.x, 3),
				roundNum(obj.position.y, 3),
				roundNum(obj.position.z, 3)
			],
			rotation: [
				roundNum(obj.rotation.x * RAD2DEG, 1),
				roundNum(obj.rotation.y * RAD2DEG, 1),
				roundNum(obj.rotation.z * RAD2DEG, 1)
			],
			size: clampedSize
		}, { recordHistory: false });
		requestRender();
	});
	function updateLighting(clockTime) {
		const dayAngle = (clockTime - 6) / 24 * Math.PI * 2;
		const elevation = Math.sin(dayAngle);
		const azimuth = Math.cos(dayAngle);
		sunLight.position.set(azimuth * 36, Math.max(-12, elevation * 40), 22);
		const daylight = MathUtils.clamp((elevation + .2) / 1.15, 0, 1);
		const twilight = MathUtils.clamp(1 - Math.abs(elevation - .05) / .35, 0, 1);
		_skyColor.set("#0d121d").lerp(new Color("#2b3648"), daylight);
		if (twilight > .01) _skyColor.lerp(new Color("#3b2f45"), twilight * .45);
		scene.background = _skyColor.clone();
		_fogColor.copy(_skyColor);
		fog.color.copy(_fogColor);
		_sunColor.set("#8ab0ff").lerp(new Color("#fff4e0"), daylight);
		if (twilight > .01) _sunColor.lerp(new Color("#ffb078"), twilight * .55);
		sunLight.color.copy(_sunColor);
		sunLight.intensity = .35 + daylight * 1.9;
		_groundColor.set("#161b24").lerp(new Color("#3a4252"), daylight);
		hemiLight.color.set("#b8d2fb").lerp(new Color("#dceaff"), daylight);
		hemiLight.groundColor.copy(_groundColor);
		hemiLight.intensity = .35 + daylight * .68;
		rimLight.intensity = .25 + (1 - daylight) * .35 + twilight * .2;
	}
	function frameTarget(objectId) {
		if (!objectId || !records.has(objectId)) {
			camGoalTarget = DEFAULT_CAM_TARGET.clone();
			camGoalPos = DEFAULT_CAM_POS.clone();
			lastTransitionTime = performance.now();
			requestRender();
			return;
		}
		const rec = records.get(objectId);
		_box.setFromObject(rec.mesh);
		_box.getCenter(_center);
		_box.getSize(_size);
		const radius = Math.max(2, _size.length() * .5);
		const distance = MathUtils.clamp(radius * 2.8, 5, 65);
		_vecA.subVectors(camera.position, orbit.target).normalize();
		if (_vecA.lengthSq() < .01) _vecA.set(.6, .5, .6).normalize();
		camGoalTarget = _center.clone();
		camGoalPos = _vecB.copy(_center).addScaledVector(_vecA, distance).clone();
		camGoalPos.y = Math.max(1.5, camGoalPos.y);
		lastTransitionTime = performance.now();
		requestRender();
	}
	function syncFromStore() {
		const state = useStudio.getState();
		baseplate.visible = state.baseplateVisible;
		baseplate.scale.set(state.baseplateSize, 1, state.baseplateSize);
		baseplateMat.color.set(state.baseplateColor);
		const repeat = Math.max(4, Math.round(state.baseplateSize / 4));
		if (textures.baseplate.repeat.x !== repeat) {
			textures.baseplate.repeat.set(repeat, repeat);
			textures.baseplate.needsUpdate = true;
		}
		if (currentGridSize !== state.baseplateSize) {
			scene.remove(gridHelper);
			gridHelper.geometry.dispose();
			const mats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
			for (const m of mats) m.dispose();
			currentGridSize = state.baseplateSize;
			gridHelper = createGrid(currentGridSize);
			scene.add(gridHelper);
		}
		gridHelper.visible = state.showGrid && !state.previewMode;
		updateLighting(state.clockTime);
		const liveIds = /* @__PURE__ */ new Set();
		for (const obj of state.objects) {
			liveIds.add(obj.id);
			let rec = records.get(obj.id);
			if (!rec) {
				const material = new MeshStandardMaterial();
				const mesh = new Mesh(geometries[obj.shape], material);
				mesh.userData.objectId = obj.id;
				mesh.receiveShadow = true;
				scene.add(mesh);
				rec = {
					mesh,
					shape: obj.shape,
					materialKey: ""
				};
				records.set(obj.id, rec);
			} else if (rec.shape !== obj.shape) {
				rec.mesh.geometry = geometries[obj.shape];
				rec.shape = obj.shape;
			}
			const matKey = `${obj.material}|${obj.color}|${obj.transparency}`;
			if (rec.materialKey !== matKey) {
				applyObjectMaterial(rec.mesh.material, obj.material, obj.color, obj.transparency, textures);
				rec.materialKey = matKey;
			}
			rec.mesh.name = obj.name;
			rec.mesh.visible = obj.visible;
			rec.mesh.castShadow = obj.castShadow && obj.transparency < .85;
			if (!(isDraggingGizmo && transform.object === rec.mesh)) {
				rec.mesh.position.set(obj.position[0], obj.position[1], obj.position[2]);
				rec.mesh.rotation.set(obj.rotation[0] * DEG2RAD, obj.rotation[1] * DEG2RAD, obj.rotation[2] * DEG2RAD);
				rec.mesh.scale.set(obj.size[0], obj.size[1], obj.size[2]);
			}
		}
		for (const [id, rec] of records) if (!liveIds.has(id)) {
			if (transform.object === rec.mesh) transform.detach();
			scene.remove(rec.mesh);
			rec.mesh.material.dispose();
			records.delete(id);
		}
		const selectedObj = state.objects.find((o) => o.id === state.selectedId);
		const selectedRec = selectedObj ? records.get(selectedObj.id) : void 0;
		if (selectedObj && selectedRec && !state.previewMode) {
			selectionOutline.visible = selectedObj.visible;
			selectionOutline.position.copy(selectedRec.mesh.position);
			selectionOutline.quaternion.copy(selectedRec.mesh.quaternion);
			selectionOutline.scale.copy(selectedRec.mesh.scale);
			selectionBoxMat.color.setHex(selectedObj.locked ? 0xf59e0b : 6465791);
			if (state.tool !== "select" && selectedObj.visible && !selectedObj.locked) {
				const mode = state.tool === "move" ? "translate" : state.tool === "rotate" ? "rotate" : "scale";
				transform.setMode(mode);
				transform.setSpace(state.transformSpace);
				if (state.snap.enabled) {
					transform.setTranslationSnap(state.snap.moveStep);
					transform.setRotationSnap(state.snap.rotateStep * DEG2RAD);
					transform.setScaleSnap(state.snap.scaleStep);
				} else {
					transform.setTranslationSnap(null);
					transform.setRotationSnap(null);
					transform.setScaleSnap(null);
				}
				if (transform.object !== selectedRec.mesh) transform.attach(selectedRec.mesh);
			} else if (transform.object) transform.detach();
		} else {
			selectionOutline.visible = false;
			if (transform.object) transform.detach();
		}
		if (state.cameraFocusTrigger.seq !== lastSeenFocusSeq) {
			lastSeenFocusSeq = state.cameraFocusTrigger.seq;
			frameTarget(state.cameraFocusTrigger.id);
		}
		requestRender();
	}
	const activePointers = /* @__PURE__ */ new Set();
	let tapCandidate = null;
	const onPointerDown = (event) => {
		activePointers.add(event.pointerId);
		if (activePointers.size > 1) {
			if (tapCandidate) tapCandidate.multi = true;
			return;
		}
		if (isDraggingGizmo) return;
		tapCandidate = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			time: performance.now(),
			multi: false
		};
	};
	const onPointerUp = (event) => {
		activePointers.delete(event.pointerId);
		const candidate = tapCandidate;
		if (!candidate || candidate.id !== event.pointerId) return;
		tapCandidate = null;
		if (candidate.multi || isDraggingGizmo) return;
		const dx = event.clientX - candidate.x;
		const dy = event.clientY - candidate.y;
		const dt = performance.now() - candidate.time;
		if (Math.hypot(dx, dy) > 8 || dt > 380) return;
		const rect = renderer.domElement.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;
		_ndc.x = (event.clientX - rect.left) / rect.width * 2 - 1;
		_ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		raycaster.setFromCamera(_ndc, camera);
		const pickables = [];
		for (const rec of records.values()) if (rec.mesh.visible) pickables.push(rec.mesh);
		const hits = raycaster.intersectObjects(pickables, false);
		if (hits.length > 0) {
			const hitId = hits[0].object.userData.objectId;
			if (hitId) {
				useStudio.getState().select(hitId);
				return;
			}
		}
		if (baseplate.visible && raycaster.intersectObject(baseplate, false).length > 0) useStudio.getState().select("workspace");
		else useStudio.getState().select("workspace");
	};
	const onPointerCancel = (event) => {
		activePointers.delete(event.pointerId);
		if (tapCandidate?.id === event.pointerId) tapCandidate = null;
	};
	const onContextMenu = (event) => event.preventDefault();
	renderer.domElement.addEventListener("pointerdown", onPointerDown);
	renderer.domElement.addEventListener("pointerup", onPointerUp);
	renderer.domElement.addEventListener("pointercancel", onPointerCancel);
	renderer.domElement.addEventListener("contextmenu", onContextMenu);
	const resizeObserver = new ResizeObserver((entries) => {
		for (const entry of entries) {
			const w = Math.max(1, Math.floor(entry.contentRect.width));
			const h = Math.max(1, Math.floor(entry.contentRect.height));
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
			requestRender();
		}
	});
	resizeObserver.observe(container);
	if (!isSoftwareGl) renderer.compile(scene, camera);
	syncFromStore();
	const unsubscribe = useStudio.subscribe(syncFromStore);
	return {
		resetCamera: () => frameTarget(null),
		dispose: () => {
			disposed = true;
			cancelAnimationFrame(frameId);
			window.clearTimeout(frameId);
			unsubscribe();
			resizeObserver.disconnect();
			renderer.domElement.removeEventListener("pointerdown", onPointerDown);
			renderer.domElement.removeEventListener("pointerup", onPointerUp);
			renderer.domElement.removeEventListener("pointercancel", onPointerCancel);
			renderer.domElement.removeEventListener("contextmenu", onContextMenu);
			orbit.dispose();
			transform.detach();
			transform.dispose();
			for (const rec of records.values()) {
				scene.remove(rec.mesh);
				rec.mesh.material.dispose();
			}
			records.clear();
			for (const geo of Object.values(geometries)) geo.dispose();
			baseplateGeo.dispose();
			baseplateMat.dispose();
			selectionBoxGeo.dispose();
			selectionBoxMat.dispose();
			gridHelper.geometry.dispose();
			const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
			for (const m of gridMats) m.dispose();
			textures.dispose();
			envTarget.dispose();
			renderer.dispose();
			renderer.domElement.remove();
		}
	};
}
var DEFAULT_AXES = {
	x: [
		1,
		0,
		0
	],
	y: [
		0,
		1,
		0
	],
	z: [
		0,
		0,
		1
	]
};
function Viewport() {
	const mountRef = import_react.useRef(null);
	const engineRef = import_react.useRef(null);
	const [axes, setAxes] = import_react.useState(DEFAULT_AXES);
	const [webglError, setWebglError] = import_react.useState(null);
	const selectedId = useStudio((state) => state.selectedId);
	const objectCount = useStudio((state) => state.objects.length);
	const previewMode = useStudio((state) => state.previewMode);
	const setPreviewMode = useStudio((state) => state.setPreviewMode);
	const focusObject = useStudio((state) => state.focusObject);
	const tool = useStudio((state) => state.tool);
	const selectedObj = useStudio((state) => state.objects.find((o) => o.id === state.selectedId));
	import_react.useEffect(() => {
		const mount = mountRef.current;
		if (!mount) return;
		try {
			const engine = createViewportEngine({
				container: mount,
				onAxesUpdate: setAxes
			});
			engineRef.current = engine;
			setWebglError(null);
			return () => {
				engine.dispose();
				engineRef.current = null;
			};
		} catch (error) {
			setWebglError(error instanceof Error ? error.message : "Could not initialize 3D WebGL viewport.");
			return;
		}
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative h-full min-h-0 w-full touch-none overflow-hidden bg-[#1a2232] select-none",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				ref: mountRef,
				className: "absolute inset-0 touch-none"
			}),
			webglError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative z-20 flex h-full flex-col items-center justify-center bg-bg/95 px-6 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm font-medium text-fg",
					children: "3D viewport unavailable"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 max-w-sm text-xs text-muted",
					children: webglError
				})]
			}) : null,
			previewMode ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => setPreviewMode(false),
				className: "absolute top-2.5 right-2.5 z-20 flex h-10 items-center gap-2 rounded-md border border-line bg-[#181b22]/90 px-3.5 text-xs font-medium text-fg shadow-pop hover:bg-raised",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, {
					className: "size-4 text-accent-text",
					"aria-hidden": "true"
				}), "Exit preview"]
			}) : null,
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "pointer-events-none absolute bottom-2 left-2 z-10 rounded-md border border-white/10 bg-[#181b22]/85 p-1 shadow-pop",
				"aria-hidden": "true",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(AxisTriad, { axes })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "absolute right-2 bottom-2 z-10 flex items-center gap-1",
				children: [
					!previewMode && selectedObj ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pointer-events-none hidden items-center gap-1.5 rounded-md border border-white/10 bg-[#181b22]/85 px-2.5 py-1.5 text-[11px] text-muted sm:flex",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "size-2.5 shrink-0 rounded-full border border-white/25",
								style: { backgroundColor: selectedObj.color }
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "max-w-28 truncate font-medium text-fg",
								children: selectedObj.name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-faint tabular-nums",
								children: selectedObj.locked ? "Locked" : tool.toUpperCase()
							})
						]
					}) : !previewMode ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "pointer-events-none hidden rounded-md border border-white/10 bg-[#181b22]/85 px-2.5 py-1.5 text-[11px] text-muted sm:inline",
						children: [
							objectCount,
							" ",
							objectCount === 1 ? "object" : "objects"
						]
					}) : null,
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						"aria-label": "Focus selected",
						title: "Focus selected (F)",
						className: "grid size-9 place-items-center rounded-md border border-white/10 bg-[#181b22]/85 text-muted hover:bg-raised hover:text-fg",
						onClick: () => focusObject(isSceneObjectId(selectedId) ? selectedId : null),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Crosshair, {
							className: "size-4",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						"aria-label": "Reset camera",
						title: "Reset camera",
						className: "grid size-9 place-items-center rounded-md border border-white/10 bg-[#181b22]/85 text-muted hover:bg-raised hover:text-fg",
						onClick: () => engineRef.current?.resetCamera(),
						children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
							className: "size-4",
							"aria-hidden": "true"
						})
					})
				]
			})
		]
	});
}
function AxisTriad({ axes }) {
	const cx = 24;
	const cy = 24;
	const len = 17;
	const lines = [
		{
			key: "X",
			vec: axes.x,
			color: "#f87171"
		},
		{
			key: "Y",
			vec: axes.y,
			color: "#4ade80"
		},
		{
			key: "Z",
			vec: axes.z,
			color: "#60a5fa"
		}
	].sort((a, b) => a.vec[2] - b.vec[2]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 48 48",
		className: "size-10",
		children: [lines.map(({ key, vec, color }) => {
			const ex = cx + vec[0] * len;
			const ey = cy - vec[1] * len;
			const tx = cx + vec[0] * 23;
			const ty = cy - vec[1] * 23;
			return /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("line", {
				x1: cx,
				y1: cy,
				x2: ex,
				y2: ey,
				stroke: color,
				strokeWidth: "2",
				strokeLinecap: "round"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: tx,
				y: ty + 3,
				textAnchor: "middle",
				fill: color,
				fontSize: "8",
				fontWeight: "600",
				fontFamily: "IBM Plex Mono, monospace",
				children: key
			})] }, key);
		}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
			cx,
			cy,
			r: "2",
			fill: "#e8ecf4"
		})]
	});
}
var READY = "Forge 3D Studio ready. Drag to orbit, pinch to zoom, tap objects to select.";
function isTextInput(target) {
	if (!(target instanceof HTMLElement)) return false;
	const tag = target.tagName;
	return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}
function StudioShell() {
	const [dialog, setDialog] = import_react.useState(null);
	const previewMode = useStudio((state) => state.previewMode);
	import_react.useEffect(() => {
		const stop = bindStudioPersistence();
		const { logs, log } = useStudio.getState();
		if (!logs.some((line) => line.message === READY)) log(READY, "stage");
		return stop;
	}, []);
	import_react.useEffect(() => {
		const onKeyDown = (event) => {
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
				case "escape": if (store.previewMode) store.setPreviewMode(false);
				else store.select("workspace");
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "safe-area flex h-dvh w-screen flex-col overflow-hidden bg-bg text-fg",
		children: [
			!previewMode ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Toolbar, { onOpen: setDialog }), /* @__PURE__ */ import_jsx_runtime.jsx(ToolStrip, {})] }) : null,
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex min-h-0 flex-1 overflow-hidden",
				children: [
					!previewMode ? /* @__PURE__ */ import_jsx_runtime.jsx(SideDock, {
						side: "explorer",
						label: "Explorer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Explorer, {})
					}) : null,
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex min-w-0 flex-1 flex-col overflow-hidden",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "min-h-0 flex-1 overflow-hidden",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Viewport, {})
						}), !previewMode ? /* @__PURE__ */ import_jsx_runtime.jsx(BottomPanel, {}) : null]
					}),
					!previewMode ? /* @__PURE__ */ import_jsx_runtime.jsx(SideDock, {
						side: "properties",
						label: "Properties",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Properties, {})
					}) : null
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(StudioDialog, {
				kind: dialog,
				onKind: setDialog,
				onClose: () => setDialog(null)
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ import_jsx_runtime.jsx(StudioShell, {});
}
export { Home as component };
