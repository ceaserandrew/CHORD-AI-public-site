import { clamp, lerp, smoothstep } from './scrollMath';

export type IntroPlateId =
  | 'mosaic'
  | 'flowers'
  | 'ferns'
  | 'spirals'
  | 'hexagons'
  | 'ripples';

export interface IntroPlateSpec {
  id: IntroPlateId;
  label: string;
  /** Primary act indices (0-based) represented by this vivid scenic plate */
  acts: readonly number[];
  /** Base scale to provide smooth parallax bleed with zero exposed edges */
  baseScale: number;
}

export const INTRO_PLATES: readonly IntroPlateSpec[] = [
  {
    id: 'mosaic',
    label: 'Vivid polished 3D colorful glazed ceramic mosaic tiles',
    acts: [0, 1],
    baseScale: 1.05,
  },
  {
    id: 'flowers',
    label: 'Bright multi-layered hand-drawn wildflowers and emerald leaves',
    acts: [2],
    baseScale: 1.05,
  },
  {
    id: 'ferns',
    label: 'Sunlit coiled hand-drawn fern fractals, branching canopy, and glossy dewdrops',
    acts: [3, 4, 5],
    baseScale: 1.05,
  },
  {
    id: 'spirals',
    label: 'Hand-drawn Fibonacci sunflowers, Romanesco spirals, and nautilus shells',
    acts: [6],
    baseScale: 1.05,
  },
  {
    id: 'hexagons',
    label: 'Glossy polished 3D hexagonal columns with hand-drawn honeycombs and river deltas',
    acts: [7, 8],
    baseScale: 1.05,
  },
  {
    id: 'ripples',
    label: 'Sunlit turquoise water ripples crystallizing back into polished mosaic tiles',
    acts: [9, 10],
    baseScale: 1.05,
  },
] as const;

export interface PlateFrameTransform {
  id: IntroPlateId;
  opacity: number;
  scale: number;
  rotateDeg: number;
  translateXPercent: number;
  translateYPercent: number;
  visible: boolean;
}

export interface ForegroundLayerTransform {
  id: IntroPlateId;
  opacity: number;
  /** Horizontal parting split in percent (left wing shifts -partX, right wing shifts +partX) */
  partXPercent: number;
  /** Vertical lift/drop in percent */
  offsetYPercent: number;
  /** Camera dolly-through scale as user pushes past foreground layer */
  scale: number;
  /** Stronger pointer parallax than background for authentic 3D depth separation */
  parallaxXPercent: number;
  parallaxYPercent: number;
  visible: boolean;
}

export interface PlateChoreographyInput {
  /** Effective act progress in [0, 11] */
  progress: number;
  /** Normalized pointer X in [-1, 1] */
  pointerNormX: number;
  /** Normalized pointer Y in [-1, 1] */
  pointerNormY: number;
  /** Live voice energy in [0, 1] */
  voiceEnergy: number;
  /** Act 05 stutter pulse in [0, 1] */
  stutterDesaturate: number;
  reducedMotion: boolean;
}

function windowWeight(p: number, enterStart: number, enterEnd: number, exitStart: number, exitEnd: number): number {
  const enter = enterStart === enterEnd ? 1 : smoothstep(enterStart, enterEnd, p);
  const exit = smoothstep(exitStart, exitEnd, p);
  return clamp(enter * (1 - exit), 0, 1);
}

/**
 * Computes deterministic, continuous GPU-composited transforms for the 6 vivid
 * text-free Layer Z-1 scenic plates across all 12 acts.
 */
