import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  applyObjectMaterial,
  createShapeGeometries,
  createTextureBundle,
  type TextureBundle,
} from "@/lib/studio/procedural-textures";
import {
  roundNum,
  type ShapeKind,
  type Vec3,
} from "@/lib/studio/scene-types";
import { useStudio } from "@/lib/studio/store";

export type AxisProjection = {
  x: [number, number, number];
  y: [number, number, number];
  z: [number, number, number];
};

type EngineOptions = {
  container: HTMLElement;
  onAxesUpdate?: (axes: AxisProjection) => void;
};

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const DEFAULT_CAM_POS = new THREE.Vector3(16, 13, 20);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 1.5, -2);

// Reusable scratch math objects (zero allocations in render/update loops).
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _quatInv = new THREE.Quaternion();
const _axisX = new THREE.Vector3();
const _axisY = new THREE.Vector3();
const _axisZ = new THREE.Vector3();
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _ndc = new THREE.Vector2();
const _skyColor = new THREE.Color();
const _groundColor = new THREE.Color();
const _sunColor = new THREE.Color();
const _fogColor = new THREE.Color();

function detectSoftwareGl(): boolean {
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

type MeshRecord = {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  shape: ShapeKind;
  materialKey: string;
};

export function createViewportEngine({ container, onAxesUpdate }: EngineOptions) {
  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: "high-performance",
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.style.userSelect = "none";
  renderer.domElement.setAttribute("aria-label", "3D workspace viewport");

  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#1a2232");
  const fog = new THREE.Fog("#1a2232", 90, 260);
  scene.fog = fog;

  // Procedural studio environment reflections for Metal/Glass/SmoothPlastic.
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);
  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 600);
  camera.position.copy(DEFAULT_CAM_POS);
  renderer.setSize(width, height, false);

  // Warm/cool studio lighting rig (<= 1 shadow caster for crisp mobile FPS).
  const hemiLight = new THREE.HemisphereLight("#c9dcf8", "#353c49", 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight("#fff2de", 2.05);
  sunLight.position.set(24, 34, 20);
  sunLight.castShadow = !isSoftwareGl;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 140;
  const shadowBounds = 38;
  sunLight.shadow.camera.left = -shadowBounds;
  sunLight.shadow.camera.right = shadowBounds;
  sunLight.shadow.camera.top = shadowBounds;
  sunLight.shadow.camera.bottom = -shadowBounds;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.025;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight("#8cb7ff", 0.55);
  rimLight.position.set(-22, 14, -26);
  scene.add(rimLight);

  // Procedural textures & unit shape geometries.
  const textures: TextureBundle = createTextureBundle(renderer);
  const geometries = createShapeGeometries();

  // Baseplate: thick slab whose TOP surface sits strictly at y = 0 so objects at y = size.y / 2 rest flush.
  const baseplateThickness = 1;
  const baseplateGeo = new THREE.BoxGeometry(1, baseplateThickness, 1);
  const baseplateMat = new THREE.MeshStandardMaterial({
    color: "#3f4654",
    map: textures.baseplate,
    roughness: 0.78,
    metalness: 0.05,
  });
  const baseplate = new THREE.Mesh(baseplateGeo, baseplateMat);
  baseplate.name = "Baseplate";
  baseplate.receiveShadow = true;
  baseplate.position.set(0, -baseplateThickness / 2, 0);
  scene.add(baseplate);

  // Grid overlay slightly lifted with polygonOffset so zero Z-fighting.
  let currentGridSize = 128;
  let gridHelper = createGrid(currentGridSize);
  scene.add(gridHelper);

  function createGrid(size: number): THREE.GridHelper {
    const divisions = Math.max(8, Math.min(128, Math.round(size / 2)));
    const grid = new THREE.GridHelper(size, divisions, 0x5c8ef0, 0x3b4558);
    grid.position.y = 0.015;
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
    for (const m of mats) {
      m.transparent = true;
      m.opacity = 0.42;
      m.depthWrite = false;
      m.polygonOffset = true;
      m.polygonOffsetFactor = -1;
      m.polygonOffsetUnits = -1;
    }
    return grid;
  }

  // OrbitControls — touch-first configuration.
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.target.copy(DEFAULT_CAM_TARGET);
  orbit.enableDamping = !isSoftwareGl;
  orbit.dampingFactor = 0.08;
  orbit.screenSpacePanning = true;
  orbit.minDistance = 2;
  orbit.maxDistance = 180;
  orbit.maxPolarAngle = Math.PI * 0.85;
  orbit.rotateSpeed = 0.85;
  orbit.panSpeed = 0.9;
  orbit.zoomSpeed = 1.0;
  orbit.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_PAN,
  };
  orbit.update();

  // TransformControls — real Move, Rotate, Scale gizmo with snap & space support.
  const transform = new TransformControls(camera, renderer.domElement);
  const isTouchLike =
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 920);
  transform.setSize(isTouchLike ? 1.15 : 0.92);
  const transformHelper = transform.getHelper();
  scene.add(transformHelper);

  // Selection outline box using crisp EdgesGeometry.
  const selectionBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.015, 1.015, 1.015));
  const selectionBoxMat = new THREE.LineBasicMaterial({
    color: 0x62a8ff,
    depthTest: true,
    transparent: true,
    opacity: 0.95,
  });
  const selectionOutline = new THREE.LineSegments(selectionBoxGeo, selectionBoxMat);
  selectionOutline.visible = false;
  selectionOutline.renderOrder = 2;
  scene.add(selectionOutline);

  // Scene objects map
  const records = new Map<string, MeshRecord>();
  const raycaster = new THREE.Raycaster();
  let isDraggingGizmo = false;
  let lastGizmoDragEndTime = 0;
  let lastSeenFocusSeq = useStudio.getState().cameraFocusTrigger.seq;
  let disposed = false;

  // Smooth camera transition target
  let camGoalPos: THREE.Vector3 | null = null;
  let camGoalTarget: THREE.Vector3 | null = null;
  let lastTransitionTime = 0;

  // Coalesced on-demand renderer + software WebGL afterDraw pacing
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
      x: [_axisX.x, _axisX.y, _axisX.z],
      y: [_axisY.x, _axisY.y, _axisY.z],
      z: [_axisZ.x, _axisZ.y, _axisZ.z],
    });
  }

  function afterDraw(cb: () => void) {
    if (disposed) return;
    const gl = renderer.getContext() as WebGL2RenderingContext;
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
      const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (status === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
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

      // Smooth damped camera focus transition
      if (camGoalPos && camGoalTarget) {
        const dt = Math.min(0.05, Math.max(0.004, (now - lastTransitionTime) / 1000 || 0.016));
        lastTransitionTime = now;
        if (isSoftwareGl) {
          camera.position.copy(camGoalPos);
          orbit.target.copy(camGoalTarget);
          camGoalPos = null;
          camGoalTarget = null;
        } else {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, camGoalPos.x, 9, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, camGoalPos.y, 9, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, camGoalPos.z, 9, dt);
          orbit.target.x = THREE.MathUtils.damp(orbit.target.x, camGoalTarget.x, 9, dt);
          orbit.target.y = THREE.MathUtils.damp(orbit.target.y, camGoalTarget.y, 9, dt);
          orbit.target.z = THREE.MathUtils.damp(orbit.target.z, camGoalTarget.z, 9, dt);
          if (
            camera.position.distanceTo(camGoalPos) < 0.04 &&
            orbit.target.distanceTo(camGoalTarget) < 0.04
          ) {
            camera.position.copy(camGoalPos);
            orbit.target.copy(camGoalTarget);
            camGoalPos = null;
            camGoalTarget = null;
          } else {
            keepGoing = true;
          }
        }
      }

      const dampingChanged = orbit.update();
      if (dampingChanged) keepGoing = true;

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

  // Cancel any scripted camera flight as soon as user starts touching/dragging.
  orbit.addEventListener("start", () => {
    camGoalPos = null;
    camGoalTarget = null;
  });
  orbit.addEventListener("change", requestRender);

  // Sync gizmo interaction with orbit + store (single undo entry per drag!).
  let dragStartSnapshotPushed = false;
  transform.addEventListener("dragging-changed", (event) => {
    isDraggingGizmo = Boolean(event.value);
    orbit.enabled = !isDraggingGizmo;
    if (isDraggingGizmo) {
      dragStartSnapshotPushed = false;
      camGoalPos = null;
      camGoalTarget = null;
    } else {
      lastGizmoDragEndTime = performance.now();
      if (dragStartSnapshotPushed) {
        dragStartSnapshotPushed = false;
        const obj = transform.object;
        if (obj) {
          const id = obj.userData.objectId as string | undefined;
          const name = useStudio.getState().objects.find((o) => o.id === id)?.name;
          if (name) {
            useStudio.getState().log(`Transformed "${name}".`, "info");
          }
        }
      }
    }
    requestRender();
  });

  transform.addEventListener("objectChange", () => {
    if (!isDraggingGizmo) return;
    const obj = transform.object;
    if (!obj) return;
    const id = obj.userData.objectId as string | undefined;
    if (!id) return;

    if (!dragStartSnapshotPushed) {
      useStudio.getState().pushHistory();
      dragStartSnapshotPushed = true;
    }

    const clampedSize: Vec3 = [
      Math.max(0.1, roundNum(obj.scale.x, 3)),
      Math.max(0.1, roundNum(obj.scale.y, 3)),
      Math.max(0.1, roundNum(obj.scale.z, 3)),
    ];
    // Prevent negative or zero scales during Scale tool drag.
    if (
      obj.scale.x !== clampedSize[0] ||
      obj.scale.y !== clampedSize[1] ||
      obj.scale.z !== clampedSize[2]
    ) {
      obj.scale.set(clampedSize[0], clampedSize[1], clampedSize[2]);
    }

    selectionOutline.position.copy(obj.position);
    selectionOutline.quaternion.copy(obj.quaternion);
    selectionOutline.scale.copy(obj.scale);

    useStudio.getState().updateObject(
      id,
      {
        position: [roundNum(obj.position.x, 3), roundNum(obj.position.y, 3), roundNum(obj.position.z, 3)],
        rotation: [
          roundNum(obj.rotation.x * RAD2DEG, 1),
          roundNum(obj.rotation.y * RAD2DEG, 1),
          roundNum(obj.rotation.z * RAD2DEG, 1),
        ],
        size: clampedSize,
      },
      { recordHistory: false },
    );
    requestRender();
  });

  function updateLighting(clockTime: number) {
    // Map 0..24h to sun elevation (-1..1). Noon = 12..13, midnight = 0.
    const dayAngle = ((clockTime - 6) / 24) * Math.PI * 2;
    const elevation = Math.sin(dayAngle);
    const azimuth = Math.cos(dayAngle);

    sunLight.position.set(azimuth * 36, Math.max(-12, elevation * 40), 22);

    const daylight = THREE.MathUtils.clamp((elevation + 0.2) / 1.15, 0, 1);
    const twilight = THREE.MathUtils.clamp(1 - Math.abs(elevation - 0.05) / 0.35, 0, 1);

    // Night deep slate -> twilight dusk -> clean bright studio sky
    _skyColor.set("#0d121d").lerp(new THREE.Color("#2b3648"), daylight);
    if (twilight > 0.01) {
      _skyColor.lerp(new THREE.Color("#3b2f45"), twilight * 0.45);
    }
    scene.background = _skyColor.clone();
    _fogColor.copy(_skyColor);
    fog.color.copy(_fogColor);

    _sunColor.set("#8ab0ff").lerp(new THREE.Color("#fff4e0"), daylight);
    if (twilight > 0.01) {
      _sunColor.lerp(new THREE.Color("#ffb078"), twilight * 0.55);
    }
    sunLight.color.copy(_sunColor);
    sunLight.intensity = 0.35 + daylight * 1.9;

    _groundColor.set("#161b24").lerp(new THREE.Color("#3a4252"), daylight);
    hemiLight.color.set("#b8d2fb").lerp(new THREE.Color("#dceaff"), daylight);
    hemiLight.groundColor.copy(_groundColor);
    hemiLight.intensity = 0.35 + daylight * 0.68;

    rimLight.intensity = 0.25 + (1 - daylight) * 0.35 + twilight * 0.2;
  }

  function frameTarget(objectId: string | null) {
    if (!objectId || !records.has(objectId)) {
      camGoalTarget = DEFAULT_CAM_TARGET.clone();
      camGoalPos = DEFAULT_CAM_POS.clone();
      lastTransitionTime = performance.now();
      requestRender();
      return;
    }
    const rec = records.get(objectId)!;
    _box.setFromObject(rec.mesh);
    _box.getCenter(_center);
    _box.getSize(_size);
    const radius = Math.max(2, _size.length() * 0.5);
    const distance = THREE.MathUtils.clamp(radius * 2.8, 5, 65);
    _vecA.subVectors(camera.position, orbit.target).normalize();
    if (_vecA.lengthSq() < 0.01) _vecA.set(0.6, 0.5, 0.6).normalize();
    camGoalTarget = _center.clone();
    camGoalPos = _vecB.copy(_center).addScaledVector(_vecA, distance).clone();
    camGoalPos.y = Math.max(1.5, camGoalPos.y);
    lastTransitionTime = performance.now();
    requestRender();
  }

  function syncFromStore() {
    const state = useStudio.getState();

    // Baseplate sync
    baseplate.visible = state.baseplateVisible;
    baseplate.scale.set(state.baseplateSize, 1, state.baseplateSize);
    baseplateMat.color.set(state.baseplateColor);
    const repeat = Math.max(4, Math.round(state.baseplateSize / 4));
    if (textures.baseplate.repeat.x !== repeat) {
      textures.baseplate.repeat.set(repeat, repeat);
      textures.baseplate.needsUpdate = true;
    }

    // Grid sync
    if (currentGridSize !== state.baseplateSize) {
      scene.remove(gridHelper);
      gridHelper.geometry.dispose();
      const mats = Array.isArray(gridHelper.material)
        ? gridHelper.material
        : [gridHelper.material];
      for (const m of mats) m.dispose();
      currentGridSize = state.baseplateSize;
      gridHelper = createGrid(currentGridSize);
      scene.add(gridHelper);
    }
    gridHelper.visible = state.showGrid && !state.previewMode;

    // Lighting sync
    updateLighting(state.clockTime);

    // Scene objects sync
    const liveIds = new Set<string>();
    for (const obj of state.objects) {
      liveIds.add(obj.id);
      let rec = records.get(obj.id);

      if (!rec) {
        const material = new THREE.MeshStandardMaterial();
        const mesh = new THREE.Mesh(geometries[obj.shape], material);
        mesh.userData.objectId = obj.id;
        mesh.receiveShadow = true;
        scene.add(mesh);
        rec = { mesh, shape: obj.shape, materialKey: "" };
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
      rec.mesh.castShadow = obj.castShadow && obj.transparency < 0.85;

      // Avoid clobbering active gizmo matrix while dragging the selected object.
      const activelyDragged = isDraggingGizmo && transform.object === rec.mesh;
      if (!activelyDragged) {
        rec.mesh.position.set(obj.position[0], obj.position[1], obj.position[2]);
        rec.mesh.rotation.set(
          obj.rotation[0] * DEG2RAD,
          obj.rotation[1] * DEG2RAD,
          obj.rotation[2] * DEG2RAD,
        );
        rec.mesh.scale.set(obj.size[0], obj.size[1], obj.size[2]);
      }
    }

    // Remove deleted objects & dispose per-object material.
    for (const [id, rec] of records) {
      if (!liveIds.has(id)) {
        if (transform.object === rec.mesh) transform.detach();
        scene.remove(rec.mesh);
        rec.mesh.material.dispose();
        records.delete(id);
      }
    }

    // Selection outline & TransformControls attachment
    const selectedObj = state.objects.find((o) => o.id === state.selectedId);
    const selectedRec = selectedObj ? records.get(selectedObj.id) : undefined;

    if (selectedObj && selectedRec && !state.previewMode) {
      selectionOutline.visible = selectedObj.visible;
      selectionOutline.position.copy(selectedRec.mesh.position);
      selectionOutline.quaternion.copy(selectedRec.mesh.quaternion);
      selectionOutline.scale.copy(selectedRec.mesh.scale);
      selectionBoxMat.color.setHex(selectedObj.locked ? 0xf59e0b : 0x62a8ff);

      const showGizmo =
        state.tool !== "select" && selectedObj.visible && !selectedObj.locked;
      if (showGizmo) {
        const mode =
          state.tool === "move"
            ? "translate"
            : state.tool === "rotate"
              ? "rotate"
              : "scale";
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
        if (transform.object !== selectedRec.mesh) {
          transform.attach(selectedRec.mesh);
        }
      } else {
        if (transform.object) transform.detach();
      }
    } else {
      selectionOutline.visible = false;
      if (transform.object) transform.detach();
    }

    // Camera focus requests
    if (state.cameraFocusTrigger.seq !== lastSeenFocusSeq) {
      lastSeenFocusSeq = state.cameraFocusTrigger.seq;
      frameTarget(state.cameraFocusTrigger.id);
    }

    requestRender();
  }

  // Tap-to-select raycasting (distinguishes single quick tap from orbit/pinch gesture).
  const activePointers = new Set<number>();
  let tapCandidate: {
    id: number;
    x: number;
    y: number;
    time: number;
    multi: boolean;
  } | null = null;

  const onPointerDown = (event: PointerEvent) => {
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
      multi: false,
    };
  };

  const onPointerUp = (event: PointerEvent) => {
    activePointers.delete(event.pointerId);
    const candidate = tapCandidate;
    if (!candidate || candidate.id !== event.pointerId) return;
    tapCandidate = null;
    if (candidate.multi || isDraggingGizmo || performance.now() - lastGizmoDragEndTime < 120) {
      return;
    }

    const dx = event.clientX - candidate.x;
    const dy = event.clientY - candidate.y;
    const dt = performance.now() - candidate.time;
    if (Math.hypot(dx, dy) > 8 || dt > 380) return;

    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    _ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    _ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(_ndc, camera);
    const pickables: THREE.Object3D[] = [];
    for (const rec of records.values()) {
      if (rec.mesh.visible) pickables.push(rec.mesh);
    }
    const hits = raycaster.intersectObjects(pickables, false);
    if (hits.length > 0) {
      const hitId = hits[0].object.userData.objectId as string | undefined;
      if (hitId) {
        useStudio.getState().select(hitId);
        return;
      }
    }
    // Check baseplate click to select Workspace cleanly.
    if (baseplate.visible && raycaster.intersectObject(baseplate, false).length > 0) {
      useStudio.getState().select("workspace");
    } else {
      useStudio.getState().select("workspace");
    }
  };

  const onPointerCancel = (event: PointerEvent) => {
    activePointers.delete(event.pointerId);
    if (tapCandidate?.id === event.pointerId) tapCandidate = null;
  };

  // Prevent accidental context menu on long touch press over canvas.
  const onContextMenu = (event: Event) => event.preventDefault();

  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerCancel);
  renderer.domElement.addEventListener("contextmenu", onContextMenu);

  // ResizeObserver keeps the 3D canvas razor sharp whenever Explorer/Properties/BottomPanel resize.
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

  // Pre-warm shaders once on hardware GPU.
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Initial sync & subscribe to Zustand store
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
      const gridMats = Array.isArray(gridHelper.material)
        ? gridHelper.material
        : [gridHelper.material];
      for (const m of gridMats) m.dispose();
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
