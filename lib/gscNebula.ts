export type GscNebulaTone = 'ice' | 'azure' | 'white' | 'amber';

export interface GscNebulaParticle {
  /** Normalized horizontal coordinate in [-1.24, 1.24] */
  x: number;
  /** Base normalized vertical coordinate in [-0.72, 0.85] */
  y: number;
  /** Normalized depth in [-0.72, 0.78] (higher = closer to viewer) */
  z: number;
  /** Base radius in CSS pixels at nominal depth */
  radius: number;
  /** Base opacity in (0, 1] */
  alpha: number;
  /** Individual harmonic phase offset */
  phase: number;
  /** Individual gentle drift speed */
  speed: number;
  /** Sapphire-ice crest + luminous white + warm amber bokeh stars */
  tone: GscNebulaTone;
  /** Deep-field bokeh stars scattered beyond the main parabolic crest */
  isBokeh: boolean;
}

export interface GscNebulaRipple {
  /** Center X in CSS pixels relative to canvas */
  x: number;
  /** Center Y in CSS pixels relative to canvas */
  y: number;
  /** Creation time in seconds on the animation clock */
  startedAtSec: number;
  /** Peak strength in (0, 1.5] */
  strength: number;
}

export interface GscNebulaInteraction {
  /** Pointer X in CSS pixels (only used when pointerActive is true) */
  pointerPxX: number;
  /** Pointer Y in CSS pixels (only used when pointerActive is true) */
  pointerPxY: number;
  /** Smoothly damped normalized pointer presence in [0, 1] */
  pointerInfluence: number;
  /** Normalized pointer X in [-1, 1] for subtle ambient camera tilt */
  pointerNormX: number;
  /** Normalized pointer Y in [-1, 1] for subtle ambient camera tilt */
  pointerNormY: number;
  /** Horizontal 3D orbit yaw in radians, clamped to [-MAX_YAW_RAD, MAX_YAW_RAD] */
  yawRad: number;
  /** Vertical 3D orbit pitch in radians, clamped to [-MAX_PITCH_RAD, MAX_PITCH_RAD] */
  pitchRad: number;
  /** Vertical scroll progress in [0, 1] */
  scrollRatio: number;
  /** Active click/tap expanding ripple pulses */
  ripples: readonly GscNebulaRipple[];
}

export interface ProjectedGscNebulaPoint {
  sx: number;
  sy: number;
  radius: number;
  alpha: number;
  tone: GscNebulaTone;
  isBokeh: boolean;
  /** Highlight intensity in [0, 1] driven by cursor proximity or ripple crest */
  energy: number;
}

export const MAX_YAW_RAD = (28 * Math.PI) / 180;
export const MAX_PITCH_RAD = (16 * Math.PI) / 180;
export const RIPPLE_DURATION_SEC = 1.65;
export const RIPPLE_SPEED_PX = 420;
export const RIPPLE_BAND_PX = 76;
export const GRAVITY_RADIUS_PX = 220;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussianPair(rand: () => number): number {
  const u1 = Math.max(1e-6, rand());
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

export function clampOrbitAngle(value: number, maxAbsRad: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-maxAbsRad, Math.min(maxAbsRad, value));
}

/**
 * Generates the deterministic sapphire-ice-amber arched cosmic star-wave dome.
 */
