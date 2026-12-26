import { INTRO_ACTS_CONFIG, MAX_INTRO_PROGRESS } from '../actsConfig';

export const ACT_Z_SPACING = 24;
export const CAMERA_LEAD_Z = 14.5;
export const ACTIVE_ZONE_RADIUS = 42;

export type SkyRgb = readonly [number, number, number];

export interface CameraRigState {
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  focalZ: number;
  skyRgb: SkyRgb;
  fogNear: number;
  fogFar: number;
  portalClearAlpha: number;
}

const ZONE_SKY_COLORS: readonly SkyRgb[] = [
  [250, 246, 238], // Act 01: Warm Sunlit Ivory
  [248, 245, 236], // Act 02: Warm Ceramic Daylight
  [252, 249, 238], // Act 03: Sunlit Wildflower Cream
  [235, 249, 246], // Act 04: Mint Fern Daylight
  [238, 249, 242], // Act 05: Sunlit Emerald Sky
  [234, 248, 248], // Act 06: Dewdrop Morning Aqua
  [252, 247, 234], // Act 07: Golden Sunflower Ivory
  [251, 246, 237], // Act 08: Lacquer Gallery Ivory
  [239, 249, 249], // Act 09: River Delta Daylight
  [238, 248, 250], // Act 10: Turquoise Ripple Mist
  [249, 248, 244], // Act 11: Clearing Daylight
  [250, 249, 246], // Act 12: Editorial Portal (#FAF9F6)
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Returns the canonical world-space Z coordinate for a given 0-based act index.
 */
export function getActWorldZ(actIndex: number): number {
  return actIndex === 0 ? 0 : -actIndex * ACT_Z_SPACING;
}

/**
 * Determines whether a 3D zone centered at `zoneZ` should be visible for a given camera Z.
 * Keeps active geometry strictly around the camera for silky 60fps & fast software WebGL.
 */
export function isZoneVisibleForCamera(zoneZ: number, cameraZ: number): boolean {
  const delta = cameraZ - zoneZ;
  return delta > -16 && delta < ACTIVE_ZONE_RADIUS;
}

/**
 * Computes the opacity of a 3D world-space slogan mesh based on camera proximity.
 * Peaks cleanly at focal viewing distance (`CAMERA_LEAD_Z`) and fades before the camera passes through.
 */
export function computeWorldSloganOpacity(
  actIndex: number,
  progress: number
): number {
  if (actIndex >= INTRO_ACTS_CONFIG.length - 1) return 0; // Act 12 uses crisp native HTML portal
  const dist = Math.abs(progress - actIndex);
  if (dist >= 0.72) return 0;
  return 1 - smoothstep(0.28, 0.72, dist);
}

/**
 * Computes the continuous 3D camera position, look-at target, sunlit sky/fog palette,
 * and Act 12 editorial clearing factor along the 12-act Z-flight corridor.
 */
export function computeCameraRig(params: {
  progress: number;
  pointerNormX: number;
  pointerNormY: number;
  time: number;
  reducedMotion: boolean;
}): CameraRigState {
  const progress = clamp(params.progress, 0, MAX_INTRO_PROGRESS);
  const focalZ = -progress * ACT_Z_SPACING;

  const lowerIdx = Math.floor(progress);
  const upperIdx = Math.min(ZONE_SKY_COLORS.length - 1, lowerIdx + 1);
  const frac = progress - lowerIdx;
  const blend = frac * frac * (3 - 2 * frac);

  const c0 = ZONE_SKY_COLORS[lowerIdx];
  const c1 = ZONE_SKY_COLORS[upperIdx];
  const skyRgb: SkyRgb = [
    Math.round(lerp(c0[0], c1[0], blend)),
    Math.round(lerp(c0[1], c1[1], blend)),
    Math.round(lerp(c0[2], c1[2], blend)),
  ];

  // Subtle organic camera glide along the corridor + responsive 3D mouse orbit parallax
  const motionScale = params.reducedMotion ? 0 : 1;
  const px = clamp(params.pointerNormX, -1, 1) * motionScale;
  const py = clamp(params.pointerNormY, -1, 1) * motionScale;

  // Gentle scenic S-curve drift between acts while staying centered at each act peak
  const actPhase = progress * Math.PI * 2;
  const driftX = Math.sin(progress * Math.PI) * 0.45 * motionScale;
  const driftY = Math.sin(actPhase) * 0.14 * motionScale;
  const breatheY = Math.sin(params.time * 0.65) * 0.08 * motionScale;

  const camX = driftX + px * 1.65;
  const camY = 0.55 + driftY + breatheY - py * 0.78;
  const camZ = focalZ + CAMERA_LEAD_Z;

  // Look slightly ahead into the act's focal plane so foreground objects shift dramatically in 3D parallax
  const lookX = driftX * 0.35 - px * 0.35;
  const lookY = 0.25 + py * 0.22;
  const lookZ = focalZ - 1.5;

  // Smooth fade into pure #FAF9F6 Editorial Portal during Act 11 -> Act 12
  const portalClearAlpha = smoothstep(10.35, 10.92, progress);

  return {
    cameraPos: [
      camX === 0 ? 0 : camX,
      camY === 0 ? 0 : camY,
      camZ,
    ],
    lookAt: [
      lookX === 0 ? 0 : lookX,
      lookY === 0 ? 0 : lookY,
      lookZ,
    ],
    focalZ,
    skyRgb,
    fogNear: 19,
    fogFar: 32,
    portalClearAlpha,
  };
}
