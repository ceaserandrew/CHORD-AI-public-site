export type GscStrataTier = 'session' | 'project' | 'org';

export type StrataSpectralTone = 'white' | 'opal' | 'ice' | 'amber';

export interface StrataSpeck {
  tier: GscStrataTier;
  baseAngle: number;
  radialOffset: number;
  verticalJitter: number;
  angularSpeed: number;
  radius: number;
  alpha: number;
  phase: number;
  tone: StrataSpectralTone;
}

export interface GscOrbitalNode {
  id: string;
  tier: GscStrataTier;
  uri: string;
  rev: number;
  label: string;
  status: 'verified' | 'active' | 'pinned';
  angle: number;
  parentId?: string;
}

export interface ProjectedStrataPoint {
  sx: number;
  sy: number;
  depth: number;
  scale: number;
  alpha: number;
}

export interface ProjectedOrbitalNode extends GscOrbitalNode {
  sx: number;
  sy: number;
  depth: number;
}

function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export const TIER_ORBIT_SPEC: Record<
  GscStrataTier,
  {
    radiusFraction: number;
    baseElevation: number;
    scrollSpread: number;
    angularRate: number;
  }
> = {
  session: {
    radiusFraction: 0.165,
    baseElevation: -0.048,
    scrollSpread: -0.145,
    angularRate: 0.095,
  },
  project: {
    radiusFraction: 0.285,
    baseElevation: 0.0,
    scrollSpread: 0.0,
    angularRate: -0.052,
  },
  org: {
    radiusFraction: 0.415,
    baseElevation: 0.056,
    scrollSpread: 0.16,
    angularRate: 0.026,
  },
};

export const GSC_ORBITAL_NODES: readonly GscOrbitalNode[] = [
  // Organization outer archival halo
  {
    id: 'org-grammar',
    tier: 'org',
    uri: 'gsc://org/chord/shared-grammar',
    rev: 19,
    label: 'Shared Schema Grammar',
    status: 'verified',
    angle: 0.42,
  },
  {
    id: 'org-policy',
    tier: 'org',
    uri: 'gsc://org/chord/eval-invariants',
    rev: 14,
    label: 'Evaluation Invariants',
    status: 'verified',
    angle: 2.38,
  },
  {
    id: 'org-lineage',
    tier: 'org',
    uri: 'gsc://org/chord/provenance-ledger',
    rev: 31,
    label: 'Provenance Ledger',
    status: 'verified',
    angle: 4.55,
  },
  // Project middle luminous stratum
  {
    id: 'proj-core',
    tier: 'project',
    uri: 'gsc://project/thylas-core/invariants',
    rev: 42,
    label: 'Thylas Core Invariants',
    status: 'verified',
    angle: 0.58,
    parentId: 'org-grammar',
  },
  {
    id: 'proj-schema',
    tier: 'project',
    uri: 'gsc://project/thylas-core/schema-v4',
    rev: 38,
    label: 'Typed Graph Schema',
    status: 'verified',
    angle: 2.15,
    parentId: 'org-policy',
  },
  {
    id: 'proj-wam',
    tier: 'project',
    uri: 'gsc://project/wam-router/constraints',
    rev: 27,
    label: 'Parallel Branch Constraints',
    status: 'pinned',
    angle: 3.68,
    parentId: 'org-policy',
  },
  {
    id: 'proj-audit',
    tier: 'project',
    uri: 'gsc://project/thylas-core/release-gate',
    rev: 41,
    label: 'Human Verification Gate',
    status: 'verified',
    angle: 5.02,
    parentId: 'org-lineage',
  },
  // Session inner live stratum
  {
    id: 'sess-thread',
    tier: 'session',
    uri: 'gsc://session/live-thread/hypothesis',
    rev: 7,
    label: 'Active Migration Diff',
    status: 'active',
    angle: 0.85,
    parentId: 'proj-core',
  },
  {
    id: 'sess-eval',
    tier: 'session',
    uri: 'gsc://session/live-thread/trace',
    rev: 5,
    label: 'Verification Trace',
    status: 'active',
    angle: 2.85,
    parentId: 'proj-schema',
  },
  {
    id: 'sess-draft',
    tier: 'session',
    uri: 'gsc://session/live-thread/proposal',
    rev: 9,
    label: 'Scoped Context Patch',
    status: 'active',
    angle: 4.92,
    parentId: 'proj-audit',
  },
];

