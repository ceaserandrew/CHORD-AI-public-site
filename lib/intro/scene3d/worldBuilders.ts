import * as THREE from 'three';
import { INTRO_ACTS_CONFIG } from '../actsConfig';
import { getActWorldZ } from './cameraFlight';
import {
  createCeramicBumpTexture,
  createFernPinnaTexture,
  createLeafTexture,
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
 * Creates a sculpted 3D logarithmic nautilus spiral shell via TubeGeometry with expanding radius.
 */
function createNautilusGeometry(): THREE.BufferGeometry {
  const turns = 2.6;
  const segments = 96;
  const radialSegs = 12;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = t * Math.PI * 2 * turns;
    const r = 0.14 * Math.exp(0.28 * theta);
    const tubeR = r * 0.36;
    const cx = Math.cos(theta) * r;
    const cy = Math.sin(theta) * r;
    const cz = (t - 0.5) * 0.35;

    const nx = Math.cos(theta);
    const ny = Math.sin(theta);

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const phi = v * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const px = cx + nx * cosP * tubeR;
      const py = cy + ny * cosP * tubeR;
      const pz = cz + sinP * tubeR * 0.85;
      positions.push(px, py, pz);
      uvs.push(t * 4, v);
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
  const fernPinnaTex = track(createFernPinnaTexture(maxAnisotropy));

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
  const fernPinnaGeo = track(new THREE.PlaneGeometry(1.0, 0.5));
  fernPinnaGeo.translate(0.5, 0, 0);
  const bellGeo = track(createBellflowerCupGeometry());
  const stamenGeo = track(new THREE.SphereGeometry(0.26, 12, 10));
  stamenGeo.scale(1, 1, 0.55);
  const beadGeo = track(new THREE.SphereGeometry(0.24, 16, 14));
  const dewGeo = track(new THREE.SphereGeometry(0.45, 20, 16));
  dewGeo.scale(1.12, 0.86, 0.92);
  const nautilusGeo = track(createNautilusGeometry());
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
  // ACT 02 (z = -24) — 3D TILED MOSAIC PASSAGE / PERSPECTIVE ARCHES
  // =========================================================================
  {
    const g = zones[1].group;
    const archRings = 5;
    const tilesPerRing = 20;
    const passageInst = new THREE.InstancedMesh(
      tileGeo,
      ceramicTileMat,
      archRings * tilesPerRing
    );
    let idx = 0;
    for (let ring = 0; ring < archRings; ring++) {
      const rz = -5.5 + ring * 2.8;
      const radiusX = 6.2 + (ring % 2) * 0.55;
      const radiusY = 4.6 + (ring % 2) * 0.4;
      for (let t = 0; t < tilesPerRing; t++) {
        const angle = (t / tilesPerRing) * Math.PI * 2;
        dummy.position.set(
          Math.cos(angle) * radiusX,
          Math.sin(angle) * radiusY + 0.3,
          rz
        );
        dummy.lookAt(0, 0.3, rz + 3.5);
        dummy.rotateZ(Math.PI / 4);
        dummy.scale.setScalar(1.05);
        dummy.updateMatrix();
        passageInst.setMatrixAt(idx, dummy.matrix);
        passageInst.setColorAt(
          idx,
          colorTmp.setHex(MOSAIC_PALETTE[(ring * 3 + t) % MOSAIC_PALETTE.length])
        );
        idx++;
      }
    }
    passageInst.instanceMatrix.needsUpdate = true;
    if (passageInst.instanceColor) passageInst.instanceColor.needsUpdate = true;
    passageInst.computeBoundingSphere();
    g.add(passageInst);

    animated.push({
      update: (time) => {
        passageInst.rotation.z = Math.sin(time * 0.3) * 0.04;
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
  // ACT 04 (z = -72) — 3D FRACTAL FERN GROVE
  // =========================================================================
  {
    const g = zones[3].group;
    const fernSpecs: Array<{
      x: number;
      y: number;
      z: number;
      len: number;
      flip: 1 | -1;
      rz: number;
    }> = [
      // Hero foreground 3D fractal fern fronds sweeping across lower edges of "Patterns Within Patterns."
      { x: -6.4, y: -4.6, z: 3.6, len: 6.4, flip: 1, rz: 0.14 },
      { x: 6.4, y: -4.5, z: 3.4, len: 6.1, flip: -1, rz: -0.14 },
      { x: -5.8, y: 3.6, z: 2.4, len: 5.2, flip: 1, rz: -0.58 },
      { x: 5.8, y: 3.8, z: 2.2, len: 5.4, flip: -1, rz: 0.56 },
      // Deeper background layered ferns for lush 3D forest depth
      { x: -7.5, y: -4.4, z: -3.2, len: 7.4, flip: 1, rz: 0.25 },
      { x: 7.5, y: -4.2, z: -3.6, len: 7.2, flip: -1, rz: -0.22 },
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
      frond.rotation.z = f.rz;
      g.add(frond);
      fronds.push({ obj: frond, baseRz: f.rz, phase: i * 1.1 });
    }

    // Lush angled emerald 3D foreground leaf cradling glistening crystal dewdrops
    const dewLeaf = new THREE.Mesh(leafMidGeo, leafEmeraldMat);
    dewLeaf.position.set(5.1, -3.55, 3.45);
    dewLeaf.rotation.set(-0.25, -0.35, 1.18);
    dewLeaf.scale.setScalar(1.38);
    g.add(dewLeaf);

    const fernDewPos = [
      { x: 2.55, y: -2.42, z: 3.95, s: 0.72 },
      { x: 3.38, y: -2.75, z: 4.02, s: 0.92 },
      { x: 4.25, y: -3.02, z: 3.92, s: 0.58 },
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
            fr.baseRz + Math.sin(time * 0.85 + fr.phase) * (0.04 + voiceEnergy * 0.025);
        }
      },
    });
  }

  // =========================================================================
  // ACT 05 (z = -96) — 3D BRANCHING SUNLIT TREE CANOPY
  // =========================================================================
  {
    const g = zones[4].group;
    const branchPairs = [
      {
        pts: [
          new THREE.Vector3(-8.5, -4.5, -2.2),
          new THREE.Vector3(-5.8, 0.8, -0.5),
          new THREE.Vector3(-2.6, 3.8, 1.8),
          new THREE.Vector3(0.4, 4.9, 2.5),
        ],
        r: 0.24,
      },
      {
        pts: [
          new THREE.Vector3(-5.8, 0.8, -0.5),
          new THREE.Vector3(-4.2, 2.4, 2.6),
          new THREE.Vector3(-1.8, 3.1, 3.6),
        ],
        r: 0.13,
      },
      {
        pts: [
          new THREE.Vector3(8.5, -4.5, -2.4),
          new THREE.Vector3(5.6, 1.1, -0.4),
          new THREE.Vector3(2.4, 4.0, 1.9),
          new THREE.Vector3(-0.2, 4.7, 2.4),
        ],
        r: 0.24,
      },
      {
        pts: [
          new THREE.Vector3(5.6, 1.1, -0.4),
          new THREE.Vector3(3.8, 2.2, 2.8),
          new THREE.Vector3(1.6, 2.9, 3.5),
        ],
        r: 0.13,
      },
    ];
    for (const bp of branchPairs) {
      const curve = new THREE.CatmullRomCurve3(bp.pts);
      const bGeo = track(new THREE.TubeGeometry(curve, 18, bp.r, 7, false));
      g.add(new THREE.Mesh(bGeo, barkMat));
    }

    // 110 instanced sunlit 3D canopy leaves clustered around the upper/side branches
    const canopyCount = 110;
    const canopyInst = new THREE.InstancedMesh(
      leafMidGeo,
      leafChartreuseMat,
      canopyCount
    );
    for (let i = 0; i < canopyCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const t = (i / canopyCount);
      const angle = (i * 2.39996) % (Math.PI * 2);
      const rx = side * (3.2 + (i % 7) * 0.72) + Math.cos(angle) * 1.4;
      const ry = 2.0 + Math.sin(t * Math.PI) * 3.1 + Math.sin(angle) * 1.2;
      const rz = -3.0 + (i % 9) * 0.82;
      dummy.position.set(rx, ry, rz);
      dummy.rotation.set(0.4 + (i % 5) * 0.2, angle, side * 0.65);
      dummy.scale.setScalar(0.32 + (i % 4) * 0.08);
      dummy.updateMatrix();
      canopyInst.setMatrixAt(i, dummy.matrix);
    }
    canopyInst.instanceMatrix.needsUpdate = true;
    canopyInst.computeBoundingSphere();
    g.add(canopyInst);

    animated.push({
      update: (time) => {
        canopyInst.position.y = Math.sin(time * 0.7) * 0.12;
      },
    });
  }

  // =========================================================================
  // ACT 06 (z = -120) — 3D LEAF VENATION & CRYSTAL DEWDROPS
  // =========================================================================
  {
    const g = zones[5].group;
    const giantLeaves = [
      { x: -5.8, y: -3.2, z: 3.4, rx: -0.35, ry: 0.45, rz: -0.82, s: 1.55, mat: leafEmeraldMat },
      { x: 5.8, y: -3.0, z: 3.5, rx: -0.32, ry: -0.45, rz: 0.84, s: 1.5, mat: leafChartreuseMat },
      { x: -6.2, y: 3.6, z: -2.4, rx: 0.35, ry: 0.35, rz: -2.15, s: 1.65, mat: leafChartreuseMat },
      { x: 6.2, y: 3.4, z: -2.2, rx: 0.32, ry: -0.35, rz: 2.15, s: 1.6, mat: leafEmeraldMat },
    ];
    for (const gl of giantLeaves) {
      const m = new THREE.Mesh(leafTallGeo, gl.mat);
      m.position.set(gl.x, gl.y, gl.z);
      m.rotation.set(gl.rx, gl.ry, gl.rz);
      m.scale.setScalar(gl.s);
      g.add(m);
    }

    // Hero glistening 3D crystal dewdrops hovering right in front of the typography edges
    const drops: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
    const dropSpecs = [
      { x: -3.4, y: -1.8, z: 4.1, s: 1.15 },
      { x: -2.1, y: -2.4, z: 4.4, s: 0.65 },
      { x: 3.1, y: -1.65, z: 4.2, s: 1.25 },
      { x: 4.4, y: -2.25, z: 3.9, s: 0.72 },
      { x: 2.8, y: 2.4, z: 2.6, s: 0.82 },
      { x: -3.6, y: 2.2, z: 2.8, s: 0.78 },
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
      const ds = dropSpecs[i];
      const drop = new THREE.Mesh(dewGeo, dewdropMat);
      drop.position.set(ds.x, ds.y, ds.z);
      drop.scale.setScalar(ds.s);
      g.add(drop);
      drops.push({ mesh: drop, baseY: ds.y, phase: i * 1.1 });
    }

    animated.push({
      update: (time) => {
        for (const d of drops) {
          d.mesh.position.y = d.baseY + Math.sin(time * 1.2 + d.phase) * 0.14;
        }
      },
    });
  }

  // =========================================================================
  // ACT 07 (z = -144) — 3D NATURAL FIBONACCI SPIRALS & NAUTILUS SHELLS
  // =========================================================================
  {
    const g = zones[6].group;

    // 140 instanced 3D golden phyllotaxis seeds spiraling outward at the golden angle (137.508°)
    const seedCount = 140;
    const seedGeo = track(new THREE.OctahedronGeometry(0.22, 1));
    const leftWheel = new THREE.InstancedMesh(seedGeo, goldenHoneyMat, seedCount);
    const rightWheel = new THREE.InstancedMesh(seedGeo, goldenHoneyMat, seedCount);
    const goldenAngle = 2.399963229728653;

    for (let i = 0; i < seedCount; i++) {
      const r = 0.28 * Math.sqrt(i + 1);
      const a = i * goldenAngle;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, (i / seedCount) * 0.8);
      dummy.rotation.set(a * 0.5, a, 0);
      dummy.scale.setScalar(0.55 + (i / seedCount) * 0.85);
      dummy.updateMatrix();
      leftWheel.setMatrixAt(i, dummy.matrix);
      rightWheel.setMatrixAt(i, dummy.matrix);
    }
    leftWheel.instanceMatrix.needsUpdate = true;
    rightWheel.instanceMatrix.needsUpdate = true;
    leftWheel.position.set(-5.6, -1.6, 2.2);
    leftWheel.rotation.y = 0.36;
    rightWheel.position.set(5.6, 1.4, -1.8);
    rightWheel.rotation.y = -0.34;
    g.add(leftWheel, rightWheel);

    // Two sculpted 3D logarithmic nautilus spiral shells in glossy ceramic pearl finish
    const nautilusLeft = new THREE.Mesh(nautilusGeo, pearlMat);
    nautilusLeft.position.set(-4.3, 2.2, 3.2);
    nautilusLeft.rotation.set(0.25, 0.45, 0.35);
    nautilusLeft.scale.setScalar(0.85);
    g.add(nautilusLeft);

    const nautilusRight = new THREE.Mesh(nautilusGeo, pearlMat);
    nautilusRight.position.set(4.5, -2.0, 3.5);
    nautilusRight.rotation.set(-0.2, -0.5, -2.6);
    nautilusRight.scale.setScalar(0.92);
    g.add(nautilusRight);

    // Orbiting glossy 3D pearls
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(beadGeo, pearlMat);
      const a = (i / 8) * Math.PI * 2;
      p.position.set(Math.cos(a) * 5.2, Math.sin(a) * 3.1, 3.4);
      p.scale.setScalar(0.9 + (i % 3) * 0.25);
      g.add(p);
    }

    animated.push({
      update: (time) => {
        leftWheel.rotation.z = time * 0.14;
        rightWheel.rotation.z = -time * 0.12;
        nautilusLeft.rotation.z = 0.35 + Math.sin(time * 0.6) * 0.12;
        nautilusRight.rotation.z = -2.6 + Math.cos(time * 0.55) * 0.12;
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
  // ACT 09 (z = -192) — 3D RIVER DELTAS & TURQUOISE PRISMS
  // =========================================================================
  {
    const g = zones[8].group;

    // Stepped warm sandstone valley terraces below
    const terraceGeo = track(new THREE.CylinderGeometry(12, 13.5, 1.4, 24));
    const terrace = new THREE.Mesh(terraceGeo, sandstoneMat);
    terrace.position.set(0, -4.8, 0);
    g.add(terrace);

    // Sculpted 3D branching turquoise-emerald river channels sweeping forward
    const riverBranches = [
      [
        new THREE.Vector3(0, -3.9, -7.5),
        new THREE.Vector3(-0.6, -3.85, -2.5),
        new THREE.Vector3(-2.8, -3.75, 2.5),
        new THREE.Vector3(-5.2, -3.7, 6.2),
      ],
      [
        new THREE.Vector3(0, -3.9, -7.5),
        new THREE.Vector3(0.8, -3.85, -2.2),
        new THREE.Vector3(2.9, -3.75, 2.8),
        new THREE.Vector3(5.4, -3.7, 6.2),
      ],
      [
        new THREE.Vector3(-0.6, -3.85, -2.5),
        new THREE.Vector3(0.2, -3.8, 1.8),
        new THREE.Vector3(-0.8, -3.72, 6.2),
      ],
    ];
    for (const pts of riverBranches) {
      const c = new THREE.CatmullRomCurve3(pts);
      const rGeo = track(new THREE.TubeGeometry(c, 22, 0.36, 8, false));
      rGeo.scale(1, 0.25, 1);
      g.add(new THREE.Mesh(rGeo, riverWaterMat));
    }

    // Flanking glossy turquoise hexagonal prism clusters framing the skyline
    const prismCoords = [
      { x: -6.1, y: 0.8, z: 2.2, col: 0x14b8c4 },
      { x: -4.8, y: -1.4, z: 3.4, col: 0x2563eb },
      { x: 5.9, y: 1.0, z: 2.0, col: 0x14b8c4 },
      { x: 4.6, y: -1.3, z: 3.5, col: 0x249c5a },
    ];
    for (const pr of prismCoords) {
      const mat = track(hexColumnMat.clone());
      mat.color.setHex(pr.col);
      const m = new THREE.Mesh(hexColGeo, mat);
      m.position.set(pr.x, pr.y, pr.z);
      m.scale.set(0.82, 1, 0.82);
      g.add(m);
    }
  }

  // =========================================================================
  // ACT 10 (z = -216) — 3D WATER RIPPLES CRYSTALLIZING BACK TO MOSAIC
  // =========================================================================
  {
    const g = zones[9].group;

    // Sculpted 3D concentric turquoise ripple rings below & around
    const rippleRings: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const rGeo = track(new THREE.TorusGeometry(2.2 + i * 1.15, 0.085, 10, 48));
      const ring = new THREE.Mesh(rGeo, riverWaterMat);
      ring.rotation.x = Math.PI / 2 - 0.22;
      ring.position.set(0, -3.2, 0.8);
      g.add(ring);
      rippleRings.push(ring);
    }

    // 54 glossy 3D ceramic mosaic tiles rising out of the outer water ripples
    const riseCount = 54;
    const riseInst = new THREE.InstancedMesh(tileGeo, ceramicTileMat, riseCount);
    for (let i = 0; i < riseCount; i++) {
      const a = (i / riseCount) * Math.PI * 2;
      const rad = 5.4 + (i % 3) * 0.9;
      dummy.position.set(
        Math.cos(a) * rad,
        Math.sin(a) * 3.4 + (i % 2) * 0.35,
        -1.5 + (i % 6) * 0.9
      );
      dummy.rotation.set(a * 0.5, a, Math.PI / 4);
      dummy.scale.setScalar(0.75);
      dummy.updateMatrix();
      riseInst.setMatrixAt(i, dummy.matrix);
      riseInst.setColorAt(
        i,
        colorTmp.setHex(MOSAIC_PALETTE[i % MOSAIC_PALETTE.length])
      );
    }
    riseInst.instanceMatrix.needsUpdate = true;
    if (riseInst.instanceColor) riseInst.instanceColor.needsUpdate = true;
    riseInst.computeBoundingSphere();
    g.add(riseInst);

    animated.push({
      update: (time) => {
        for (let i = 0; i < rippleRings.length; i++) {
          const s = 1 + Math.sin(time * 1.4 - i * 0.65) * 0.06;
          rippleRings[i].scale.set(s, s, 1);
        }
        riseInst.rotation.z = time * 0.08;
      },
    });
  }

  // =========================================================================
  // ACT 11 (z = -240) — 3D CLEARING DAYLIGHT GATEWAY
  // =========================================================================
  {
    const g = zones[10].group;
    const gateCount = 28;
    const gateInst = new THREE.InstancedMesh(tileGeo, ceramicTileMat, gateCount);
    for (let i = 0; i < gateCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const idx = Math.floor(i / 2);
      const y = (idx - 6.5) * 0.72;
      const x = side * (6.8 + Math.abs(y) * 0.35);
      dummy.position.set(x, y, (idx % 3) * 0.8);
      dummy.rotation.set(0.2, side * -0.45, Math.PI / 4);
      dummy.scale.setScalar(0.85);
      dummy.updateMatrix();
      gateInst.setMatrixAt(i, dummy.matrix);
      gateInst.setColorAt(
        i,
        colorTmp.setHex(MOSAIC_PALETTE[i % MOSAIC_PALETTE.length])
      );
    }
    gateInst.instanceMatrix.needsUpdate = true;
    if (gateInst.instanceColor) gateInst.instanceColor.needsUpdate = true;
    gateInst.computeBoundingSphere();
    g.add(gateInst);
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
