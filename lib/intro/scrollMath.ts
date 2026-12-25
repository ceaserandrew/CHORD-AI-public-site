import {
  INTRO_ACTS_CONFIG,
  MAX_INTRO_PROGRESS,
  TOTAL_INTRO_ACTS,
  type RgbTuple,
} from './actsConfig';

export type { RgbTuple };

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Maps browser scrollY to continuous Intro progress in [0, TOTAL_INTRO_ACTS - 1].
 */
export function mapScrollToProgress(
  scrollY: number,
  maxScrollableHeight: number,
  maxProgress: number = MAX_INTRO_PROGRESS
): number {
  if (maxScrollableHeight <= 0) return 0;
  return clamp((scrollY / maxScrollableHeight) * maxProgress, 0, maxProgress);
}

/**
 * Inverse mapping: converts a target act index into an exact scrollY position
 * positioned at the ideal reading center of that act.
 */
export function mapActToScrollY(
  actIndex: number,
  maxScrollableHeight: number,
  maxProgress: number = MAX_INTRO_PROGRESS
): number {
  if (maxScrollableHeight <= 0) return 0;
  const clampedAct = clamp(actIndex, 0, maxProgress);
  return (clampedAct / maxProgress) * maxScrollableHeight;
}

/**
 * Frame-rate independent exponential spring damping for buttery scroll scrubbing.
 */
export function dampProgress(
  current: number,
  target: number,
  deltaSeconds: number,
  lambda: number = 8.5
): number {
  const dt = clamp(deltaSeconds, 0, 0.1);
  const factor = 1 - Math.exp(-lambda * dt);
  return current + (target - current) * factor;
}

/**
 * Non-linear S-curve reading plateau inside each act transition u in [0, 1].
 *
 * - [0.00 -> 0.24]: crisp metamorphosis entry
 * - [0.24 -> 0.74]: gentle slowed breathing plateau so readers absorb typography & voice
 * - [0.74 -> 1.00]: smooth acceleration into the next metamorphosis
 *
 * Strictly monotonic on [0, 1] with f(0) = 0 and f(1) = 1.
 */
export function computePlateauProgress(localU: number): number {
  const u = clamp(localU, 0, 1);
  // Blend linear progression with a cubic sine-flattened plateau around u = 0.5
  const wave = u - (0.38 / (2 * Math.PI)) * Math.sin(2 * Math.PI * u);
  // Subtle emphasis near boundaries while guaranteeing monotonicity (derivative >= 0.62)
  return clamp(wave, 0, 1);
}

/**
 * Computes Act 05 "skipping record" 3-beat harmonic stutter offset (Let It Happen homage).
 * Active strictly within p in [4.02, 4.24] and disabled under prefers-reduced-motion.
 */
export interface StutterState {
  active: boolean;
  phaseOffset: number;
  desaturate: number;
  beatIndex: number;
}

export function computeStutterPhase(
  progress: number,
  reducedMotion: boolean
): StutterState {
  if (reducedMotion || progress < 4.02 || progress > 4.24) {
    return { active: false, phaseOffset: 0, desaturate: 0, beatIndex: 0 };
  }

  const normalized = (progress - 4.02) / (4.24 - 4.02); // [0, 1]
  const beatFloat = normalized * 3;
  const beatIndex = Math.min(2, Math.floor(beatFloat));
  const beatFrac = beatFloat - beatIndex;
  const pulse = Math.sin(beatFrac * Math.PI);

  return {
    active: true,
    phaseOffset: -0.055 * pulse,
    desaturate: clamp((beatIndex + 1) / 3, 0, 1),
    beatIndex,
  };
}

export interface BlendedActState {
  actA: number;
  actB: number;
  blend: number;
  nearestAct: number;
  localOffset: number;
  bgColor: RgbTuple;
  accentColor: RgbTuple;
  scrimColor: RgbTuple;
  scrimOpacity: number;
  /** 0 = dark background (use light ink), 1 = light background (use dark ink) */
  lightnessFactor: number;
  uiTone: 'light' | 'dark';
}

function lerpRgb(a: RgbTuple, b: RgbTuple, t: number): RgbTuple {
  return {
    r: Math.round(lerp(a.r, b.r, t)),
    g: Math.round(lerp(a.g, b.g, t)),
    b: Math.round(lerp(a.b, b.b, t)),
  };
}

export function rgbToCss(c: RgbTuple, alpha?: number): string {
  if (alpha === undefined) {
    return `rgb(${c.r}, ${c.g}, ${c.b})`;
  }
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${clamp(alpha, 0, 1).toFixed(3)})`;
}

/**
 * Interpolates theme colors, UI tone, and active typography slot for any continuous progress.
 */
export function interpolateActTheme(progress: number): BlendedActState {
  const p = clamp(progress, 0, MAX_INTRO_PROGRESS);
  const actA = Math.min(TOTAL_INTRO_ACTS - 1, Math.floor(p));
  const actB = Math.min(TOTAL_INTRO_ACTS - 1, actA + 1);
  const rawFrac = p - actA;
  const blend = smoothstep(0.22, 0.78, rawFrac);

  const specA = INTRO_ACTS_CONFIG[actA];
  const specB = INTRO_ACTS_CONFIG[actB];

  const bgColor = lerpRgb(specA.bgColor, specB.bgColor, blend);
  const accentColor = lerpRgb(specA.accentColor, specB.accentColor, blend);
  const scrimColor = lerpRgb(specA.scrimColor, specB.scrimColor, blend);
  const scrimOpacity = lerp(specA.scrimOpacity, specB.scrimOpacity, blend);

  const lA = specA.tone === 'light' ? 1 : 0;
  const lB = specB.tone === 'light' ? 1 : 0;
  const lightnessFactor = lerp(lA, lB, blend);

  const nearestAct = clamp(Math.round(p), 0, MAX_INTRO_PROGRESS);
  const localOffset = p - nearestAct; // [-0.5, 0.5] around act focus

  return {
    actA,
    actB,
    blend,
    nearestAct,
    localOffset,
    bgColor,
    accentColor,
    scrimColor,
    scrimOpacity,
    lightnessFactor,
    uiTone: lightnessFactor >= 0.5 ? 'light' : 'dark',
  };
}

/**
 * Computes slogan readability opacity around the nearest act center.
 * Keeps typography crisp during the plateau [-0.30, +0.30] and fades gracefully at transition seams.
 */
export function computeSloganVisibility(localOffset: number): {
  opacity: number;
  translateY: number;
} {
  const dist = Math.abs(localOffset);
  const opacity = 1 - smoothstep(0.28, 0.46, dist);
  const translateY = clamp(localOffset * -32, -24, 24);
  return { opacity, translateY };
}

/**
 * Pure gating rule deciding whether voice narration should fire for the current act.
 * Prevents audio spam during fast scrolling.
 */
export function shouldTriggerVoiceDwell(params: {
  voiceEnabled: boolean;
  localOffset: number;
  velocity: number;
  nearestAct: number;
  lastSpokenAct: number | null;
  dwellMs: number;
  minDwellMs?: number;
  maxVelocity?: number;
}): boolean {
  const minDwellMs = params.minDwellMs ?? 220;
  const maxVelocity = params.maxVelocity ?? 0.42;

  if (!params.voiceEnabled) return false;
  if (params.nearestAct === params.lastSpokenAct) return false;
  if (Math.abs(params.localOffset) > 0.34) return false;
  if (params.velocity > maxVelocity) return false;
  if (params.dwellMs < minDwellMs) return false;
  return true;
}
