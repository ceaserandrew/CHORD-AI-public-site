import * as THREE from 'three';
import { INTRO_ACTS_CONFIG } from '../actsConfig';
import { getActWorldZ } from './cameraFlight';
import {
  createBroadLeafTexture,
  createCeramicBumpTexture,
  createFernPinnaTexture,
  createLeafTexture,
  createLotusPadTexture,
  createNautilusShellTexture,
  createPetalTexture,
  createSloganTexture,
  type SloganTextureHandle,
} from './proceduralTextures';

export interface AnimatedHandle {
  update: (time: number, voiceEnergy: number, progress: number) => void;
}

export interface BuiltZone {
  actIndex: number;
  worldZ: number;
  group: THREE.Group;
  sloganMesh: THREE.Mesh | null;
  sloganMaterial: THREE.MeshBasicMaterial | null;
}

export interface IntroWorldBundle {
  zones: BuiltZone[];
  animated: AnimatedHandle[];
  sloganHandles: SloganTextureHandle[];
  pollenPoints: THREE.Points;
  dispose: () => void;
}

const MOSAIC_PALETTE = [
  0xd43620, // deep vermilion coral
  0xe8900c, // rich saffron gold
  0x1644a6, // royal cobalt blue
  0x0c9aad, // deep glazed turquoise
  0x168246, // rich emerald green
  0x793c74, // deep glazed plum
  0xf0e4cd, // warm glazed ivory
  0xc74724, // rich terracotta
];

function createBeveledSquareTileGeometry(size = 0.72, depth = 0.16): THREE.ExtrudeGeometry {
  const half = size / 2;
  const r = size * 0.1;
  const shape = new THREE.Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createBeveledHexColumnGeometry(radius = 0.78, height = 7.5): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.075,
    bevelSegments: 3,
  });
  // Orient extruded prism vertically along +Y with top cap cleanly at y = 0 (so positioning topY is trivial)
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Curved 3D petal BufferGeometry (cupped gently in Z so sunlight models every petal in true 3D).
 */
function createCurvedPetalGeometry(width = 1.05, length = 1.35): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 4, 6);
  // Shift pivot to base of petal
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.max(0, Math.min(1, y / length));
    // Gentle 3D cup curvature + slight outward flare
    const cupZ = Math.sin(t * Math.PI) * 0.24 - (x * x) * 0.18;
    pos.setZ(i, cupZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved 3D arched leaf blade geometry (pivoted at base for realistic swaying).
 */
function createArchedLeafGeometry(width = 0.78, length = 3.8, arch = 0.75): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 3, 10);
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.max(0, Math.min(1, y / length));
    const zCurve = Math.pow(t, 1.8) * arch - Math.abs(x) * 0.15;
    pos.setZ(i, zCurve);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a hanging fluted 3D bellflower cup via LatheGeometry.
 */
function createBellflowerCupGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.02, 0.48),
    new THREE.Vector2(0.18, 0.36),
    new THREE.Vector2(0.32, 0.14),
    new THREE.Vector2(0.46, -0.14),
    new THREE.Vector2(0.56, -0.34),
  ];
  return new THREE.LatheGeometry(pts, 14);
}

/**
 * Broad cupped 3D botanical leaf geometry for canopy foliage & macro venation scenes.
 */
function createBroadCuppedLeafGeometry(width = 2.65, length = 3.2): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 8, 10);
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.max(0, Math.min(1, y / length));
    const nx = x / (width * 0.5);
    const zCurve =
      Math.sin(t * Math.PI) * 0.34 - nx * nx * 0.22 + Math.pow(t, 2.2) * 0.32;
    pos.setZ(i, zCurve);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an organically tapering 3D tree branch along a CatmullRomCurve3 (zero blunt stumps).
 */
function createTaperedBranchGeometry(
  points: THREE.Vector3[],
  startRadius: number,
  endRadius: number,
  tubularSegments = 22,
  radialSegments = 8
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    const p = curve.getPointAt(u);
    const radius = startRadius * Math.pow(1 - u, 0.85) + endRadius * u;
    const N = frames.normals[i];
    const B = frames.binormals[i];

    for (let j = 0; j <= radialSegments; j++) {
      const v = j / radialSegments;
      const phi = v * Math.PI * 2;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const vx = p.x + radius * (cosP * N.x + sinP * B.x);
      const vy = p.y + radius * (cosP * N.y + sinP * B.y);
      const vz = p.z + radius * (cosP * N.z + sinP * B.z);
      positions.push(vx, vy, vz);
      uvs.push(u, v);
    }
  }

  const row = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + j + 1;
      const d = i * row + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted circular 3D water surface with smooth concentric sinusoidal ripples.
 */
function createRippledPoolGeometry(radius = 8.4, rings = 34, radialSegs = 48): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let rIdx = 0; rIdx <= rings; rIdx++) {
    const frac = rIdx / rings;
    const rad = frac * radius;
    const wave =
      Math.cos(rad * 2.55) * 0.16 * (1 - frac * 0.45) +
      Math.cos(rad * 5.1) * 0.045 * (1 - frac * 0.6);

    for (let s = 0; s <= radialSegs; s++) {
      const a = (s / radialSegs) * Math.PI * 2;
      const x = Math.cos(a) * rad;
      const z = Math.sin(a) * rad;
      positions.push(x, wave, z);
      uvs.push(0.5 + (x / (radius * 2)), 0.5 + (z / (radius * 2)));
    }
  }

  const row = radialSegs + 1;
  for (let rIdx = 0; rIdx < rings; rIdx++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = rIdx * row + s;
      const b = (rIdx + 1) * row + s;
      const c = (rIdx + 1) * row + s + 1;
      const d = rIdx * row + s + 1;
      indices.push(a, d, b, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a sculpted 3D logarithmic nautilus spiral shell with balanced sculptural proportions.
 */
function createNautilusGeometry(): THREE.BufferGeometry {
  const turns = 2.45;
  const segments = 96;
  const radialSegs = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = t * Math.PI * 2 * turns;
    const r = 0.085 * Math.exp(0.24 * theta);
    const tubeR = r * 0.34;
    const cx = Math.cos(theta) * r;
    const cy = Math.sin(theta) * r;
    const cz = (t - 0.5) * 0.28;

    const nx = Math.cos(theta);
    const ny = Math.sin(theta);

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const phi = v * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const px = cx + nx * cosP * tubeR;
      const py = cy + ny * cosP * tubeR;
      const pz = cz + sinP * tubeR * 0.82;
      positions.push(px, py, pz);
      uvs.push(t * 3.5, v);
    }
  }

  const row = radialSegs + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + j + 1;
      const d = i * row + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper: Builds a composite 3D flower (curved TubeGeometry stem + 5 cupped 3D petals + domed golden stamen).
 */
function createCompositeFlower(params: {
  height: number;
  leanX: number;
  leanZ: number;
  petalGeo: THREE.BufferGeometry;
  petalMat: THREE.Material;
  stemMat: THREE.Material;
  stamenGeo: THREE.BufferGeometry;
  stamenMat: THREE.Material;
  headScale: number;
  tiltX?: number;
  tiltY?: number;
}): THREE.Group {
  const group = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(params.leanX * 0.35, params.height * 0.52, params.leanZ * 0.4),
    new THREE.Vector3(params.leanX, params.height, params.leanZ),
  ]);
  const stemGeo = new THREE.TubeGeometry(curve, 12, 0.048, 6, false);
  const stem = new THREE.Mesh(stemGeo, params.stemMat);
  group.add(stem);

  const head = new THREE.Group();
  head.position.set(params.leanX, params.height, params.leanZ);
  head.rotation.x = params.tiltX ?? 0.32;
  head.rotation.y = params.tiltY ?? 0;
  head.scale.setScalar(params.headScale);

  const petals = 5;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.z = a;
    const petal = new THREE.Mesh(params.petalGeo, params.petalMat);
    petal.rotation.x = -0.35;
    pivot.add(petal);
    head.add(pivot);
  }

  const stamen = new THREE.Mesh(params.stamenGeo, params.stamenMat);
  stamen.position.z = 0.14;
  head.add(stamen);

  group.add(head);
  return group;
}

/**
 * Helper: Builds a composite 3D arching cobalt bellflower stalk with 2 hanging bell cups.
 */
function createCompositeBellflower(params: {
  height: number;
  archX: number;
  bellGeo: THREE.BufferGeometry;
  bellMat: THREE.Material;
  stemMat: THREE.Material;
  scale: number;
}): THREE.Group {
  const group = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(params.archX * 0.25, params.height * 0.72, 0.2),
    new THREE.Vector3(params.archX * 0.8, params.height, 0.35),
    new THREE.Vector3(params.archX, params.height - 0.55, 0.45),
  ]);
  const stemGeo = new THREE.TubeGeometry(curve, 16, 0.04, 6, false);
  group.add(new THREE.Mesh(stemGeo, params.stemMat));

  const tip = curve.getPoint(1);
  const bell1 = new THREE.Mesh(params.bellGeo, params.bellMat);
  bell1.position.copy(tip).add(new THREE.Vector3(0, -0.25, 0));
  bell1.scale.setScalar(params.scale);
  bell1.rotation.z = params.archX > 0 ? -0.24 : 0.24;
  group.add(bell1);

  const mid = curve.getPoint(0.76);
  const bell2 = new THREE.Mesh(params.bellGeo, params.bellMat);
  bell2.position.copy(mid).add(new THREE.Vector3(params.archX * 0.12, -0.32, 0.15));
  bell2.scale.setScalar(params.scale * 0.78);
  bell2.rotation.z = params.archX > 0 ? -0.36 : 0.36;
  group.add(bell2);

  return group;
}

/**
 * Helper: Builds a sweeping 3D fractal fern frond (arched TubeGeometry rachis + paired 3D pinnae + Fibonacci fiddlehead curl).
 */
