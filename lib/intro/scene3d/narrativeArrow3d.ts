import * as THREE from 'three';

export interface NarrativeArrowKinematicsInput {
  currentHover: number;
  targetHover: number;
  time: number;
  dt: number;
  reducedMotion: boolean;
}

export interface NarrativeArrowKinematicsOutput {
  hover: number;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  emissiveIntensity: number;
}

/**
 * World-space anchor inside Act 01 (z = 0) directly beneath "Discover the Patterns."
 * Sits in front of the z=0 slogan plane so sunlight, parallax, and specular clearcoat shine.
 */
export const NARRATIVE_ARROW_BASE_POS = {
  x: 0,
  y: -1.42,
  z: 2.35,
} as const;

/**
 * Pure frame-rate independent kinematics for the in-scene 3D crimson arrow.
 * Gently breathes in 3D space at rest and surges forward with a tactile lean on hover.
 */
export function computeArrowHoverKinematics(
  input: NarrativeArrowKinematicsInput
): NarrativeArrowKinematicsOutput {
  const { currentHover, targetHover, time, dt, reducedMotion } = input;
  const clampedTarget = Math.max(0, Math.min(1, targetHover));

  const hover = reducedMotion
    ? clampedTarget
    : currentHover + (clampedTarget - currentHover) * (1 - Math.exp(-11 * Math.max(0.001, dt)));

  const breatheY = reducedMotion ? 0 : Math.sin(time * 2.15) * 0.065;
  const breatheX = reducedMotion ? 0 : Math.sin(time * 1.45) * 0.04;
  const breatheTiltY = reducedMotion ? 0 : Math.sin(time * 1.2) * 0.045;

  return {
    hover,
    offsetX: breatheX + hover * 0.22,
    offsetY: breatheY + hover * 0.05,
    offsetZ: hover * 0.34,
    rotX: 0.12 - hover * 0.04,
    rotY: -0.22 + breatheTiltY + hover * 0.14,
    rotZ: hover * 0.02,
    scale: 1 + hover * 0.09,
    emissiveIntensity: 0.12 + hover * 0.26,
  };
}

function createRadialContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(28, 18, 14, 0.28)');
    grad.addColorStop(0.55, 'rgba(28, 18, 14, 0.11)');
    grad.addColorStop(1, 'rgba(28, 18, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a clean architectural 2D arrow contour extruded into beveled 3D ceramic geometry.
 * Centered horizontally around X = 0, pointing cleanly toward +X.
 */
function createArrowExtrudeGeometry(
  scaleXY: number,
  depth: number,
  bevelThickness: number,
  bevelSize: number
): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  const k = scaleXY;
  // Shaft left edge -> shaft top -> upper barb -> sharp tip -> lower barb -> shaft bottom
  s.moveTo(-1.18 * k, 0.21 * k);
  s.lineTo(0.24 * k, 0.21 * k);
  s.lineTo(0.08 * k, 0.62 * k);
  s.quadraticCurveTo(0.06 * k, 0.72 * k, 0.18 * k, 0.67 * k);
  s.lineTo(1.22 * k, 0.04 * k);
  s.quadraticCurveTo(1.28 * k, 0, 1.22 * k, -0.04 * k);
  s.lineTo(0.18 * k, -0.67 * k);
  s.quadraticCurveTo(0.06 * k, -0.72 * k, 0.08 * k, -0.62 * k);
  s.lineTo(0.24 * k, -0.21 * k);
  s.lineTo(-1.18 * k, -0.21 * k);
  s.quadraticCurveTo(-1.26 * k, -0.21 * k, -1.26 * k, -0.13 * k);
  s.lineTo(-1.26 * k, 0.13 * k);
  s.quadraticCurveTo(-1.26 * k, 0.21 * k, -1.18 * k, 0.21 * k);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.center();
  return geo;
}

export interface NarrativeArrow3DHandle {
  root: THREE.Group;
  hitProxy: THREE.Mesh;
  update: (
    time: number,
    dt: number,
    targetHover: number,
    reducedMotion: boolean,
    visibility?: number
  ) => void;
  setResponsiveScale: (scale: number) => void;
  dispose: () => void;
}

/**
 * Builds a composite 5-part sculpted 3D glazed crimson ceramic arrow inside Act 01:
 *  1) Primary glossy crimson ceramic arrow body (ExtrudeGeometry + clearcoat PBR)
 *  2) Deep oxblood stepped architectural backing plate (physical depth & contrast)
 *  3) Recessed brushed warm-brass spine inlay (metallic specular accent)
 *  4) Glazed warm-ivory ceramic tail node (ties into surrounding mosaic palette)
 *  5) Soft grounded contact shadow plane beneath + invisible raycast proxy box
 */
