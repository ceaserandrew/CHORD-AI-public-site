export type NebulaHueTone = 'ice' | 'azure' | 'white' | 'amber';

export interface NebulaParticle {
  /** Normalized horizontal coordinate in [-1.25, 1.25] */
  x: number;
  /** Base normalized vertical coordinate in [-0.7, 0.85] */
  y: number;
  /** Normalized depth in [-0.7, 0.8] (higher = closer to viewer) */
  z: number;
  /** Base radius in CSS pixels at nominal depth */
  radius: number;
  /** Base opacity in (0, 1] */
  alpha: number;
  /** Individual harmonic phase offset */
  phase: number;
  /** Individual gentle drift speed */
  speed: number;
  /** Color tone matching sapphire-ice crest + rare warm bokeh stars */
  tone: NebulaHueTone;
  /** True for deep-field bokeh stars scattered beyond the main arc */
  isBokeh: boolean;
}

export interface ProjectedNebulaPoint {
  sx: number;
  sy: number;
  radius: number;
  alpha: number;
  tone: NebulaHueTone;
  isBokeh: boolean;
}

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

/**
 * Generates a deterministic cosmic particle wave dome inspired by luminous orbital starfields:
 * a dense arched crest peaking at top-center, tapering outward into deep obsidian stardust.
 */
export function createNebulaParticles(
  totalCount = 1480,
  seed = 20260401
): NebulaParticle[] {
  const rand = mulberry32(seed);
  const particles: NebulaParticle[] = [];
  const crestCount = Math.floor(totalCount * 0.88);

  for (let i = 0; i < totalCount; i++) {
    const isCrest = i < crestCount;

    if (isCrest) {
      // Spread across width with denser concentration toward center crest
      const xRaw = gaussianPair(rand) * 0.56;
      const x = Math.max(-1.22, Math.min(1.22, xRaw));

      // Parabolic arched horizon dome peaking slightly above center
      const domeArch = -0.34 + 0.52 * x * x;
      const radialSpread = Math.abs(gaussianPair(rand)) * (0.14 + 0.16 * Math.abs(x));
      const crestRipple = Math.sin(x * 6.5) * 0.035;
      const y = domeArch + radialSpread + crestRipple;

      const z = Math.max(-0.72, Math.min(0.78, gaussianPair(rand) * 0.34));
      const coreProximity = Math.exp(-(x * x * 3.8 + Math.pow(y + 0.22, 2) * 8.5));

      const toneRoll = rand();
      let tone: NebulaHueTone = 'azure';
      if (coreProximity > 0.32 && toneRoll < 0.62) {
        tone = 'white';
      } else if (toneRoll < 0.35) {
        tone = 'ice';
      } else if (toneRoll > 0.965) {
        tone = 'amber';
      }

      const radius =
        0.55 +
        Math.pow(rand(), 2.2) * 2.1 +
        coreProximity * 0.75 +
        (tone === 'amber' ? 0.65 : 0);

      const alpha = Math.min(
        1,
        0.24 + rand() * 0.56 + coreProximity * 0.35
      );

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
      // Sparse deep-field bokeh stars around the perimeter and dark void
      const x = (rand() * 2 - 1) * 1.18;
      const y = (rand() * 2 - 1) * 0.78;
      const z = -0.25 + rand() * 1.0;
      const toneRoll = rand();
      const tone: NebulaHueTone =
        toneRoll < 0.24 ? 'amber' : toneRoll < 0.62 ? 'ice' : 'white';
      const isBokeh = rand() < 0.38;

      particles.push({
        x,
        y,
        z,
        radius: isBokeh ? 2.2 + rand() * 3.6 : 0.7 + rand() * 1.4,
        alpha: isBokeh ? 0.35 + rand() * 0.45 : 0.22 + rand() * 0.48,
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
 * Projects a single 3D nebula particle to 2D canvas coordinates with damped pointer parallax,
 * gentle breathing wave motion, and vertical scroll parallax.
 */
export function projectNebulaParticle(
  particle: NebulaParticle,
  timeSec: number,
  pointerX: number,
  pointerY: number,
  scrollRatio: number,
  width: number,
  height: number
): ProjectedNebulaPoint {
  const px = clampUnit(pointerX);
  const py = clampUnit(pointerY);
  const clampedScroll = Math.max(0, Math.min(1, Number.isFinite(scrollRatio) ? scrollRatio : 0));

  // Subtle breathing wave along crest
  const waveY =
    Math.sin(timeSec * 0.55 * particle.speed + particle.x * 3.2 + particle.phase) *
    0.018;
  const waveX =
    Math.cos(timeSec * 0.38 * particle.speed + particle.z * 2.4 + particle.phase) *
    0.01;

  // Perspective camera distance
  const cameraZ = 2.15;
  const depth = Math.max(0.45, cameraZ - particle.z * 0.85);
  const perspective = 1.45 / depth;

  // Gentle mouse tilt and scroll drift scaled by depth
  const depthFactor = (particle.z + 0.85) * 0.55;
  const x3d = particle.x + waveX + px * 0.055 * depthFactor;
  const y3d =
    particle.y +
    waveY +
    py * 0.038 * depthFactor -
    clampedScroll * 0.14 * depthFactor;

  const sx = width * 0.5 + x3d * width * 0.44 * perspective;
  const sy = height * 0.54 + y3d * height * 0.5 * perspective;

  const twinkle =
    0.82 + 0.18 * Math.sin(timeSec * (1.1 + particle.speed) + particle.phase);

  const radius = Math.max(0.4, particle.radius * (0.68 + perspective * 0.42));
  const alpha = Math.max(0.05, Math.min(1, particle.alpha * twinkle));

  return {
    sx,
    sy,
    radius,
    alpha,
    tone: particle.tone,
    isBokeh: particle.isBokeh,
  };
}