function createFractalFern3D(params: {
  length: number;
  flip: 1 | -1;
  stemMat: THREE.Material;
  pinnaGeo: THREE.BufferGeometry;
  pinnaMat: THREE.Material;
}): THREE.Group {
  const group = new THREE.Group();
  const steps = 16;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = params.flip * (Math.pow(t, 0.92) * params.length * 0.78);
    const y = Math.sin(t * Math.PI * 0.78) * params.length * 0.62;
    const z = Math.sin(t * Math.PI) * 1.15;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const rachisGeo = new THREE.TubeGeometry(curve, 24, 0.055, 6, false);
  group.add(new THREE.Mesh(rachisGeo, params.stemMat));

  // Paired fractal pinnae leaflets angled in 3D along the spine
  for (let i = 2; i < steps; i++) {
    const t = i / steps;
    const p = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    const size = Math.sin(Math.pow(t, 0.6) * Math.PI * 0.95) * 1.45 + 0.32;

    for (const side of [-1, 1]) {
      const leaf = new THREE.Mesh(params.pinnaGeo, params.pinnaMat);
      leaf.position.copy(p);
      const baseAngle = Math.atan2(tangent.y, tangent.x);
      leaf.rotation.z = baseAngle + side * (1.05 - t * 0.25);
      leaf.rotation.x = side * 0.28;
      leaf.rotation.y = params.flip * 0.22;
      leaf.scale.set(size, size * 0.85, 1);
      group.add(leaf);
    }
  }

  // Coiled 3D fiddlehead spiral at tip
  const tip = pts[pts.length - 1];
  const spiralPts: THREE.Vector3[] = [];
  let r = 0.55;
  let a = params.flip > 0 ? -0.4 : Math.PI + 0.4;
  let sx = tip.x;
  let sy = tip.y;
  for (let k = 0; k < 20; k++) {
    spiralPts.push(new THREE.Vector3(sx, sy, tip.z + k * 0.012));
    a -= 0.42 * params.flip;
    r *= 0.88;
    sx += Math.cos(a) * r * 0.42;
    sy += Math.sin(a) * r * 0.42;
  }
  const curlCurve = new THREE.CatmullRomCurve3(spiralPts);
  const curlGeo = new THREE.TubeGeometry(curlCurve, 22, 0.048, 6, false);
  group.add(new THREE.Mesh(curlGeo, params.stemMat));

  return group;
}

/**
 * Builds the entire 12-act sunlit Three.js 3D world with real PBR materials,
 * InstancedMesh geometry, composite 3D sculptures, and world-space Anthropic Serif headlines.
 */
