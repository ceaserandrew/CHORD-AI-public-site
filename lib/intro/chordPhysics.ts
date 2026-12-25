export interface AgentClusterSpec {
  id: number;
  /** Normalized viewport center [0..1] */
  nx: number;
  ny: number;
  radius: number;
  orbitSpeed: number;
  nodeCount: number;
}

export interface ResonantChordState {
  id: number;
  fromCluster: number;
  toCluster: number;
  /** Current transverse displacement in pixels */
  displacement: number;
  /** Transverse velocity in px/s */
  velocity: number;
  /** Travelling light pulse progress [0..1] after a pluck, or -1 if idle */
  pulseProgress: number;
  /** Harmonic pitch index for optional audio overtone */
  harmonicIndex: number;
  /** Cooldown timer (seconds) preventing rapid double-pluck on a single swipe */
  cooldown: number;
}

export const AGENT_CLUSTERS: readonly AgentClusterSpec[] = [
  { id: 0, nx: 0.18, ny: 0.34, radius: 52, orbitSpeed: 0.38, nodeCount: 6 },
  { id: 1, nx: 0.38, ny: 0.22, radius: 44, orbitSpeed: -0.45, nodeCount: 5 },
  { id: 2, nx: 0.66, ny: 0.24, radius: 58, orbitSpeed: 0.32, nodeCount: 7 },
  { id: 3, nx: 0.84, ny: 0.44, radius: 48, orbitSpeed: -0.41, nodeCount: 6 },
  { id: 4, nx: 0.72, ny: 0.74, radius: 54, orbitSpeed: 0.36, nodeCount: 6 },
  { id: 5, nx: 0.26, ny: 0.72, radius: 50, orbitSpeed: -0.34, nodeCount: 5 },
] as const;

const CHORD_PAIRS: readonly [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [0, 2],
  [1, 4],
  [2, 5],
  [3, 5],
  [0, 4],
  [1, 3],
];

export function createInitialChords(): ResonantChordState[] {
  return CHORD_PAIRS.map(([fromCluster, toCluster], idx) => ({
    id: idx,
    fromCluster,
    toCluster,
    displacement: 0,
    velocity: 0,
    pulseProgress: -1,
    harmonicIndex: idx % 6,
    cooldown: 0,
  }));
}

/**
 * Shortest distance from point (px, py) to line segment (ax, ay)-(bx, by).
 */
export function pointToSegmentDistance(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) {
    return Math.hypot(px - ax, py - ay);
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  return Math.hypot(px - projX, py - projY);
}

/**
 * Applies a damped pluck impulse to a chord if the pointer sweeps close enough.
 * Returns true if the chord was newly plucked.
 */
export function tryPluckChord(
  chord: ResonantChordState,
  pointerX: number,
  pointerY: number,
  pointerSpeed: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  thresholdPx: number = 22
): boolean {
  if (chord.cooldown > 0 || pointerSpeed < 1.2) {
    return false;
  }

  const dist = pointToSegmentDistance(pointerX, pointerY, ax, ay, bx, by);
  if (dist > thresholdPx) {
    return false;
  }

  // Determine signed side of line for natural directional deflection
  const cross = (bx - ax) * (pointerY - ay) - (by - ay) * (pointerX - ax);
  const sign = cross >= 0 ? 1 : -1;
  const impulse = Math.min(460, 140 + pointerSpeed * 18) * sign;

  chord.velocity += impulse;
  chord.pulseProgress = 0;
  chord.cooldown = 0.26;
  return true;
}

/**
 * Sympathetic pluck triggered by voiceover energy spikes.
 */
export function exciteChordSympathetically(
  chord: ResonantChordState,
  energy: number
): void {
  if (energy <= 0.08) return;
  chord.velocity += (chord.id % 2 === 0 ? 1 : -1) * energy * 95;
  if (chord.pulseProgress < 0) {
    chord.pulseProgress = 0;
  }
}

/**
 * Advances damped harmonic oscillator physics for all chords.
 */
export function stepChords(
  chords: ResonantChordState[],
  deltaSeconds: number
): void {
  const dt = Math.min(0.05, Math.max(0, deltaSeconds));
  const stiffness = 190; // angular freq ~ 13.8 rad/s (~2.2Hz resonant string)
  const damping = 3.4;

  for (const chord of chords) {
    if (chord.cooldown > 0) {
      chord.cooldown = Math.max(0, chord.cooldown - dt);
    }

    const accel = -stiffness * chord.displacement - damping * chord.velocity;
    chord.velocity += accel * dt;
    chord.displacement += chord.velocity * dt;

    // Clamp extreme excursions and snap microscopic jitter to zero
    if (chord.displacement > 42) chord.displacement = 42;
    if (chord.displacement < -42) chord.displacement = -42;
    if (Math.abs(chord.displacement) < 0.02 && Math.abs(chord.velocity) < 0.05) {
      chord.displacement = 0;
      chord.velocity = 0;
    }

    if (chord.pulseProgress >= 0) {
      chord.pulseProgress += dt * 1.15;
      if (chord.pulseProgress > 1) {
        chord.pulseProgress = -1;
      }
    }
  }
}
