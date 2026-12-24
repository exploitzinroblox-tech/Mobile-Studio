import * as THREE from "three";
import type { MaterialKind, ShapeKind } from "@/lib/studio/scene-types";

export type TextureBundle = {
  baseplate: THREE.CanvasTexture;
  plasticStud: THREE.CanvasTexture;
  wood: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  concrete: THREE.CanvasTexture;
  marble: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  dispose: () => void;
};

function makeCanvas(size = 256): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  colorSpace: THREE.ColorSpace,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = colorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

/** Deterministic pseudo-random so textures look consistent across reloads. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createBaseplateTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size);

  // Neutral high-value tile so material.color tints cleanly without darkening too much.
  ctx.fillStyle = "#e6e9ef";
  ctx.fillRect(0, 0, size, size);

  // 4x4 studs per tile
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

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const cx = (x + 0.5) * cell;
      const cy = (y + 0.5) * cell;
      const r = cell * 0.28;
      // Subtle recessed ring
      ctx.beginPath();
      ctx.arc(cx, cy, r + 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
      ctx.fill();
      // Raised stud cap
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "#f4f6fa";
      ctx.fill();
      // Inner top highlight
      ctx.beginPath();
      ctx.arc(cx - 2, cy - 2, r * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fill();
    }
  }

  return finalizeTexture(canvas, anisotropy, THREE.SRGBColorSpace, 32, 32);
}

function createPlasticStudBump(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size);
  ctx.fillStyle = "#787878";
  ctx.fillRect(0, 0, size, size);

  const cells = 2;
  const cell = size / cells;
  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const cx = (x + 0.5) * cell;
      const cy = (y + 0.5) * cell;
      const grad = ctx.createRadialGradient(cx, cy, cell * 0.16, cx, cy, cell * 0.34);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.6, "#dadada");
      grad.addColorStop(0.85, "#555555");
      grad.addColorStop(1, "#787878");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, cell * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return finalizeTexture(canvas, anisotropy, THREE.NoColorSpace, 2, 2);
}

function createWoodTextures(anisotropy: number): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const [cAlbedo, ctxA] = makeCanvas(size);
  const [cBump, ctxB] = makeCanvas(size);
  const rand = mulberry32(42);

  ctxA.fillStyle = "#e0d0be";
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = "#808080";
  ctxB.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 1) {
    const wave = Math.sin(y * 0.11) * 0.5 + Math.sin(y * 0.31 + rand() * 0.25) * 0.5;
    const tone = Math.round(205 + wave * 28 - rand() * 14);
    ctxA.fillStyle = `rgb(${tone}, ${Math.round(tone * 0.91)}, ${Math.round(tone * 0.8)})`;
    ctxA.fillRect(0, y, size, 1);

    const b = Math.round(128 + wave * 45 - rand() * 18);
    ctxB.fillStyle = `rgb(${b}, ${b}, ${b})`;
    ctxB.fillRect(0, y, size, 1);
  }

  // Plank seams
  ctxA.fillStyle = "rgba(60, 35, 18, 0.22)";
  ctxB.fillStyle = "#404040";
  for (let i = 0; i < 4; i += 1) {
    const y = i * (size / 4);
    ctxA.fillRect(0, y, size, 2);
    ctxB.fillRect(0, y, size, 2);
  }

  return {
    albedo: finalizeTexture(cAlbedo, anisotropy, THREE.SRGBColorSpace, 1, 1),
    bump: finalizeTexture(cBump, anisotropy, THREE.NoColorSpace, 1, 1),
  };
}

function createConcreteTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size);
  const rand = mulberry32(1337);
  ctx.fillStyle = "#d9dce2";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.8 + rand() * 2.2;
    const v = Math.round(180 + rand() * 65);
    ctx.fillStyle = `rgba(${v}, ${v}, ${v}, ${0.18 + rand() * 0.2})`;
    ctx.fillRect(x, y, r, r);
  }

  return finalizeTexture(canvas, anisotropy, THREE.SRGBColorSpace, 2, 2);
}

function createMarbleTexture(anisotropy: number): THREE.CanvasTexture {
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
      y += (rand() - 0.5) * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  return finalizeTexture(canvas, anisotropy, THREE.SRGBColorSpace, 1, 1);
}

function createGrassTexture(anisotropy: number): THREE.CanvasTexture {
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
    ctx.strokeStyle = `rgba(${Math.round(shade * 0.78)}, ${shade}, ${Math.round(shade * 0.72)}, 0.48)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 3, y - len);
    ctx.stroke();
  }

  return finalizeTexture(canvas, anisotropy, THREE.SRGBColorSpace, 2, 2);
}

export function createTextureBundle(renderer: THREE.WebGLRenderer): TextureBundle {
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
    },
  };
}

/**
 * Unit-dimension geometries centered at local origin (0, 0, 0) inside [-0.5, 0.5]^3
 * so `mesh.scale.set(size[0], size[1], size[2])` maps 1:1 to exact stud dimensions.
 */