export function buildIntro3DWorld(params: {
  scene: THREE.Scene;
  isSoftwareGl: boolean;
  maxAnisotropy: number;
  initialFontFamily: string;
}): IntroWorldBundle {
  const { scene, isSoftwareGl, maxAnisotropy, initialFontFamily } = params;
  const disposables: Array<{ dispose: () => void }> = [];
  const zones: BuiltZone[] = [];
  const animated: AnimatedHandle[] = [];
  const sloganHandles: SloganTextureHandle[] = [];

  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // === SHARED PROCEDURAL TEXTURES & PBR MATERIALS ===
  const ceramicBump = track(createCeramicBumpTexture(maxAnisotropy));
  const poppyRedTex = track(createPetalTexture('#F97352', '#DC3522', maxAnisotropy));
  const marigoldTex = track(createPetalTexture('#FDE047', '#F28E0B', maxAnisotropy));
  const turquoisePetalTex = track(createPetalTexture('#67F2F5', '#0EA5B7', maxAnisotropy));
  const leafEmeraldTex = track(createLeafTexture('#189555', '#82D342', maxAnisotropy));
  const leafChartreuseTex = track(createLeafTexture('#28A95C', '#B4E347', maxAnisotropy));
  const broadLeafEmeraldTex = track(
    createBroadLeafTexture('#137F49', '#25A85C', '#8EE04B', maxAnisotropy)
  );
  const broadLeafSunlitTex = track(
    createBroadLeafTexture('#1D9752', '#52C44E', '#C9E84B', maxAnisotropy)
  );
  const fernPinnaTex = track(createFernPinnaTexture(maxAnisotropy));
  const nautilusShellTex = track(createNautilusShellTexture(maxAnisotropy));
  const lotusPadTex = track(createLotusPadTexture(maxAnisotropy));

  const ceramicTileMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      bumpMap: ceramicBump,
      bumpScale: 0.025,
    })
  );

  const groutSlabMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe2d5be,
      roughness: 0.82,
      metalness: 0.02,
    })
  );

  const hexColumnMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      bumpMap: ceramicBump,
      bumpScale: 0.015,
    })
  );

  const dewdropMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x72dce4,
      emissive: 0x0b4b54,
      emissiveIntensity: 0.14,
      roughness: 0.04,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      ior: 1.45,
      transmission: isSoftwareGl ? 0 : 0.84,
      thickness: 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.78 : 1.0,
    })
  );

  const stemMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x163826,
      roughness: 0.65,
      metalness: 0.04,
    })
  );

  const barkMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x26201b,
      roughness: 0.82,
      metalness: 0.02,
    })
  );

  const stamenMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf4b41a,
      roughness: 0.42,
      metalness: 0.08,
    })
  );

  const bellMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed1,
      roughness: 0.26,
      metalness: 0.04,
      clearcoat: 0.55,
      side: THREE.DoubleSide,
    })
  );

  const poppyRedMat = track(
    new THREE.MeshStandardMaterial({
      map: poppyRedTex,
      roughness: 0.52,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const marigoldMat = track(
    new THREE.MeshStandardMaterial({
      map: marigoldTex,
      roughness: 0.5,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const turquoiseFlowerMat = track(
    new THREE.MeshStandardMaterial({
      map: turquoisePetalTex,
      roughness: 0.46,
      metalness: 0.04,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const leafEmeraldMat = track(
    new THREE.MeshStandardMaterial({
      map: leafEmeraldTex,
      roughness: 0.56,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const leafChartreuseMat = track(
    new THREE.MeshStandardMaterial({
      map: leafChartreuseTex,
      roughness: 0.52,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const fernPinnaMat = track(
    new THREE.MeshStandardMaterial({
      map: fernPinnaTex,
      roughness: 0.52,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const glossyBeadMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  );

  const pearlMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xfaf3e3,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    })
  );

  const goldenHoneyMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4ae24,
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    })
  );

  const riverWaterMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x16b7c5,
      roughness: 0.1,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );

  const broadLeafEmeraldMat = track(
    new THREE.MeshStandardMaterial({
      map: broadLeafEmeraldTex,
      roughness: 0.48,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const broadLeafSunlitMat = track(
    new THREE.MeshStandardMaterial({
      map: broadLeafSunlitTex,
      roughness: 0.46,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const nautilusShellMat = track(
    new THREE.MeshPhysicalMaterial({
      map: nautilusShellTex,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      bumpMap: ceramicBump,
      bumpScale: 0.015,
    })
  );

  const bronzeSeedMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.26,
      metalness: 0.12,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    })
  );

  const lotusPadMat = track(
    new THREE.MeshStandardMaterial({
      map: lotusPadTex,
      roughness: 0.46,
      metalness: 0.02,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const poolWaterMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x3ecbd4,
      emissive: 0x0a4a55,
      emissiveIntensity: 0.1,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.88,
    })
  );

  const rippleCrestMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xc2f6f8,
      emissive: 0x168d9b,
      emissiveIntensity: 0.16,
      roughness: 0.08,
      metalness: 0.04,
      clearcoat: 1.0,
    })
  );

  const terracottaMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe6c8a2,
      roughness: 0.78,
      metalness: 0.02,
    })
  );

  const sandstoneMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf2e8d4,
      roughness: 0.76,
      metalness: 0.02,
    })
  );

  // === SHARED GEOMETRIES ===
  const tileGeo = track(createBeveledSquareTileGeometry(0.76, 0.18));
  const hexColGeo = track(createBeveledHexColumnGeometry(0.76, 8.2));
  const petalGeo = track(createCurvedPetalGeometry(1.05, 1.32));
  const leafTallGeo = track(createArchedLeafGeometry(0.84, 4.4, 0.9));
  const leafMidGeo = track(createArchedLeafGeometry(0.72, 3.2, 0.72));
  const broadLeafGeo = track(createBroadCuppedLeafGeometry(2.65, 3.2));
  const fernPinnaGeo = track(new THREE.PlaneGeometry(1.0, 0.5));
  fernPinnaGeo.translate(0.5, 0, 0);
  const bellGeo = track(createBellflowerCupGeometry());
  const stamenGeo = track(new THREE.SphereGeometry(0.26, 12, 10));
  stamenGeo.scale(1, 1, 0.55);
  const beadGeo = track(new THREE.SphereGeometry(0.24, 16, 14));
  const dewGeo = track(new THREE.SphereGeometry(0.45, 20, 16));
  dewGeo.scale(1.12, 0.86, 0.92);
  const nautilusGeo = track(createNautilusGeometry());
  const rippledPoolGeo = track(createRippledPoolGeometry(8.8, 34, 48));
  const sloganPlaneGeo = track(new THREE.PlaneGeometry(13.2, 4.95));

  const dummy = new THREE.Object3D();
  const colorTmp = new THREE.Color();

  // Create 12 act zone groups + world-space 3D Anthropic Serif headlines (Acts 01..11)
  for (let i = 0; i < INTRO_ACTS_CONFIG.length; i++) {
    const act = INTRO_ACTS_CONFIG[i];
    const worldZ = getActWorldZ(i);
    const group = new THREE.Group();
    group.position.set(0, 0, worldZ);
    scene.add(group);

    let sloganMesh: THREE.Mesh | null = null;
    let sloganMaterial: THREE.MeshBasicMaterial | null = null;

    if (i < INTRO_ACTS_CONFIG.length - 1) {
      const handle = createSloganTexture(
        act.referenceSlogan,
        initialFontFamily,
        maxAnisotropy
      );
      track(handle.texture);
      sloganHandles.push(handle);

      sloganMaterial = track(
        new THREE.MeshBasicMaterial({
          map: handle.texture,
          transparent: true,
          depthTest: true,
          depthWrite: false,
          toneMapped: false,
        })
      );
      sloganMesh = new THREE.Mesh(sloganPlaneGeo, sloganMaterial);
      // Positioned cleanly at center of each act's focal Z plane (z = 0 in local group space)
      // Opaque foreground 3D sculptures at local z = +2.5..+6 automatically occlude it via GPU Z-buffer!
      sloganMesh.position.set(0, i === 0 ? 0.65 : 0.35, 0);
      sloganMesh.renderOrder = 2;
      group.add(sloganMesh);
    }

    zones.push({ actIndex: i, worldZ, group, sloganMesh, sloganMaterial });
  }

  // =========================================================================
  // ACT 01 (z = 0) — GLAZED 3D MOSAIC COURTYARD & FLOATING BEVELED SLABS
  // =========================================================================
  {
    const g = zones[0].group;

    // Sweeping diagonal 3D ceramic mosaic architectural frame (left wall, right wall, stepped floor, upper arch)
    const tileTransforms: Array<{
      x: number;
      y: number;
      z: number;
      rx: number;
      ry: number;
      rz: number;
      s: number;
      col: number;
    }> = [];

    const addMosaicGrid = (
      cols: number,
      rows: number,
      originX: number,
      originY: number,
      originZ: number,
      rotX: number,
      rotY: number,
      rotZ: number,
      step: number,
      cutoutCenter?: { minX: number; maxX: number; minY: number; maxY: number }
    ) => {
      const m = new THREE.Matrix4().makeRotationFromEuler(
        new THREE.Euler(rotX, rotY, rotZ)
      );
      const v = new THREE.Vector3();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const lx = (c - (cols - 1) / 2) * step;
          const ly = (r - (rows - 1) / 2) * step;
          if (
            cutoutCenter &&
            lx > cutoutCenter.minX &&
            lx < cutoutCenter.maxX &&
            ly > cutoutCenter.minY &&
            ly < cutoutCenter.maxY
          ) {
            continue;
          }
          // Organic scalloped opening border
          const distCenter = Math.hypot(lx * 0.72, ly * 1.15);
          if (cutoutCenter && distCenter < 4.8 + Math.sin(c * 1.4 + r) * 0.55) {
            continue;
          }
          v.set(lx, ly, (Math.sin(c * 0.9 + r * 0.7) * 0.08)).applyMatrix4(m);
          const bandIdx = Math.abs(c + r * 2) % MOSAIC_PALETTE.length;
          tileTransforms.push({
            x: originX + v.x,
            y: originY + v.y,
            z: originZ + v.z,
            rx: rotX,
            ry: rotY,
            rz: rotZ,
            s: 0.94 + ((c * 7 + r * 13) % 5) * 0.025,
            col: MOSAIC_PALETTE[bandIdx],
          });
        }
      }
    };

    // Main angled 3D diagonal ceramic mosaic frame surrounding the central sunlit opening
    addMosaicGrid(26, 18, 0, 0.25, -2.4, 0.06, 0, Math.PI / 4, 0.81, {
      minX: -4.1,
      maxX: 4.1,
      minY: -2.35,
      maxY: 2.55,
    });
    // Angled 3D ceramic floor receding beneath camera for true spatial perspective
    addMosaicGrid(18, 9, 0, -5.0, 2.4, -Math.PI / 2.2, 0, Math.PI / 4, 0.84);

    const mosaicInst = new THREE.InstancedMesh(
      tileGeo,
      ceramicTileMat,
      tileTransforms.length
    );
    mosaicInst.receiveShadow = !isSoftwareGl;
    mosaicInst.castShadow = !isSoftwareGl;
    for (let i = 0; i < tileTransforms.length; i++) {
      const t = tileTransforms[i];
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(t.rx, t.ry, t.rz);
      dummy.scale.setScalar(t.s);
      dummy.updateMatrix();
      mosaicInst.setMatrixAt(i, dummy.matrix);
      mosaicInst.setColorAt(i, colorTmp.setHex(t.col));
    }
    mosaicInst.instanceMatrix.needsUpdate = true;
    if (mosaicInst.instanceColor) mosaicInst.instanceColor.needsUpdate = true;
    mosaicInst.computeBoundingSphere();
    g.add(mosaicInst);

    // Foreground 3D floating glazed ceramic mosaic blocks hovering IN FRONT of the 3D text!
    const buildFloatingSlab = (
      px: number,
      py: number,
      pz: number,
      rx: number,
      ry: number,
      rz: number,
      cols: number,
      rows: number
    ) => {
      const slab = new THREE.Group();
      slab.position.set(px, py, pz);
      slab.rotation.set(rx, ry, rz);

      const backingGeo = track(
        new THREE.BoxGeometry(cols * 0.52 + 0.16, rows * 0.52 + 0.16, 0.14)
      );
      const backing = new THREE.Mesh(backingGeo, groutSlabMat);
      backing.position.z = -0.07;
      slab.add(backing);

      const miniInst = new THREE.InstancedMesh(
        tileGeo,
        ceramicTileMat,
        cols * rows
      );
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dummy.position.set(
            (c - (cols - 1) / 2) * 0.52,
            (r - (rows - 1) / 2) * 0.52,
            0.05
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(0.62);
          dummy.updateMatrix();
          miniInst.setMatrixAt(idx, dummy.matrix);
          miniInst.setColorAt(
            idx,
            colorTmp.setHex(MOSAIC_PALETTE[(r * 3 + c * 5) % MOSAIC_PALETTE.length])
          );
          idx++;
        }
      }
      miniInst.instanceMatrix.needsUpdate = true;
      if (miniInst.instanceColor) miniInst.instanceColor.needsUpdate = true;
      slab.add(miniInst);
      g.add(slab);
      return slab;
    };

    const fgSlabLeft = buildFloatingSlab(-4.85, -2.05, 3.6, 0.24, 0.42, -0.32, 3, 4);
    const fgSlabRight = buildFloatingSlab(4.95, 2.3, 3.3, -0.18, -0.38, 0.28, 4, 3);

    // Sculpted 3D foreground drifting ceramic tesserae catching sunlight in Z+
    const strayTiles: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
    const strayConfigs = [
      { x: -3.75, y: 2.55, z: 3.3, col: 0x0c9aad, s: 0.62 },
      { x: 4.05, y: -1.75, z: 3.7, col: 0xe8900c, s: 0.58 },
      { x: -2.75, y: -2.85, z: 4.0, col: 0xd43620, s: 0.52 },
      { x: 3.15, y: 2.75, z: 3.1, col: 0x1644a6, s: 0.48 },
    ];
    for (let i = 0; i < strayConfigs.length; i++) {
      const cfg = strayConfigs[i];
      const mat = track(ceramicTileMat.clone());
      mat.color.setHex(cfg.col);
      const m = new THREE.Mesh(tileGeo, mat);
      m.position.set(cfg.x, cfg.y, cfg.z);
      m.rotation.set(0.4 + i * 0.3, 0.5 - i * 0.2, i * 0.4);
      m.scale.setScalar(cfg.s);
      g.add(m);
      strayTiles.push({ mesh: m, baseY: cfg.y, phase: i * 1.4 });
    }

    animated.push({
      update: (time, voiceEnergy) => {
        fgSlabLeft.position.y = -2.05 + Math.sin(time * 0.95) * 0.16;
        fgSlabLeft.rotation.y = 0.42 + Math.sin(time * 0.55) * 0.08;
        fgSlabRight.position.y = 2.3 + Math.cos(time * 0.85) * 0.16;
        fgSlabRight.rotation.y = -0.38 + Math.cos(time * 0.5) * 0.08;
        for (const st of strayTiles) {
          st.mesh.position.y = st.baseY + Math.sin(time * 1.15 + st.phase) * 0.18;
          st.mesh.rotation.x += 0.004 + voiceEnergy * 0.01;
          st.mesh.rotation.y += 0.006;
        }
      },
    });
  }

  // =========================================================================
  // ACT 02 (z = -24) — 3D VAULTED GLAZED MOSAIC COLONNADE & TILED WALKWAY
  // =========================================================================
  {
    const g = zones[1].group;
    const archCount = 6;
    const tilesPerArch = 26;
    const floorCols = 12;
    const floorRows = 10;
    const totalTiles = archCount * tilesPerArch + floorCols * floorRows;

    const passageInst = new THREE.InstancedMesh(tileGeo, ceramicTileMat, totalTiles);
    let idx = 0;

    for (let ring = 0; ring < archCount; ring++) {
      const rz = -6.2 + ring * 2.15;
      const radiusX = 6.1 + (ring % 2) * 0.42;
      const radiusY = 4.65 + (ring % 2) * 0.35;
      for (let t = 0; t < tilesPerArch; t++) {
        const u = t / (tilesPerArch - 1);
        const angle = -0.22 * Math.PI + u * (1.44 * Math.PI);
        dummy.position.set(
          Math.cos(angle) * radiusX,
          Math.sin(angle) * radiusY + 0.15,
          rz
        );
        dummy.lookAt(0, 0.15, rz + 3.2);
        dummy.rotateZ(Math.PI / 4);
        dummy.scale.setScalar(0.98);
        dummy.updateMatrix();
        passageInst.setMatrixAt(idx, dummy.matrix);
        passageInst.setColorAt(
          idx,
          colorTmp.setHex(MOSAIC_PALETTE[(ring * 3 + t) % MOSAIC_PALETTE.length])
        );
        idx++;
      }
    }

    for (let r = 0; r < floorRows; r++) {
      for (let c = 0; c < floorCols; c++) {
        const fx = (c - (floorCols - 1) / 2) * 0.86;
        const fz = -5.8 + r * 1.12;
        dummy.position.set(fx, -4.15, fz);
        dummy.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
        dummy.scale.setScalar(0.95);
        dummy.updateMatrix();
        passageInst.setMatrixAt(idx, dummy.matrix);
        passageInst.setColorAt(
          idx,
          colorTmp.setHex(MOSAIC_PALETTE[(r * 2 + c * 3) % MOSAIC_PALETTE.length])
        );
        idx++;
      }
    }

    passageInst.instanceMatrix.needsUpdate = true;
    if (passageInst.instanceColor) passageInst.instanceColor.needsUpdate = true;
    passageInst.computeBoundingSphere();
    g.add(passageInst);

    const keystoneLeft = new THREE.Mesh(tileGeo, ceramicTileMat.clone());
    (keystoneLeft.material as THREE.MeshPhysicalMaterial).color.setHex(0x1644a6);
    track(keystoneLeft.material as THREE.Material);
    keystoneLeft.position.set(-4.9, 2.3, 4.1);
    keystoneLeft.rotation.set(0.22, 0.45, Math.PI / 4);
    keystoneLeft.scale.setScalar(0.75);
    g.add(keystoneLeft);

    const keystoneRight = new THREE.Mesh(tileGeo, ceramicTileMat.clone());
    (keystoneRight.material as THREE.MeshPhysicalMaterial).color.setHex(0xd43620);
    track(keystoneRight.material as THREE.Material);
    keystoneRight.position.set(5.1, -1.75, 4.2);
    keystoneRight.rotation.set(-0.2, -0.4, Math.PI / 4);
    keystoneRight.scale.setScalar(0.72);
    g.add(keystoneRight);

    animated.push({
      update: (time) => {
        keystoneLeft.position.y = 2.3 + Math.sin(time * 0.9) * 0.14;
        keystoneRight.position.y = -1.75 + Math.cos(time * 0.85) * 0.14;
      },
    });
  }

  // =========================================================================
  // ACT 03 (z = -48) — ★ TRUE 3D WILDFLOWER GARDEN ("字在花丛后面")
  // =========================================================================
  {
    const g = zones[2].group;

    // Sunlit terraced 3D meadow ground below
    const hillGeo = track(new THREE.PlaneGeometry(34, 22, 18, 12));
    hillGeo.rotateX(-Math.PI / 2);
    const hPos = hillGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      const x = hPos.getX(i);
      const z = hPos.getZ(i);
      const y = Math.sin(x * 0.22) * 0.65 + Math.cos(z * 0.25) * 0.5;
      hPos.setY(i, y);
    }
    hillGeo.computeVertexNormals();
    const hillMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3b9642,
        roughness: 0.86,
        metalness: 0.0,
      })
    );
    const hill = new THREE.Mesh(hillGeo, hillMat);
    hill.position.set(0, -5.75, 0);
    g.add(hill);

    // Lush low 3D botanical meadow foliage tufts lining the garden bed
    for (let i = 0; i < 16; i++) {
      const tx = -7.2 + i * 0.96;
      const tz = 1.6 + (i % 3) * 0.85;
      const tuft = new THREE.Mesh(
        leafMidGeo,
        i % 2 === 0 ? leafEmeraldMat : leafChartreuseMat
      );
      tuft.position.set(tx, -5.65, tz);
      tuft.rotation.set(-0.26, (i % 5 - 2) * 0.14, (i % 2 === 0 ? -1 : 1) * 0.28);
      tuft.scale.setScalar(0.62 + (i % 3) * 0.12);
      g.add(tuft);
    }

    const swayTargets: Array<{ obj: THREE.Object3D; baseRz: number; phase: number }> = [];

    // 1) BACKGROUND 3D FLOWER BANK (z = -5.5..-2.2, physically BEHIND "Look Beyond the Surface.")
    const bgSpecs = [
      { x: -6.8, z: -4.2, h: 6.4, type: 'bell', scale: 1.25 },
      { x: -5.2, z: -3.2, h: 5.5, type: 'poppy', scale: 1.3 },
      { x: -2.8, z: -3.8, h: 4.8, type: 'marigold', scale: 1.15 },
      { x: 0.2, z: -4.4, h: 4.6, type: 'turquoise', scale: 1.15 },
      { x: 3.1, z: -3.6, h: 5.1, type: 'marigold', scale: 1.2 },
      { x: 5.4, z: -3.1, h: 6.2, type: 'poppy', scale: 1.45 },
      { x: 7.0, z: -4.0, h: 6.8, type: 'bell', scale: 1.3 },
    ];
    for (let i = 0; i < bgSpecs.length; i++) {
      const sp = bgSpecs[i];
      const flower =
        sp.type === 'bell'
          ? createCompositeBellflower({
              height: sp.h,
              archX: sp.x < 0 ? 1.5 : -1.5,
              bellGeo,
              bellMat,
              stemMat,
              scale: sp.scale,
            })
          : createCompositeFlower({
              height: sp.h,
              leanX: sp.x < 0 ? 0.5 : -0.5,
              leanZ: 0.4,
              petalGeo,
              petalMat:
                sp.type === 'poppy'
                  ? poppyRedMat
                  : sp.type === 'marigold'
                    ? marigoldMat
                    : turquoiseFlowerMat,
              stemMat,
              stamenGeo,
              stamenMat,
              headScale: sp.scale,
            });
      flower.position.set(sp.x, -5.45, sp.z);
      g.add(flower);
      swayTargets.push({ obj: flower, baseRz: 0, phase: i * 0.9 });
    }

    // 2) ★ HERO FOREGROUND 3D FLOWER BED (z = +2.8..+5.4, physically IN FRONT OF "Look Beyond the Surface."!)
    // Carefully composed so stems, arched emerald blades, marigolds, turquoise blooms, cobalt bellflowers,
    // and the signature vermilion poppy physically overlap the lower ~20% baseline of the 3D text!
    const fgFlowerSpecs = [
      { x: -4.75, z: 3.4, h: 5.05, leanX: 0.72, type: 'bell', scale: 1.05 },
      { x: -3.45, z: 3.8, h: 3.65, leanX: 0.36, type: 'marigold', scale: 0.86 },
      { x: -1.45, z: 4.1, h: 3.25, leanX: 0.14, type: 'marigold', scale: 0.74 },
      { x: 0.9, z: 4.2, h: 3.35, leanX: -0.16, type: 'turquoise', scale: 0.76 },
      { x: 2.55, z: 3.6, h: 3.65, leanX: -0.32, type: 'bell', scale: 0.85 },
      { x: 4.05, z: 3.3, h: 4.25, leanX: -0.45, type: 'poppy', scale: 1.04 },
      { x: 5.35, z: 2.8, h: 5.95, leanX: -1.25, type: 'bell', scale: 1.05 },
    ];
    for (let i = 0; i < fgFlowerSpecs.length; i++) {
      const sp = fgFlowerSpecs[i];
      const flower =
        sp.type === 'bell'
          ? createCompositeBellflower({
              height: sp.h,
              archX: sp.leanX * 1.4,
              bellGeo,
              bellMat,
              stemMat,
              scale: sp.scale,
            })
          : createCompositeFlower({
              height: sp.h,
              leanX: sp.leanX,
              leanZ: 0.25,
              petalGeo,
              petalMat:
                sp.type === 'poppy'
                  ? poppyRedMat
                  : sp.type === 'marigold'
                    ? marigoldMat
                    : turquoiseFlowerMat,
              stemMat,
              stamenGeo,
              stamenMat,
              headScale: sp.scale,
              tiltX: 0.18,
            });
      flower.position.set(sp.x, -5.45, sp.z);
      g.add(flower);
      swayTargets.push({ obj: flower, baseRz: 0, phase: i * 1.15 + 0.5 });
    }

    // Tall sweeping 3D emerald/chartreuse botanical leaves rising directly across lower text strokes
    const fgLeafSpecs = [
      { x: -5.4, z: 3.9, rz: -0.22, s: 1.2, mat: leafEmeraldMat },
      { x: -4.1, z: 4.3, rz: -0.1, s: 1.08, mat: leafChartreuseMat },
      { x: -2.4, z: 4.4, rz: 0.12, s: 0.96, mat: leafEmeraldMat },
      { x: -0.45, z: 4.5, rz: -0.06, s: 0.92, mat: leafChartreuseMat },
      { x: 1.75, z: 4.3, rz: 0.14, s: 0.96, mat: leafEmeraldMat },
      { x: 3.3, z: 4.1, rz: 0.18, s: 1.1, mat: leafChartreuseMat },
      { x: 4.8, z: 3.8, rz: 0.24, s: 1.2, mat: leafEmeraldMat },
    ];
    for (let i = 0; i < fgLeafSpecs.length; i++) {
      const lf = fgLeafSpecs[i];
      const mesh = new THREE.Mesh(leafTallGeo, lf.mat);
      mesh.position.set(lf.x, -5.5, lf.z);
      mesh.rotation.set(-0.18, lf.x * 0.06, lf.rz);
      mesh.scale.setScalar(lf.s);
      g.add(mesh);
      swayTargets.push({ obj: mesh, baseRz: lf.rz, phase: i * 0.7 });
    }

    // Floating glossy 3D enamel dew beads sparkling in 3D space
    const beadSpecs = [
      { x: -4.2, y: 1.8, z: 2.5, col: 0xd43620, s: 0.85 },
      { x: -5.6, y: 0.2, z: 3.2, col: 0x1644a6, s: 1.15 },
      { x: 0.1, y: -1.9, z: 4.5, col: 0x1644a6, s: 0.9 },
      { x: 3.6, y: -0.8, z: 3.9, col: 0x0c9aad, s: 0.85 },
      { x: 5.5, y: 2.9, z: 2.1, col: 0x1644a6, s: 1.05 },
    ];
    for (const b of beadSpecs) {
      const bm = track(glossyBeadMat.clone());
      bm.color.setHex(b.col);
      const mesh = new THREE.Mesh(beadGeo, bm);
      mesh.position.set(b.x, b.y, b.z);
      mesh.scale.setScalar(b.s);
      g.add(mesh);
    }

    animated.push({
      update: (time, voiceEnergy) => {
        for (const t of swayTargets) {
          t.obj.rotation.z =
            t.baseRz + Math.sin(time * 1.1 + t.phase) * (0.045 + voiceEnergy * 0.03);
        }
      },
    });
  }

  // =========================================================================
  // ACT 04 (z = -72) — LUSH ASYMMETRIC 3D SUNLIT FRACTAL FERN GROTTO
  // =========================================================================
  {
    const g = zones[3].group;

    const mossGeo = track(new THREE.PlaneGeometry(34, 20, 16, 10));
    mossGeo.rotateX(-Math.PI / 2);
    const mPos = mossGeo.attributes.position;
    for (let i = 0; i < mPos.count; i++) {
      const mx = mPos.getX(i);
      const mz = mPos.getZ(i);
      mPos.setY(i, Math.sin(mx * 0.28) * 0.52 + Math.cos(mz * 0.3) * 0.38);
    }
    mossGeo.computeVertexNormals();
    const mossMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x2f8849,
        roughness: 0.88,
        metalness: 0.0,
      })
    );
    const mossBed = new THREE.Mesh(mossGeo, mossMat);
    mossBed.position.set(0, -5.65, 0);
    g.add(mossBed);

    const fernSpecs: Array<{
      x: number;
      y: number;
      z: number;
      len: number;
      flip: 1 | -1;
      rz: number;
      ry: number;
    }> = [
      { x: -7.1, y: -5.2, z: 3.4, len: 6.4, flip: 1, rz: 0.22, ry: 0.16 },
      { x: -5.4, y: -5.4, z: 4.1, len: 4.8, flip: 1, rz: 0.42, ry: -0.1 },
      { x: 7.2, y: -5.1, z: 3.2, len: 6.1, flip: -1, rz: -0.18, ry: -0.18 },
      { x: 5.2, y: -5.3, z: 4.0, len: 4.5, flip: -1, rz: -0.38, ry: 0.12 },
      { x: -6.8, y: 4.3, z: 2.2, len: 5.4, flip: 1, rz: -0.52, ry: 0.18 },
      { x: 6.5, y: 4.5, z: 1.8, len: 5.0, flip: -1, rz: 0.46, ry: -0.2 },
      { x: -8.2, y: -4.8, z: -3.4, len: 8.2, flip: 1, rz: 0.32, ry: 0.08 },
      { x: -2.6, y: -5.5, z: -4.1, len: 5.6, flip: 1, rz: 0.65, ry: -0.14 },
      { x: 8.1, y: -4.6, z: -3.6, len: 7.9, flip: -1, rz: -0.28, ry: -0.1 },
    ];
    const fronds: Array<{ obj: THREE.Object3D; baseRz: number; phase: number }> = [];
    for (let i = 0; i < fernSpecs.length; i++) {
      const f = fernSpecs[i];
      const frond = createFractalFern3D({
        length: f.len,
        flip: f.flip,
        stemMat,
        pinnaGeo: fernPinnaGeo,
        pinnaMat: fernPinnaMat,
      });
      frond.position.set(f.x, f.y, f.z);
      frond.rotation.set(0, f.ry, f.rz);
      g.add(frond);
      fronds.push({ obj: frond, baseRz: f.rz, phase: i * 0.95 });
    }

    const dewLeaf = new THREE.Mesh(broadLeafGeo, broadLeafEmeraldMat);
    dewLeaf.position.set(4.85, -4.15, 3.65);
    dewLeaf.rotation.set(-0.32, -0.4, 0.92);
    dewLeaf.scale.setScalar(1.05);
    g.add(dewLeaf);

    const fernDewPos = [
      { x: 2.95, y: -2.82, z: 4.18, s: 0.56 },
      { x: 3.65, y: -3.12, z: 4.25, s: 0.72 },
      { x: 4.25, y: -3.45, z: 4.12, s: 0.44 },
    ];
    for (const dp of fernDewPos) {
      const dew = new THREE.Mesh(dewGeo, dewdropMat);
      dew.position.set(dp.x, dp.y, dp.z);
      dew.scale.setScalar(dp.s);
      g.add(dew);
    }

    animated.push({
      update: (time, voiceEnergy) => {
        for (const fr of fronds) {
          fr.obj.rotation.z =
            fr.baseRz + Math.sin(time * 0.85 + fr.phase) * (0.038 + voiceEnergy * 0.025);
        }
      },
    });
  }

  // =========================================================================
  // ACT 05 (z = -96) — SCULPTED 3D SUNLIT BRANCHING TREE CANOPY GROVE
  // =========================================================================
  {
    const g = zones[4].group;

    const taperedBranches: Array<{ pts: THREE.Vector3[]; r0: number; r1: number }> = [
      {
        pts: [
          new THREE.Vector3(-8.8, -5.8, -1.8),
          new THREE.Vector3(-7.4, -1.4, -0.8),
          new THREE.Vector3(-5.8, 2.5, 0.6),
          new THREE.Vector3(-2.6, 4.5, 1.8),
          new THREE.Vector3(0.6, 5.1, 2.2),
        ],
        r0: 0.46,
        r1: 0.035,
      },
      {
        pts: [
          new THREE.Vector3(-6.9, 0.4, -0.3),
          new THREE.Vector3(-5.5, 2.4, 1.8),
          new THREE.Vector3(-3.0, 3.4, 3.0),
          new THREE.Vector3(-1.3, 3.8, 3.3),
        ],
        r0: 0.22,
        r1: 0.025,
      },
      {
        pts: [
          new THREE.Vector3(-7.6, -2.5, -1.0),
          new THREE.Vector3(-6.0, -2.0, 1.4),
          new THREE.Vector3(-4.5, -1.9, 2.7),
        ],
        r0: 0.19,
        r1: 0.02,
      },
      {
        pts: [
          new THREE.Vector3(-4.2, 3.6, 1.3),
          new THREE.Vector3(-3.1, 4.9, 0.4),
          new THREE.Vector3(-1.6, 5.6, -0.4),
        ],
        r0: 0.14,
        r1: 0.02,
      },
      {
        pts: [
          new THREE.Vector3(8.9, -5.8, -2.0),
          new THREE.Vector3(7.5, -1.2, -0.7),
          new THREE.Vector3(5.9, 2.6, 0.7),
          new THREE.Vector3(2.5, 4.6, 1.9),
          new THREE.Vector3(-0.5, 5.0, 2.1),
        ],
        r0: 0.48,
        r1: 0.035,
      },
      {
        pts: [
          new THREE.Vector3(6.9, 0.6, -0.1),
          new THREE.Vector3(5.4, 2.4, 1.9),
          new THREE.Vector3(2.9, 3.3, 3.1),
          new THREE.Vector3(1.2, 3.6, 3.4),
        ],
        r0: 0.22,
        r1: 0.025,
      },
      {
        pts: [
          new THREE.Vector3(7.6, -2.4, -0.9),
          new THREE.Vector3(6.1, -1.9, 1.5),
          new THREE.Vector3(4.6, -1.8, 2.8),
        ],
        r0: 0.18,
        r1: 0.02,
      },
      {
        pts: [
          new THREE.Vector3(4.2, 3.7, 1.4),
          new THREE.Vector3(3.0, 5.0, 0.5),
          new THREE.Vector3(1.4, 5.7, -0.3),
        ],
        r0: 0.14,
        r1: 0.02,
      },
    ];

    for (const br of taperedBranches) {
      const bGeo = track(createTaperedBranchGeometry(br.pts, br.r0, br.r1, 24, 8));
      g.add(new THREE.Mesh(bGeo, barkMat));
    }

    const canopyCenters = [
      [-6.9, 2.8, 1.0],
      [-5.6, 3.8, 1.6],
      [-3.5, 4.3, 2.3],
      [-1.5, 4.7, 2.5],
      [0.2, 5.0, 2.2],
      [2.1, 4.6, 2.3],
      [4.0, 4.1, 1.9],
      [5.9, 3.2, 1.4],
      [7.2, 1.9, 0.8],
      [-7.2, 0.6, 1.4],
      [-5.9, -2.1, 2.3],
      [6.0, -2.0, 2.4],
      [7.3, -0.4, 1.2],
      [-5.2, 2.9, 2.8],
      [5.1, 2.8, 2.8],
    ];

    const emeraldMatrices: THREE.Matrix4[] = [];
    const sunlitMatrices: THREE.Matrix4[] = [];
    const leavesPerCluster = 10;

    for (let c = 0; c < canopyCenters.length; c++) {
      const [cx, cy, cz] = canopyCenters[c];
      for (let k = 0; k < leavesPerCluster; k++) {
        const a = ((c * 7 + k) * 2.39996) % (Math.PI * 2);
        const rad = 0.35 + (k / leavesPerCluster) * 1.4;
        const lx = cx + Math.cos(a) * rad * 1.15;
        const ly = cy + Math.sin(a) * rad * 0.85;
        const lz = cz + Math.sin(a * 2 + c) * 0.72;
        if (Math.abs(lx) < 4.75 && ly > -1.45 && ly < 2.15) continue;
        dummy.position.set(lx, ly, lz);
        dummy.rotation.set(
          -0.28 + Math.sin(a) * 0.35,
          Math.cos(a) * 0.55,
          a - Math.PI * 0.5
        );
        dummy.scale.setScalar(0.32 + ((c + k) % 4) * 0.08);
        dummy.updateMatrix();
        if ((c + k) % 2 === 0) {
          emeraldMatrices.push(dummy.matrix.clone());
        } else {
          sunlitMatrices.push(dummy.matrix.clone());
        }
      }
    }

    const emeraldCanopy = new THREE.InstancedMesh(
      broadLeafGeo,
      broadLeafEmeraldMat,
      Math.max(1, emeraldMatrices.length)
    );
    const sunlitCanopy = new THREE.InstancedMesh(
      broadLeafGeo,
      broadLeafSunlitMat,
      Math.max(1, sunlitMatrices.length)
    );
    for (let i = 0; i < emeraldMatrices.length; i++) {
      emeraldCanopy.setMatrixAt(i, emeraldMatrices[i]);
    }
    for (let i = 0; i < sunlitMatrices.length; i++) {
      sunlitCanopy.setMatrixAt(i, sunlitMatrices[i]);
    }
    emeraldCanopy.instanceMatrix.needsUpdate = true;
    sunlitCanopy.instanceMatrix.needsUpdate = true;
    emeraldCanopy.computeBoundingSphere();
    sunlitCanopy.computeBoundingSphere();
    g.add(emeraldCanopy, sunlitCanopy);

    const blossomSpecs = [
      { x: -5.3, y: 3.2, z: 2.8, col: 0xe8900c, s: 0.78 },
      { x: -2.4, y: 4.1, z: 3.1, col: 0xd43620, s: 0.68 },
      { x: 2.2, y: 4.0, z: 3.0, col: 0xe8900c, s: 0.76 },
      { x: 5.2, y: 3.1, z: 2.7, col: 0x0c9aad, s: 0.72 },
      { x: -6.0, y: -1.6, z: 2.9, col: 0xe8900c, s: 0.65 },
      { x: 6.0, y: -1.5, z: 2.9, col: 0xd43620, s: 0.68 },
    ];
    for (const bs of blossomSpecs) {
      const bm = track(glossyBeadMat.clone());
      bm.color.setHex(bs.col);
      const mesh = new THREE.Mesh(beadGeo, bm);
      mesh.position.set(bs.x, bs.y, bs.z);
      mesh.scale.setScalar(bs.s);
      g.add(mesh);
    }

    animated.push({
      update: (time, voiceEnergy) => {
        const breeze = Math.sin(time * 0.8) * (0.09 + voiceEnergy * 0.05);
        emeraldCanopy.position.y = breeze;
        sunlitCanopy.position.y = Math.cos(time * 0.75) * (0.09 + voiceEnergy * 0.05);
      },
    });
  }

  // =========================================================================
  // ACT 06 (z = -120) — MACRO 3D BOTANICAL LEAF VENATION & CRYSTAL DEWDROPS
  // =========================================================================
  {
    const g = zones[5].group;

    const vinePaths: THREE.Vector3[][] = [
      [
        new THREE.Vector3(-8.4, -5.2, 2.4),
        new THREE.Vector3(-4.2, -5.0, 3.3),
        new THREE.Vector3(0.0, -5.2, 3.6),
        new THREE.Vector3(4.3, -4.9, 3.2),
        new THREE.Vector3(8.4, -5.0, 2.3),
      ],
      [
        new THREE.Vector3(-8.2, -3.5, 1.5),
        new THREE.Vector3(-7.4, 0.8, 1.9),
        new THREE.Vector3(-6.4, 4.9, 0.8),
        new THREE.Vector3(-2.6, 5.8, -1.4),
      ],
      [
        new THREE.Vector3(8.2, -3.4, 1.5),
        new THREE.Vector3(7.4, 0.9, 1.8),
        new THREE.Vector3(6.4, 4.8, 0.7),
        new THREE.Vector3(2.8, 5.8, -1.5),
      ],
    ];
    for (const vp of vinePaths) {
      const vineGeo = track(createTaperedBranchGeometry(vp, 0.14, 0.045, 22, 7));
      g.add(new THREE.Mesh(vineGeo, stemMat));
    }

    const venationLeafSpecs = [
      { x: -6.2, y: -4.8, z: 3.4, rx: -0.25, ry: 0.38, rz: -0.52, s: 1.55, mat: broadLeafEmeraldMat },
      { x: -3.2, y: -5.3, z: 3.9, rx: -0.22, ry: 0.22, rz: -0.28, s: 1.32, mat: broadLeafSunlitMat },
      { x: 0.1, y: -5.6, z: 4.1, rx: -0.28, ry: 0.04, rz: 0.05, s: 1.25, mat: broadLeafEmeraldMat },
      { x: 3.3, y: -5.2, z: 3.8, rx: -0.22, ry: -0.24, rz: 0.32, s: 1.36, mat: broadLeafSunlitMat },
      { x: 6.3, y: -4.6, z: 3.3, rx: -0.26, ry: -0.38, rz: 0.55, s: 1.58, mat: broadLeafEmeraldMat },
      { x: -7.1, y: 1.6, z: 2.2, rx: -0.15, ry: 0.45, rz: -1.18, s: 1.45, mat: broadLeafSunlitMat },
      { x: 7.1, y: 1.7, z: 2.1, rx: -0.15, ry: -0.45, rz: 1.18, s: 1.45, mat: broadLeafEmeraldMat },
      { x: -6.4, y: 5.1, z: 1.2, rx: 0.28, ry: 0.35, rz: -2.45, s: 1.48, mat: broadLeafEmeraldMat },
      { x: 6.4, y: 5.0, z: 1.1, rx: 0.28, ry: -0.35, rz: 2.45, s: 1.48, mat: broadLeafSunlitMat },
      { x: -7.8, y: -3.4, z: -2.8, rx: -0.12, ry: 0.25, rz: -0.42, s: 1.95, mat: broadLeafSunlitMat },
      { x: 7.8, y: -3.2, z: -2.9, rx: -0.12, ry: -0.25, rz: 0.44, s: 1.95, mat: broadLeafEmeraldMat },
      { x: 0.35, y: 6.15, z: -2.5, rx: 0.32, ry: 0.0, rz: 3.1, s: 1.38, mat: broadLeafEmeraldMat },
    ];

    const leafMeshes: Array<{ mesh: THREE.Mesh; baseRz: number; phase: number }> = [];
    for (let i = 0; i < venationLeafSpecs.length; i++) {
      const vl = venationLeafSpecs[i];
      const m = new THREE.Mesh(broadLeafGeo, vl.mat);
      m.position.set(vl.x, vl.y, vl.z);
      m.rotation.set(vl.rx, vl.ry, vl.rz);
      m.scale.setScalar(vl.s);
      g.add(m);
      leafMeshes.push({ mesh: m, baseRz: vl.rz, phase: i * 0.7 });
    }

    const drops: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
    const dropSpecs = [
      { x: -4.45, y: -2.45, z: 4.12, s: 0.88 },
      { x: -5.35, y: -1.85, z: 3.95, s: 0.52 },
      { x: -2.55, y: -2.75, z: 4.35, s: 0.62 },
      { x: 0.25, y: -2.95, z: 4.48, s: 0.78 },
      { x: 2.65, y: -2.65, z: 4.28, s: 0.94 },
      { x: 4.15, y: -2.25, z: 4.05, s: 0.58 },
      { x: 5.15, y: -1.65, z: 3.85, s: 0.48 },
      { x: -5.15, y: 2.25, z: 2.65, s: 0.65 },
      { x: 5.25, y: 2.15, z: 2.62, s: 0.68 },
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
      const ds = dropSpecs[i];
      const drop = new THREE.Mesh(dewGeo, dewdropMat);
      drop.position.set(ds.x, ds.y, ds.z);
      drop.scale.setScalar(ds.s);
      g.add(drop);
      drops.push({ mesh: drop, baseY: ds.y, phase: i * 0.9 });
    }

    animated.push({
      update: (time, voiceEnergy) => {
        for (const lf of leafMeshes) {
          lf.mesh.rotation.z =
            lf.baseRz + Math.sin(time * 0.8 + lf.phase) * (0.025 + voiceEnergy * 0.02);
        }
        for (const d of drops) {
          d.mesh.position.y = d.baseY + Math.sin(time * 1.1 + d.phase) * 0.06;
        }
      },
    });
  }

  // =========================================================================
  // ACT 07 (z = -144) — 3D NATURAL FIBONACCI SUNFLOWERS & PORCELAIN NAUTILUS
  // =========================================================================
  {
    const g = zones[6].group;
    const goldenAngle = 2.399963229728653;
    const seedGeo = track(new THREE.SphereGeometry(0.14, 10, 8));
    seedGeo.scale(1, 1, 0.58);

    const receptacleGeo = track(new THREE.SphereGeometry(1, 20, 12));
    const receptacleMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x452210,
        roughness: 0.78,
        metalness: 0.05,
      })
    );

    const buildFibonacciRosette = (seedCount: number, coreScale: number, petalScale: number) => {
      const rosette = new THREE.Group();
      const outerR = coreScale * Math.sqrt(seedCount) * 0.92;

      const receptacle = new THREE.Mesh(receptacleGeo, receptacleMat);
      receptacle.scale.set(outerR * 1.12, outerR * 1.12, 0.34);
      receptacle.position.z = 0.02;
      rosette.add(receptacle);

      const seeds = new THREE.InstancedMesh(seedGeo, bronzeSeedMat, seedCount);
      for (let i = 0; i < seedCount; i++) {
        const r = coreScale * Math.sqrt(i + 1);
        const a = i * goldenAngle;
        const domeZ = 0.08 + Math.cos((i / seedCount) * Math.PI * 0.5) * 0.38;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, domeZ);
        dummy.rotation.set(0, 0, a);
        dummy.scale.setScalar(0.55 + (i / seedCount) * 0.65);
        dummy.updateMatrix();
        seeds.setMatrixAt(i, dummy.matrix);
        seeds.setColorAt(
          i,
          colorTmp.setHex(i % 3 === 0 ? 0xf2a516 : i % 3 === 1 ? 0xc96b14 : 0x8f4312)
        );
      }
      seeds.instanceMatrix.needsUpdate = true;
      if (seeds.instanceColor) seeds.instanceColor.needsUpdate = true;
      rosette.add(seeds);

      for (let ring = 0; ring < 2; ring++) {
        const pCount = 14;
        for (let p = 0; p < pCount; p++) {
          const a = (p / pCount) * Math.PI * 2 + ring * (Math.PI / pCount);
          const pivot = new THREE.Group();
          pivot.rotation.z = a;
          const pet = new THREE.Mesh(petalGeo, marigoldMat);
          pet.position.set(0, outerR * (0.85 + ring * 0.12), -0.08 - ring * 0.12);
          pet.rotation.x = -0.25 - ring * 0.12;
          pet.scale.setScalar(petalScale * (1 - ring * 0.08));
          pivot.add(pet);
          rosette.add(pivot);
        }
      }
      return rosette;
    };

    const rosetteLowerLeft = buildFibonacciRosette(90, 0.15, 0.92);
    rosetteLowerLeft.position.set(-5.4, -2.55, 2.8);
    rosetteLowerLeft.rotation.set(-0.14, 0.34, 0);
    g.add(rosetteLowerLeft);

    const rosetteUpperRight = buildFibonacciRosette(80, 0.14, 0.86);
    rosetteUpperRight.position.set(5.55, 2.45, 1.9);
    rosetteUpperRight.rotation.set(0.16, -0.34, 0);
    g.add(rosetteUpperRight);

    const rosetteBottomCenter = buildFibonacciRosette(65, 0.12, 0.72);
    rosetteBottomCenter.position.set(0.25, -4.15, 3.4);
    rosetteBottomCenter.rotation.set(-0.28, 0.04, 0);
    g.add(rosetteBottomCenter);

    const nautilusUpperLeft = new THREE.Mesh(nautilusGeo, nautilusShellMat);
    nautilusUpperLeft.position.set(-5.65, 2.55, 2.3);
    nautilusUpperLeft.rotation.set(0.18, 0.42, 0.45);
    nautilusUpperLeft.scale.setScalar(0.72);
    g.add(nautilusUpperLeft);

    const nautilusLowerRight = new THREE.Mesh(nautilusGeo, nautilusShellMat);
    nautilusLowerRight.position.set(5.65, -2.35, 2.7);
    nautilusLowerRight.rotation.set(-0.18, -0.45, -2.55);
    nautilusLowerRight.scale.setScalar(0.78);
    g.add(nautilusLowerRight);

    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(beadGeo, pearlMat);
      const a = (i / 8) * Math.PI * 2 + 0.35;
      p.position.set(Math.cos(a) * 6.4, Math.sin(a) * 3.6, 2.6);
      p.scale.setScalar(0.7 + (i % 3) * 0.22);
      g.add(p);
    }

    animated.push({
      update: (time) => {
        rosetteLowerLeft.rotation.z = time * 0.11;
        rosetteUpperRight.rotation.z = -time * 0.09;
        rosetteBottomCenter.rotation.z = time * 0.08;
        nautilusUpperLeft.rotation.z = 0.45 + Math.sin(time * 0.55) * 0.1;
        nautilusLowerRight.rotation.z = -2.55 + Math.cos(time * 0.5) * 0.1;
      },
    });
  }

  // =========================================================================
  // ACT 08 (z = -168) — 3D GLOSSY POLISHED HEXAGONAL COLUMNS & HONEYCOMB
  // =========================================================================
  {
    const g = zones[7].group;

    const hexPalette = [
      0x1b4fd4, // rich cobalt lacquer
      0x0d9cb0, // deep turquoise glaze
      0xe88d0c, // rich saffron ochre
      0xcf4024, // deep terracotta red
      0xeee3cc, // warm porcelain ivory
      0x143ba8, // royal ultramarine
    ];

    const colSpecs: Array<{ x: number; topY: number; z: number; s: number; col: number }> = [];

    // 1) Stepped 3D amphitheater of background & mid-ground glossy hexagonal columns
    for (let row = 0; row < 4; row++) {
      const rz = -5.5 + row * 2.4;
      const count = 11;
      for (let c = 0; c < count; c++) {
        const x = (c - (count - 1) / 2) * 1.62 + (row % 2) * 0.8;
        const edgeBoost = Math.pow(Math.abs(x) / 6.5, 1.8) * 3.8;
        const topY = -2.85 + edgeBoost + Math.sin(c * 1.4 + row * 2.1) * 0.85;
        colSpecs.push({
          x,
          topY,
          z: rz,
          s: 1.0,
          col: hexPalette[Math.abs(c * 2 + row * 3) % hexPalette.length],
        });
      }
    }

    // 2) ★ HERO FOREGROUND GLOSSY 3D HEXAGONAL COLUMNS (z = +3.5..+4.6, physically IN FRONT of "Structure Shapes Thought."!)
    const fgHexSpecs = [
      { x: -5.4, topY: 0.45, z: 3.4, s: 1.05, col: 0x1b4fd4 },
      { x: -3.55, topY: -0.95, z: 4.1, s: 0.92, col: 0x0d9cb0 },
      { x: -0.95, topY: -1.05, z: 4.4, s: 0.86, col: 0xe88d0c },
      { x: 1.85, topY: -0.88, z: 4.2, s: 0.88, col: 0xcf4024 },
      { x: 4.25, topY: -0.58, z: 3.8, s: 0.96, col: 0x1b4fd4 },
      { x: 5.85, topY: 0.85, z: 3.2, s: 1.08, col: 0xcf4024 },
    ];
    for (const fh of fgHexSpecs) colSpecs.push(fh);

    const hexInst = new THREE.InstancedMesh(hexColGeo, hexColumnMat, colSpecs.length);
    hexInst.castShadow = !isSoftwareGl;
    hexInst.receiveShadow = !isSoftwareGl;
    for (let i = 0; i < colSpecs.length; i++) {
      const cs = colSpecs[i];
      dummy.position.set(cs.x, cs.topY, cs.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(cs.s, 1, cs.s);
      dummy.updateMatrix();
      hexInst.setMatrixAt(i, dummy.matrix);
      hexInst.setColorAt(i, colorTmp.setHex(cs.col));
    }
    hexInst.instanceMatrix.needsUpdate = true;
    if (hexInst.instanceColor) hexInst.instanceColor.needsUpdate = true;
    hexInst.computeBoundingSphere();
    g.add(hexInst);

    // Overhead 3D golden honeycomb ring cluster framing upper-left corner
    const honeyRingGeo = track(new THREE.TorusGeometry(0.68, 0.11, 8, 6));
    const honeyGroup = new THREE.Group();
    honeyGroup.position.set(-5.2, 3.6, 1.2);
    honeyGroup.rotation.set(0.18, 0.25, -0.35);
    const honeyOffsets = [
      [0, 0],
      [1.22, 0.7],
      [1.22, -0.7],
      [2.44, 0],
      [-1.22, 0.7],
    ];
    for (const [hx, hy] of honeyOffsets) {
      const cell = new THREE.Mesh(honeyRingGeo, goldenHoneyMat);
      cell.position.set(hx, hy, 0);
      honeyGroup.add(cell);
    }
    g.add(honeyGroup);

    animated.push({
      update: (time, voiceEnergy) => {
        hexInst.position.y = Math.sin(time * 0.7) * 0.08 + voiceEnergy * 0.15;
        honeyGroup.position.y = 3.6 + Math.cos(time * 0.8) * 0.14;
      },
    });
  }

  // =========================================================================
  // ACT 09 (z = -192) — 3D TERRACED SANDSTONE RIVER DELTAS & CANYON PRISMS
  // =========================================================================
  {
    const g = zones[8].group;

    const deltaStage = new THREE.Group();
    deltaStage.position.set(0, -3.55, 0.2);
    deltaStage.rotation.x = 0.28;
    g.add(deltaStage);

    const tierConfigs = [
      { rTop: 12.8, rBot: 14.0, h: 0.7, y: -1.05, mat: terracottaMat },
      { rTop: 10.6, rBot: 11.4, h: 0.55, y: -0.45, mat: sandstoneMat },
      { rTop: 8.2, rBot: 9.0, h: 0.45, y: 0.0, mat: terracottaMat },
    ];
    for (const tc of tierConfigs) {
      const tGeo = track(new THREE.CylinderGeometry(tc.rTop, tc.rBot, tc.h, 32));
      const mesh = new THREE.Mesh(tGeo, tc.mat);
      mesh.position.y = tc.y;
      deltaStage.add(mesh);
    }

    const riverPaths = [
      [
        new THREE.Vector3(0.0, 0.34, -7.8),
        new THREE.Vector3(-0.6, 0.35, -3.2),
        new THREE.Vector3(-2.6, 0.36, 1.5),
        new THREE.Vector3(-5.8, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(0.0, 0.34, -7.8),
        new THREE.Vector3(0.7, 0.35, -3.0),
        new THREE.Vector3(2.8, 0.36, 1.6),
        new THREE.Vector3(5.9, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(-0.6, 0.35, -3.2),
        new THREE.Vector3(-0.3, 0.36, 0.6),
        new THREE.Vector3(-1.4, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(0.7, 0.35, -3.0),
        new THREE.Vector3(0.5, 0.36, 0.8),
        new THREE.Vector3(1.5, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(-2.6, 0.36, 1.5),
        new THREE.Vector3(-3.6, 0.37, 4.2),
        new THREE.Vector3(-3.8, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(2.8, 0.36, 1.6),
        new THREE.Vector3(3.7, 0.37, 4.1),
        new THREE.Vector3(3.9, 0.37, 6.2),
      ],
      [
        new THREE.Vector3(-0.3, 0.36, 0.6),
        new THREE.Vector3(0.1, 0.37, 3.6),
        new THREE.Vector3(0.0, 0.37, 6.2),
      ],
    ];
    for (let i = 0; i < riverPaths.length; i++) {
      const c = new THREE.CatmullRomCurve3(riverPaths[i]);
      const rGeo = track(new THREE.TubeGeometry(c, 24, i < 2 ? 0.34 : 0.21, 8, false));
      rGeo.scale(1, 0.22, 1);
      deltaStage.add(new THREE.Mesh(rGeo, riverWaterMat));
    }

    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const tuft = new THREE.Mesh(
        leafMidGeo,
        i % 3 === 0 ? leafChartreuseMat : leafEmeraldMat
      );
      tuft.position.set(
        side * (1.8 + (i % 5) * 0.92),
        0.22,
        -2.6 + (i % 6) * 1.4
      );
      tuft.rotation.set(-0.22, side * 0.4, side * 0.24);
      tuft.scale.setScalar(0.42 + (i % 3) * 0.1);
      deltaStage.add(tuft);
    }

    const prismCoords = [
      { x: -6.4, y: 1.5, z: 0.4, s: 0.92, col: 0x0d9cb0 },
      { x: -5.4, y: 0.1, z: 1.8, s: 0.86, col: 0x1b4fd4 },
      { x: -4.4, y: -1.4, z: 3.1, s: 0.78, col: 0x168246 },
      { x: -3.4, y: -2.4, z: 4.1, s: 0.68, col: 0x0c9aad },
      { x: -5.8, y: 0.6, z: -1.2, s: 0.85, col: 0xcf4024 },
      { x: 6.4, y: 1.6, z: 0.3, s: 0.94, col: 0x0d9cb0 },
      { x: 5.4, y: 0.2, z: 1.7, s: 0.85, col: 0x168246 },
      { x: 4.4, y: -1.2, z: 3.0, s: 0.78, col: 0x1b4fd4 },
      { x: 3.4, y: -2.2, z: 4.0, s: 0.7, col: 0xe8900c },
      { x: 5.9, y: 0.7, z: -1.3, s: 0.85, col: 0x1b4fd4 },
    ];
    for (const pr of prismCoords) {
      const mat = track(hexColumnMat.clone());
      mat.color.setHex(pr.col);
      const m = new THREE.Mesh(hexColGeo, mat);
      m.position.set(pr.x, pr.y, pr.z);
      m.scale.set(pr.s, 1, pr.s);
      g.add(m);
    }
  }

  // =========================================================================
  // ACT 10 (z = -216) — SCULPTED 3D RIPPLED REFLECTING POOL & MOSAIC RIBBONS
  // =========================================================================
  {
    const g = zones[9].group;

    const poolStage = new THREE.Group();
    poolStage.position.set(0, -3.85, 0.9);
    poolStage.rotation.x = 0.42;
    g.add(poolStage);

    const poolMesh = new THREE.Mesh(rippledPoolGeo, poolWaterMat);
    poolStage.add(poolMesh);

    const rippleRings: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const rGeo = track(new THREE.TorusGeometry(1.4 + i * 1.45, 0.055, 8, 56));
      const ring = new THREE.Mesh(rGeo, rippleCrestMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.14;
      poolStage.add(ring);
      rippleRings.push(ring);
    }

    const padGeo = track(new THREE.PlaneGeometry(2.1, 2.1));
    padGeo.rotateX(-Math.PI / 2);
    const padSpecs = [
      { x: -4.2, z: 3.1, s: 0.95, ry: 0.5, flowerMat: poppyRedMat },
      { x: -2.8, z: 4.5, s: 0.72, ry: 1.9, flowerMat: null },
      { x: 4.3, z: 2.9, s: 0.98, ry: -0.9, flowerMat: marigoldMat },
      { x: 2.9, z: 4.3, s: 0.76, ry: -2.2, flowerMat: turquoiseFlowerMat },
    ];
    const floatingPads: Array<{ obj: THREE.Object3D; phase: number }> = [];
    for (let i = 0; i < padSpecs.length; i++) {
      const ps = padSpecs[i];
      const padGroup = new THREE.Group();
      padGroup.position.set(ps.x, 0.24, ps.z);
      padGroup.rotation.y = ps.ry;
      padGroup.scale.setScalar(ps.s);

      const pad = new THREE.Mesh(padGeo, lotusPadMat);
      padGroup.add(pad);

      if (ps.flowerMat) {
        const lotus = new THREE.Group();
        lotus.position.y = 0.14;
        lotus.scale.setScalar(0.56);
        for (let p = 0; p < 6; p++) {
          const a = (p / 6) * Math.PI * 2;
          const piv = new THREE.Group();
          piv.rotation.y = a;
          const pet = new THREE.Mesh(petalGeo, ps.flowerMat);
          pet.rotation.x = 0.65;
          piv.add(pet);
          lotus.add(piv);
        }
        const center = new THREE.Mesh(stamenGeo, stamenMat);
        center.position.y = 0.18;
        lotus.add(center);
        padGroup.add(lotus);
      }

      poolStage.add(padGroup);
      floatingPads.push({ obj: padGroup, phase: i * 1.4 });
    }

    const tilesPerRibbon = 24;
    const ribbonInst = new THREE.InstancedMesh(tileGeo, ceramicTileMat, tilesPerRibbon * 2);
    let rIdx = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < tilesPerRibbon; i++) {
        const t = i / (tilesPerRibbon - 1);
        const angle = t * Math.PI * 0.95;
        const rx = side * (6.2 - Math.sin(angle) * 0.9 + (i % 2) * 0.65);
        const ry = -2.4 + t * 6.2;
        const rz = 2.8 - t * 4.2 + (i % 2) * 0.4;
        dummy.position.set(rx, ry, rz);
        dummy.rotation.set(0.25 + t * 0.3, side * (-0.55 + t * 0.2), Math.PI / 4);
        dummy.scale.setScalar(0.84 - t * 0.22);
        dummy.updateMatrix();
        ribbonInst.setMatrixAt(rIdx, dummy.matrix);
        ribbonInst.setColorAt(
          rIdx,
          colorTmp.setHex(MOSAIC_PALETTE[(i + (side > 0 ? 3 : 0)) % MOSAIC_PALETTE.length])
        );
        rIdx++;
      }
    }
    ribbonInst.instanceMatrix.needsUpdate = true;
    if (ribbonInst.instanceColor) ribbonInst.instanceColor.needsUpdate = true;
    ribbonInst.computeBoundingSphere();
    g.add(ribbonInst);

    animated.push({
      update: (time, voiceEnergy) => {
        for (let i = 0; i < rippleRings.length; i++) {
          const s = 1 + Math.sin(time * 1.4 - i * 0.72) * (0.045 + voiceEnergy * 0.03);
          rippleRings[i].scale.set(s, s, 1);
        }
        for (const fp of floatingPads) {
          fp.obj.position.y = 0.24 + Math.sin(time * 1.15 + fp.phase) * 0.06;
        }
        ribbonInst.position.y = Math.sin(time * 0.7) * 0.14;
      },
    });
  }

  // =========================================================================
  // ACT 11 (z = -240) — SUNLIT ARCHITECTURAL MOSAIC GATEWAY & BOTANICAL CREST
  // =========================================================================
  {
    const g = zones[10].group;

    const tilesPerPillar = 36;
    const gateInst = new THREE.InstancedMesh(tileGeo, ceramicTileMat, tilesPerPillar * 2);
    let gIdx = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < tilesPerPillar; i++) {
        const row = Math.floor(i / 2);
        const col = i % 2;
        const frac = row / (tilesPerPillar / 2 - 1);
        const archCurve = Math.sin(frac * Math.PI) * 1.15;
        const x = side * (6.2 + col * 0.72 + archCurve * 0.65 - Math.pow(frac, 2.2) * 1.35);
        const y = -4.2 + frac * 8.1;
        const z = 1.4 - col * 0.85 + Math.sin(frac * Math.PI) * 1.1;
        dummy.position.set(x, y, z);
        dummy.rotation.set(0.15, side * -0.42, Math.PI / 4);
        dummy.scale.setScalar(0.84 - col * 0.08);
        dummy.updateMatrix();
        gateInst.setMatrixAt(gIdx, dummy.matrix);
        gateInst.setColorAt(
          gIdx,
          colorTmp.setHex(MOSAIC_PALETTE[(row * 2 + col + (side > 0 ? 2 : 0)) % MOSAIC_PALETTE.length])
        );
        gIdx++;
      }
    }
    gateInst.instanceMatrix.needsUpdate = true;
    if (gateInst.instanceColor) gateInst.instanceColor.needsUpdate = true;
    gateInst.computeBoundingSphere();
    g.add(gateInst);

    const gateFlowers = [
      { x: -5.4, z: 3.1, h: 3.9, leanX: 0.45, mat: poppyRedMat, scale: 0.92 },
      { x: -4.2, z: 3.6, h: 2.9, leanX: 0.25, mat: marigoldMat, scale: 0.78 },
      { x: 5.3, z: 3.0, h: 4.0, leanX: -0.42, mat: turquoiseFlowerMat, scale: 0.94 },
      { x: 4.1, z: 3.6, h: 2.8, leanX: -0.22, mat: marigoldMat, scale: 0.76 },
    ];
    for (const gf of gateFlowers) {
      const fl = createCompositeFlower({
        height: gf.h,
        leanX: gf.leanX,
        leanZ: 0.3,
        petalGeo,
        petalMat: gf.mat,
        stemMat,
        stamenGeo,
        stamenMat,
        headScale: gf.scale,
        tiltX: 0.2,
      });
      fl.position.set(gf.x, -5.2, gf.z);
      g.add(fl);
    }

    const baseLeaves = [
      { x: -5.1, y: -5.4, z: 3.3, rz: -0.25, s: 1.05, mat: broadLeafEmeraldMat },
      { x: 5.0, y: -5.4, z: 3.3, rz: 0.25, s: 1.05, mat: broadLeafSunlitMat },
    ];
    for (const bl of baseLeaves) {
      const m = new THREE.Mesh(broadLeafGeo, bl.mat);
      m.position.set(bl.x, bl.y, bl.z);
      m.rotation.set(-0.2, 0, bl.rz);
      m.scale.setScalar(bl.s);
      g.add(m);
    }

    const crownGeo = track(new THREE.TorusGeometry(0.62, 0.09, 8, 6));
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 3.85, 1.2);
    for (const [cx, cy] of [
      [-1.08, -0.35],
      [0, 0.15],
      [1.08, -0.35],
    ]) {
      const hex = new THREE.Mesh(crownGeo, goldenHoneyMat);
      hex.position.set(cx, cy, 0);
      crownGroup.add(hex);
    }
    g.add(crownGroup);

    animated.push({
      update: (time) => {
        crownGroup.position.y = 3.85 + Math.sin(time * 0.9) * 0.14;
      },
    });
  }

  // =========================================================================
  // GLOBAL SUNLIT FLOATING POLLEN & GLAZED SPARKLE PARTICLES ALONG CORRIDOR
  // =========================================================================
  const pollenCount = 240;
  const pollenPositions = new Float32Array(pollenCount * 3);
  const pollenColors = new Float32Array(pollenCount * 3);
  for (let i = 0; i < pollenCount; i++) {
    pollenPositions[i * 3] = (Math.sin(i * 12.7) * 0.5) * 18;
    pollenPositions[i * 3 + 1] = (Math.cos(i * 9.3) * 0.5) * 11;
    pollenPositions[i * 3 + 2] = 6 - (i / pollenCount) * 255;
    colorTmp.setHex(MOSAIC_PALETTE[i % MOSAIC_PALETTE.length]);
    pollenColors[i * 3] = colorTmp.r;
    pollenColors[i * 3 + 1] = colorTmp.g;
    pollenColors[i * 3 + 2] = colorTmp.b;
  }
  const pollenGeo = track(new THREE.BufferGeometry());
  pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPositions, 3));
  pollenGeo.setAttribute('color', new THREE.BufferAttribute(pollenColors, 3));
  const pollenMat = track(
    new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })
  );
  const pollenPoints = new THREE.Points(pollenGeo, pollenMat);
  scene.add(pollenPoints);

  const dispose = () => {
    for (const z of zones) {
      scene.remove(z.group);
    }
    scene.remove(pollenPoints);
    for (const d of disposables) {
      d.dispose();
    }
  };

  return {
    zones,
    animated,
    sloganHandles,
    pollenPoints,
    dispose,
  };
}