export function computePlateTransforms(
  input: PlateChoreographyInput
): PlateFrameTransform[] {
  const p = clamp(input.progress, 0, 11);
  const px = input.reducedMotion ? 0 : clamp(input.pointerNormX, -1, 1);
  const py = input.reducedMotion ? 0 : clamp(input.pointerNormY, -1, 1);
  const negPx = px === 0 ? 0 : -px;
  const negPy = py === 0 ? 0 : -py;
  const ve = input.reducedMotion ? 0 : clamp(input.voiceEnergy, 0, 1);
  const stutter = input.reducedMotion ? 0 : clamp(input.stutterDesaturate, 0, 1);

  const results: PlateFrameTransform[] = [];

  // 0: Mosaic Tiles (Act 01 [0] -> Act 02 [1], parts into Flowers 1.25 -> 1.88)
  {
    const spec = INTRO_PLATES[0];
    const exit = smoothstep(1.25, 1.88, p);
    const passage = smoothstep(0.25, 1.15, p);
    const opacity = 1 - exit;
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + passage * 0.08 + exit * 0.16 + ve * 0.014,
      rotateDeg: input.reducedMotion ? 0 : passage * 1.4 + exit * 2.2,
      translateXPercent: negPx * 1.0,
      translateYPercent: negPy * 0.9,
      visible: opacity > 0.005,
    });
  }

  // 1: Flower Garden (enters 1.25 -> 1.88, peaks Act 03 [2], exits 2.35 -> 2.92)
  {
    const spec = INTRO_PLATES[1];
    const opacity = windowWeight(p, 1.25, 1.88, 2.35, 2.92);
    const enter = smoothstep(1.25, 1.88, p);
    const exit = smoothstep(2.35, 2.92, p);
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + lerp(-0.04, 0.04, enter) + exit * 0.15 + ve * 0.016,
      rotateDeg: input.reducedMotion ? 0 : lerp(-1.2, 0.6, enter),
      translateXPercent: negPx * 1.1,
      translateYPercent: negPy * 1.0,
      visible: opacity > 0.005,
    });
  }

  // 2: Fern Fractals, Branching Canopy & Dewdrops (Act 04 [3], Act 05 [4], Act 06 [5])
  {
    const spec = INTRO_PLATES[2];
    const opacity = windowWeight(p, 2.35, 2.92, 5.3, 5.92);
    const drift = smoothstep(3.0, 5.4, p);
    const exit = smoothstep(5.3, 5.92, p);
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + drift * 0.12 + exit * 0.14 + stutter * 0.03 + ve * 0.015,
      rotateDeg: input.reducedMotion ? 0 : lerp(-1.0, 1.4, drift),
      translateXPercent: negPx * 1.1,
      translateYPercent: negPy * 1.0,
      visible: opacity > 0.005,
    });
  }

  // 3: Natural Spirals (Act 07 [6])
  {
    const spec = INTRO_PLATES[3];
    const opacity = windowWeight(p, 5.3, 5.92, 6.35, 6.92);
    const enter = smoothstep(5.3, 5.92, p);
    const exit = smoothstep(6.35, 6.92, p);
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + lerp(-0.04, 0.05, enter) + exit * 0.14 + ve * 0.014,
      rotateDeg: input.reducedMotion ? 0 : lerp(-1.8, 1.8, smoothstep(5.5, 6.8, p)),
      translateXPercent: negPx * 1.0,
      translateYPercent: negPy * 0.9,
      visible: opacity > 0.005,
    });
  }

  // 4: Hexagonal Columns & River Deltas (Act 08 [7] & Act 09 [8])
  {
    const spec = INTRO_PLATES[4];
    const opacity = windowWeight(p, 6.35, 6.92, 8.32, 8.92);
    const rise = smoothstep(7.0, 8.4, p);
    const exit = smoothstep(8.32, 8.92, p);
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + rise * 0.09 + exit * 0.14 + ve * 0.015,
      rotateDeg: input.reducedMotion ? 0 : lerp(0.6, -0.8, rise),
      translateXPercent: negPx * 1.0,
      translateYPercent: negPy * 0.85,
      visible: opacity > 0.005,
    });
  }

  // 5: Water Ripples -> Mosaic Echo (Act 10 [9] & Act 11 [10], dissolves cleanly before Act 12 [11])
  {
    const spec = INTRO_PLATES[5];
    const enter = smoothstep(8.32, 8.92, p);
    const clear = smoothstep(9.75, 10.68, p);
    const opacity = clamp(enter * (1 - clear), 0, 1);
    results.push({
      id: spec.id,
      opacity,
      scale: spec.baseScale + smoothstep(9.0, 10.5, p) * 0.14 + ve * 0.014,
      rotateDeg: input.reducedMotion ? 0 : lerp(-1.0, 1.2, smoothstep(9.0, 10.5, p)),
      translateXPercent: negPx * 1.0,
      translateYPercent: negPy * 0.9,
      visible: opacity > 0.005,
    });
  }

  return results;
}