export function createGscNebulaParticles(
  totalCount = 920,
  seed = 20260719
): GscNebulaParticle[] {
  const rand = mulberry32(seed);
  const particles: GscNebulaParticle[] = [];
  const crestCount = Math.floor(totalCount * 0.87);

  for (let i = 0; i < totalCount; i++) {
    const isCrest = i < crestCount;

    if (isCrest) {
      const xRaw = gaussianPair(rand) * 0.56;
      const x = Math.max(-1.22, Math.min(1.22, xRaw));

      // Iconic arched parabolic crest peaking gently above optical center
      const domeArch = -0.34 + 0.52 * x * x;
      const radialSpread =
        Math.abs(gaussianPair(rand)) * (0.14 + 0.16 * Math.abs(x));
      const crestRipple = Math.sin(x * 6.5) * 0.035;
      const y = domeArch + radialSpread + crestRipple;

      const z = Math.max(-0.72, Math.min(0.78, gaussianPair(rand) * 0.36));
      const coreProximity = Math.exp(
        -(x * x * 3.8 + Math.pow(y + 0.22, 2) * 8.5)
      );

      const toneRoll = rand();
      let tone: GscNebulaTone = 'azure';
      if (coreProximity > 0.32 && toneRoll < 0.62) {
        tone = 'white';
      } else if (toneRoll < 0.36) {
        tone = 'ice';
      } else if (toneRoll > 0.955) {
        tone = 'amber';
      }

      const radius =
        0.62 +
        Math.pow(rand(), 2.15) * 2.15 +
        coreProximity * 0.78 +
        (tone === 'amber' ? 0.65 : 0);

      const alpha = Math.min(1, 0.28 + rand() * 0.54 + coreProximity * 0.34);

      particles.push({
        x,
        y,
        z,
        radius,
        alpha,
        phase: rand() * Math.PI * 2,
        speed: 0.35 + rand() * 0.65,
        tone,
        isBokeh: false,
      });
    } else {
      // Sparse deep-field bokeh stars around the perimeter and obsidian void
      const x = (rand() * 2 - 1) * 1.18;
      const y = (rand() * 2 - 1) * 0.78;
      const z = -0.25 + rand() * 1.0;
      const toneRoll = rand();
      const tone: GscNebulaTone =
        toneRoll < 0.28 ? 'amber' : toneRoll < 0.65 ? 'ice' : 'white';
      const isBokeh = rand() < 0.4;

      particles.push({
        x,
        y,
        z,
        radius: isBokeh ? 2.25 + rand() * 3.5 : 0.75 + rand() * 1.45,
        alpha: isBokeh ? 0.36 + rand() * 0.44 : 0.24 + rand() * 0.46,
        phase: rand() * Math.PI * 2,
        speed: 0.2 + rand() * 0.45,
        tone,
        isBokeh,
      });
    }
  }

  return particles;
}

/**
 * Computes the radius and normalized amplitude of an expanding click ripple wave.
 * Returns null once the pulse has fully decayed.
 */
export function computeRippleEnvelope(
  ripple: GscNebulaRipple,
  timeSec: number
): { radiusPx: number; intensity: number; progress: number } | null {
  const age = timeSec - ripple.startedAtSec;
  if (age < 0 || age > RIPPLE_DURATION_SEC) return null;

  const progress = age / RIPPLE_DURATION_SEC;
  // Ease-out expansion so initial impact feels crisp and tail glides smoothly
  const easedProgress = 1 - Math.pow(1 - progress, 1.45);
  const radiusPx = 18 + easedProgress * RIPPLE_SPEED_PX * RIPPLE_DURATION_SEC;
  const fade = Math.pow(1 - progress, 1.65);

  return {
    radiusPx,
    intensity: fade * ripple.strength,
    progress,
  };
}

/**
 * Projects a 3D nebula particle with:
 * 1) 3D drag yaw/pitch micro-rotation around the dome center,
 * 2) smooth cursor gravity perturbation + subtle orbital swirl,
 * 3) expanding radial shockwave ripples from click/tap pulses.
 */