export function createUnitGeometry(shape: ShapeKind): THREE.BufferGeometry {
  switch (shape) {
    case "Sphere":
      return new THREE.SphereGeometry(0.5, 28, 20);
    case "Cylinder":
      return new THREE.CylinderGeometry(0.5, 0.5, 1, 28);
    case "Cone":
      return new THREE.ConeGeometry(0.5, 1, 28);
    case "Torus": {
      const geo = new THREE.TorusGeometry(0.36, 0.14, 16, 32);
      geo.computeBoundingBox();
      return geo;
    }
    case "Wedge": {
      // Right-triangular prism ramp facing +Z low -> -Z high, matching Roblox WedgePart orientation.
      const shape2d = new THREE.Shape();
      shape2d.moveTo(-0.5, -0.5);
      shape2d.lineTo(0.5, -0.5);
      shape2d.lineTo(-0.5, 0.5);
      shape2d.closePath();
      const geo = new THREE.ExtrudeGeometry(shape2d, {
        depth: 1,
        bevelEnabled: false,
      });
      // Center along Z and rotate so slope goes down toward +Z and high back is at -Z.
      geo.translate(0, 0, -0.5);
      geo.rotateY(Math.PI / 2);
      geo.computeVertexNormals();
      return geo;
    }
    case "Part":
    default:
      return new THREE.BoxGeometry(1, 1, 1);
  }
}

export function createShapeGeometries(): Record<ShapeKind, THREE.BufferGeometry> {
  return {
    Part: createUnitGeometry("Part"),
    Sphere: createUnitGeometry("Sphere"),
    Cylinder: createUnitGeometry("Cylinder"),
    Wedge: createUnitGeometry("Wedge"),
    Cone: createUnitGeometry("Cone"),
    Torus: createUnitGeometry("Torus"),
  };
}

export function applyObjectMaterial(
  mat: THREE.MeshStandardMaterial,
  kind: MaterialKind,
  colorHex: string,
  transparency: number,
  textures: TextureBundle,
): void {
  const color = new THREE.Color(colorHex);
  const opacity = Math.max(0, Math.min(1, 1 - transparency));

  // Reset shared PBR properties before applying preset
  mat.color.copy(color);
  mat.map = null;
  mat.bumpMap = null;
  mat.bumpScale = 0;
  mat.emissive.setHex(0x000000);
  mat.emissiveIntensity = 0;
  mat.metalness = 0.05;
  mat.roughness = 0.55;
  mat.transparent = opacity < 0.995;
  mat.opacity = opacity;
  mat.depthWrite = opacity >= 0.9;

  switch (kind) {
    case "Plastic":
      mat.roughness = 0.52;
      mat.metalness = 0.04;
      mat.bumpMap = textures.plasticStud;
      mat.bumpScale = 0.035;
      break;
    case "SmoothPlastic":
      mat.roughness = 0.28;
      mat.metalness = 0.06;
      break;
    case "Metal":
      mat.roughness = 0.26;
      mat.metalness = 0.88;
      break;
    case "Neon":
      mat.emissive.copy(color);
      mat.emissiveIntensity = 1.45;
      mat.roughness = 0.2;
      mat.metalness = 0;
      break;
    case "Wood":
      mat.map = textures.wood;
      mat.bumpMap = textures.woodBump;
      mat.bumpScale = 0.03;
      mat.roughness = 0.78;
      mat.metalness = 0.02;
      break;
    case "Glass":
      mat.roughness = 0.08;
      mat.metalness = 0.12;
      mat.transparent = true;
      mat.opacity = Math.min(opacity, Math.max(0.18, opacity * 0.45));
      mat.depthWrite = false;
      break;
    case "Concrete":
      mat.map = textures.concrete;
      mat.bumpMap = textures.concrete;
      mat.bumpScale = 0.04;
      mat.roughness = 0.92;
      mat.metalness = 0;
      break;
    case "Marble":
      mat.map = textures.marble;
      mat.roughness = 0.22;
      mat.metalness = 0.08;
      break;
    case "Grass":
      mat.map = textures.grass;
      mat.bumpMap = textures.grass;
      mat.bumpScale = 0.03;
      mat.roughness = 0.95;
      mat.metalness = 0;
      break;
  }

  mat.needsUpdate = true;
}