export function buildNarrativeArrow3D(params: {
  ceramicBump: THREE.Texture;
}): NarrativeArrow3DHandle {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  root.name = 'narrative-entry-arrow-3d';
  root.position.set(
    NARRATIVE_ARROW_BASE_POS.x,
    NARRATIVE_ARROW_BASE_POS.y,
    NARRATIVE_ARROW_BASE_POS.z
  );

  // Inner animated sculpture group so base position & responsive scale stay cleanly decoupled
  const sculpture = new THREE.Group();
  root.add(sculpture);

  // Part 1: Primary glazed crimson ceramic arrow body
  const primaryGeo = track(createArrowExtrudeGeometry(0.84, 0.24, 0.052, 0.038));
  const primaryMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xd6221c,
      emissive: 0x7a0d0b,
      emissiveIntensity: 0.12,
      roughness: 0.11,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      bumpMap: params.ceramicBump,
      bumpScale: 0.014,
    })
  );
  const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat);
  primaryMesh.castShadow = true;
  primaryMesh.receiveShadow = true;
  sculpture.add(primaryMesh);

  // Part 2: Deep oxblood architectural backing plate (layered thickness)
  const backplateGeo = track(createArrowExtrudeGeometry(0.88, 0.14, 0.03, 0.022));
  const backplateMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x6e0e0d,
      roughness: 0.42,
      metalness: 0.12,
    })
  );
  const backplateMesh = new THREE.Mesh(backplateGeo, backplateMat);
  backplateMesh.position.set(-0.02, -0.02, -0.11);
  sculpture.add(backplateMesh);

  // Part 3: Recessed brushed warm-champagne brass inlay bar along the arrow shaft
  const spineGeo = track(new THREE.BoxGeometry(1.02, 0.072, 0.045));
  const spineMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf1d59c,
      roughness: 0.26,
      metalness: 0.78,
    })
  );
  const spineMesh = new THREE.Mesh(spineGeo, spineMat);
  spineMesh.position.set(-0.2, 0, 0.155);
  sculpture.add(spineMesh);

  // Part 4: Sculpted deep-oxblood ceramic end-collar framing the shaft tail
  const tailGeo = track(new THREE.BoxGeometry(0.11, 0.37, 0.27));
  const tailMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x8d1513,
      roughness: 0.18,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    })
  );
  const tailMesh = new THREE.Mesh(tailGeo, tailMat);
  tailMesh.position.set(-1.02, 0, -0.01);
  sculpture.add(tailMesh);

  // Part 5: Soft contact shadow disc grounded beneath the floating sculpture
  const shadowTex = track(createRadialContactShadowTexture());
  const shadowGeo = track(new THREE.PlaneGeometry(2.75, 0.72));
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    })
  );
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.set(0, -0.86, -0.2);
  shadowMesh.rotation.x = -Math.PI * 0.44;
  root.add(shadowMesh);

  // Simplified invisible raycast collision proxy for effortless hover/click picking
  const proxyGeo = track(new THREE.BoxGeometry(3.1, 1.75, 0.95));
  const proxyMat = track(new THREE.MeshBasicMaterial({ visible: false }));
  const hitProxy = new THREE.Mesh(proxyGeo, proxyMat);
  hitProxy.name = 'narrative-entry-arrow-hit-proxy';
  sculpture.add(hitProxy);

  let hoverState = 0;
  let responsiveScale = 1;

  const update = (
    time: number,
    dt: number,
    targetHover: number,
    reducedMotion: boolean,
    visibility = 1
  ) => {
    const v = Math.max(0, Math.min(1, visibility));
    if (v <= 0.012) {
      root.visible = false;
      hoverState = 0;
      return;
    }

    root.visible = true;
    const eased = 1 - Math.pow(1 - v, 3);
    const k = computeArrowHoverKinematics({
      currentHover: hoverState,
      targetHover: v > 0.5 ? targetHover : 0,
      time,
      dt,
      reducedMotion,
    });
    hoverState = k.hover;

    const exitProgress = 1 - eased;
    const scaleFactor = Math.max(0.001, eased * k.scale * responsiveScale);

    sculpture.position.set(
      k.offsetX + exitProgress * 0.72,
      k.offsetY - exitProgress * 0.14,
      k.offsetZ + exitProgress * 0.45
    );
    sculpture.rotation.set(k.rotX, k.rotY + exitProgress * 0.18, k.rotZ);
    sculpture.scale.setScalar(scaleFactor);
    primaryMat.emissiveIntensity = k.emissiveIntensity * eased;

    shadowMesh.scale.setScalar(
      Math.max(0.001, (1 - k.hover * 0.08) * responsiveScale * eased)
    );
    shadowMat.opacity = (0.65 - k.hover * 0.14) * eased;
  };

  const setResponsiveScale = (scale: number) => {
    responsiveScale = Math.max(0.55, Math.min(1.15, scale));
  };

  const dispose = () => {
    for (const d of disposables) {
      d.dispose();
    }
  };

  return {
    root,
    hitProxy,
    update,
    setResponsiveScale,
    dispose,
  };
}