export function createStrataSpecks(
  count = 960,
  seed = 20260606
): StrataSpeck[] {
  const rand = mulberry32(seed);
  const specks: StrataSpeck[] = [];
  const tiers: readonly GscStrataTier[] = ['session', 'project', 'org'];

  for (let i = 0; i < count; i++) {
    const r = rand();
    const tier: GscStrataTier =
      r < 0.24 ? tiers[0] : r < 0.62 ? tiers[1] : tiers[2];

    const toneRoll = rand();
    let tone: StrataSpectralTone;
    if (tier === 'session') {
      tone = toneRoll < 0.5 ? 'white' : toneRoll < 0.86 ? 'ice' : 'opal';
    } else if (tier === 'project') {
      tone = toneRoll < 0.44 ? 'opal' : toneRoll < 0.8 ? 'ice' : 'white';
    } else {
      tone =
        toneRoll < 0.48
          ? 'ice'
          : toneRoll < 0.78
            ? 'white'
            : toneRoll < 0.92
              ? 'opal'
              : 'amber';
    }

    const spread = tier === 'org' ? 0.036 : tier === 'project' ? 0.028 : 0.02;
    const radialOffset = (rand() - 0.5) * 2 * spread;

    specks.push({
      tier,
      baseAngle: rand() * Math.PI * 2,
      radialOffset,
      verticalJitter: (rand() - 0.5) * 0.014,
      angularSpeed:
        TIER_ORBIT_SPEC[tier].angularRate * (0.78 + rand() * 0.44),
      radius: 0.7 + Math.pow(rand(), 1.8) * 2.1,
      alpha: 0.22 + rand() * 0.68,
      phase: rand() * Math.PI * 2,
      tone,
    });
  }

  return specks;
}

/**
 * Projects a tilted 3D orbital strata coordinate onto 2D viewport space.
 * Scroll ratio smoothly expands the three concentric planes vertically
 * like an exploded precision optical lens assembly.
 */
export function projectStrataPoint(params: {
  tier: GscStrataTier;
  angle: number;
  radialOffset?: number;
  verticalJitter?: number;
  pointerX: number;
  pointerY: number;
  scrollRatio: number;
  width: number;
  height: number;
}): ProjectedStrataPoint {
  const {
    tier,
    angle,
    radialOffset = 0,
    verticalJitter = 0,
    pointerX,
    pointerY,
    scrollRatio,
    width,
    height,
  } = params;

  const spec = TIER_ORBIT_SPEC[tier];
  const minDim = Math.min(width * 0.92, height * 1.18);
  const clampedScroll = Math.max(0, Math.min(1, scrollRatio));

  const ringRadius = minDim * (spec.radiusFraction + radialOffset);
  const tiltRatio = 0.34 + pointerY * 0.032 + clampedScroll * 0.04;

  const cx = width * 0.5 + pointerX * 14;
  const strataOffsetY =
    height * (spec.baseElevation + spec.scrollSpread * clampedScroll + verticalJitter);
  const cy = height * 0.455 + pointerY * 9 + strataOffsetY - clampedScroll * 18;

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);

  const sx = cx + cosA * ringRadius;
  const sy = cy + sinA * ringRadius * tiltRatio;

  // Depth in [-1, 1]: +1 is closest foreground arc, -1 is farthest rear arc
  const depth = sinA;
  const scale = 0.78 + (depth * 0.5 + 0.5) * 0.42;
  const alpha = 0.34 + (depth * 0.5 + 0.5) * 0.66;

  return { sx, sy, depth, scale, alpha };
}

export function projectAllOrbitalNodes(params: {
  timeSec: number;
  pointerX: number;
  pointerY: number;
  scrollRatio: number;
  width: number;
  height: number;
}): ProjectedOrbitalNode[] {
  const { timeSec, pointerX, pointerY, scrollRatio, width, height } = params;

  return GSC_ORBITAL_NODES.map((node) => {
    const rate = TIER_ORBIT_SPEC[node.tier].angularRate;
    const angle = node.angle + timeSec * rate;
    const proj = projectStrataPoint({
      tier: node.tier,
      angle,
      pointerX,
      pointerY,
      scrollRatio,
      width,
      height,
    });
    return {
      ...node,
      sx: proj.sx,
      sy: proj.sy,
      depth: proj.depth,
    };
  });
}

export function findNearestOrbitalNode(params: {
  nodes: readonly ProjectedOrbitalNode[];
  cursorX: number;
  cursorY: number;
  maxDistancePx?: number;
}): ProjectedOrbitalNode | null {
  const { nodes, cursorX, cursorY, maxDistancePx = 150 } = params;
  let best: ProjectedOrbitalNode | null = null;
  let bestDistSq = maxDistancePx * maxDistancePx;

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const dx = node.sx - cursorX;
    const dy = node.sy - cursorY;
    const distSq = dx * dx + dy * dy;
    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      best = node;
    }
  }

  return best;
}