export function projectInteractiveNebulaParticle(
  particle: GscNebulaParticle,
  timeSec: number,
  interaction: GscNebulaInteraction,
  width: number,
  height: number
): ProjectedGscNebulaPoint {
  const pxNorm = clampUnit(interaction.pointerNormX);
  const pyNorm = clampUnit(interaction.pointerNormY);
  const clampedScroll = Math.max(
    0,
    Math.min(1, Number.isFinite(interaction.scrollRatio) ? interaction.scrollRatio : 0)
  );
  const yaw = clampOrbitAngle(interaction.yawRad, MAX_YAW_RAD);
  const pitch = clampOrbitAngle(interaction.pitchRad, MAX_PITCH_RAD);

  // Organic breathing motion along the arched crest
  const waveY =
    Math.sin(timeSec * 0.55 * particle.speed + particle.x * 3.2 + particle.phase) *
    0.018;
  const waveX =
    Math.cos(timeSec * 0.38 * particle.speed + particle.z * 2.4 + particle.phase) *
    0.01;

  const baseX = particle.x + waveX;
  const baseY = particle.y + waveY;
  const baseZ = particle.z;

  // 1) 3D Yaw (around Y axis) and Pitch (around X axis) micro-orbit rotation
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const rotX1 = baseX * cosY + baseZ * sinY;
  const rotZ1 = -baseX * sinY + baseZ * cosY;

  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const rotY2 = baseY * cosP - rotZ1 * sinP;
  const rotZ2 = baseY * sinP + rotZ1 * cosP;

  // Perspective camera projection
  const cameraZ = 2.18;
  const depth = Math.max(0.45, cameraZ - rotZ2 * 0.85);
  const perspective = 1.45 / depth;

  const depthFactor = (rotZ2 + 0.85) * 0.55;
  const x3d = rotX1 + pxNorm * 0.042 * depthFactor;
  const y3d =
    rotY2 + pyNorm * 0.028 * depthFactor - clampedScroll * 0.14 * depthFactor;

  let sx = width * 0.5 + x3d * width * 0.44 * perspective;
  let sy = height * 0.54 + y3d * height * 0.5 * perspective;
  let energy = 0;

  // 2) Cursor Gravity Perturbation (smooth spring attraction + subtle orbital swirl)
  const influence = Math.max(0, Math.min(1, interaction.pointerInfluence));
  if (influence > 0.005) {
    const dx = interaction.pointerPxX - sx;
    const dy = interaction.pointerPxY - sy;
    const distSq = dx * dx + dy * dy;
    const radiusSq = GRAVITY_RADIUS_PX * GRAVITY_RADIUS_PX;

    if (distSq < radiusSq && distSq > 1e-4) {
      const dist = Math.sqrt(distSq);
      const normDist = dist / GRAVITY_RADIUS_PX;
      const falloff = Math.pow(1 - normDist, 2.0) * influence;

      // Gentle radial attraction toward cursor (soft core prevents singularity collapse)
      const pullStrength = 34 * falloff * (0.45 + Math.min(0.9, perspective * 0.42));
      const invDist = 1 / dist;
      const dirX = dx * invDist;
      const dirY = dy * invDist;

      // Tangential orbital curl gives tactile cosmic fluidity
      const swirlStrength = 14 * falloff * (1 - normDist * 0.5);
      sx += dirX * pullStrength - dirY * swirlStrength;
      sy += dirY * pullStrength + dirX * swirlStrength;
      energy = Math.min(1, energy + falloff * 0.85);
    }
  }

  // 3) Expanding Click Ripple Pulses (radial wave push + luminance crest)
  for (let r = 0; r < interaction.ripples.length; r++) {
    const env = computeRippleEnvelope(interaction.ripples[r], timeSec);
    if (!env) continue;

    const dx = sx - interaction.ripples[r].x;
    const dy = sy - interaction.ripples[r].y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const deltaFromWave = Math.abs(dist - env.radiusPx);

    if (deltaFromWave < RIPPLE_BAND_PX) {
      const bandProfile = Math.cos((deltaFromWave / RIPPLE_BAND_PX) * Math.PI * 0.5);
      const waveFactor = bandProfile * bandProfile * env.intensity;
      const pushPx = 38 * waveFactor * (0.65 + perspective * 0.25);

      if (dist > 0.5) {
        sx += (dx / dist) * pushPx;
        sy += (dy / dist) * pushPx;
      } else {
        sx += Math.cos(particle.phase) * pushPx;
        sy += Math.sin(particle.phase) * pushPx;
      }

      energy = Math.min(1, energy + waveFactor * 1.15);
    }
  }

  const twinkle =
    0.82 + 0.18 * Math.sin(timeSec * (1.1 + particle.speed) + particle.phase);

  const radius = Math.max(
    0.45,
    particle.radius * (0.68 + perspective * 0.42) * (1 + energy * 0.36)
  );
  const alpha = Math.max(
    0.05,
    Math.min(1, particle.alpha * twinkle + energy * 0.48)
  );

  return {
    sx,
    sy,
    radius,
    alpha,
    tone: particle.tone,
    isBokeh: particle.isBokeh,
    energy,
  };
}