/**
 * Computes Layer Z+1 foreground 3D occlusion stage transforms (rendered physically IN FRONT
 * of the Anthropic Serif <h1> typography!).
 *
 * Each foreground world overlaps the typography edges for genuine 3D depth ("字在花丛后面"),
 * gently parts outward & scales past the camera as you dolly deeper into the scene, and uses
 * 2.6x stronger pointer parallax than the background plane.
 */
export function computeForegroundTransforms(
  input: PlateChoreographyInput
): ForegroundLayerTransform[] {
  const p = clamp(input.progress, 0, 11);
  const px = input.reducedMotion ? 0 : clamp(input.pointerNormX, -1, 1);
  const py = input.reducedMotion ? 0 : clamp(input.pointerNormY, -1, 1);
  const parX = px === 0 ? 0 : -px * 2.6;
  const parY = py === 0 ? 0 : -py * 2.0;
  const ve = input.reducedMotion ? 0 : clamp(input.voiceEnergy, 0, 1);

  const windows: readonly {
    id: IntroPlateId;
    enterStart: number;
    enterEnd: number;
    center: number;
    exitStart: number;
    exitEnd: number;
  }[] = [
    { id: 'mosaic', enterStart: 0, enterEnd: 0, center: 0.45, exitStart: 1.18, exitEnd: 1.82 },
    { id: 'flowers', enterStart: 1.28, enterEnd: 1.82, center: 2.0, exitStart: 2.38, exitEnd: 2.88 },
    { id: 'ferns', enterStart: 2.38, enterEnd: 2.9, center: 4.0, exitStart: 5.25, exitEnd: 5.85 },
    { id: 'spirals', enterStart: 5.32, enterEnd: 5.86, center: 6.0, exitStart: 6.36, exitEnd: 6.86 },
    { id: 'hexagons', enterStart: 6.38, enterEnd: 6.88, center: 7.35, exitStart: 8.28, exitEnd: 8.85 },
    { id: 'ripples', enterStart: 8.35, enterEnd: 8.88, center: 9.25, exitStart: 9.7, exitEnd: 10.55 },
  ];

  return windows.map((w) => {
    const opacity = windowWeight(p, w.enterStart, w.enterEnd, w.exitStart, w.exitEnd);
    const exitProgress = smoothstep(w.exitStart, w.exitEnd, p);
    const enterProgress = w.enterStart === w.enterEnd ? 1 : smoothstep(w.enterStart, w.enterEnd, p);
    const localAdvance = clamp((p - w.center) * 0.5, -0.5, 1);

    // At peak reading center, foreground flowers/tiles/columns richly frame & gently overlap the text;
    // as the user scrolls past the center, they gracefully part outward & dolly past the lens.
    const partXPercent = input.reducedMotion
      ? 0
      : Math.max(0, localAdvance) * 5.5 + exitProgress * 18;
    const offsetYPercent = input.reducedMotion
      ? 0
      : lerp(4, 0, enterProgress) + exitProgress * 12;
    const scale = input.reducedMotion
      ? 1
      : lerp(0.96, 1.0, enterProgress) + Math.max(0, localAdvance) * 0.05 + exitProgress * 0.16 + ve * 0.012;

    return {
      id: w.id,
      opacity,
      partXPercent: partXPercent === 0 ? 0 : partXPercent,
      offsetYPercent: offsetYPercent === 0 ? 0 : offsetYPercent,
      scale,
      parallaxXPercent: parX,
      parallaxYPercent: parY,
      visible: opacity > 0.005,
    };
  });
}
