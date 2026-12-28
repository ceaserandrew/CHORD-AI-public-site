import type { GscStrataTier } from './gscStrata';

export interface GscChapterItem {
  id: string;
  label: string;
  heading: string;
}

export const GSC_CHAPTERS: readonly GscChapterItem[] = [
  {
    id: 'amnesia-tax',
    label: 'The Amnesia Tax',
    heading: 'Why linear prompts decay over long horizons',
  },
  {
    id: 'protocol-lab',
    label: 'Protocol Laboratory',
    heading: 'Operate the Global Shared Context protocol live',
  },
  {
    id: 'optical-anatomy',
    label: 'Optical Anatomy',
    heading: 'Structured permanence beneath every session',
  },
  {
    id: 'typed-sdk',
    label: 'Typed SDK',
    heading: 'Addressable memory primitives for developers',
  },
  {
    id: 'chord-stack',
    label: 'CHORD Stack',
    heading: 'The persistent memory spine across CHORD AI',
  },
];

// ── Chapter 01: The Amnesia Tax vs. GSC Surgical Hydration ───────────────────

export type GscScenarioId =
  | 'schema-migration'
  | 'literature-synthesis'
  | 'policy-audit';

export interface GscScenarioDefinition {
  id: GscScenarioId;
  label: string;
  summary: string;
  basePromptTokens: number;
  rawGrowthPerSession: number;
  gscBaseTokens: number;
  gscLogScale: number;
  baseNodes: number;
  driftGrowthRate: number;
}

export const GSC_SCENARIOS: readonly GscScenarioDefinition[] = [
  {
    id: 'schema-migration',
    label: 'Multi-Week Architecture Refactor',
    summary:
      'Distributed engineering team migrating core graph storage across 30 discontinuous sessions and 4 parallel WAM agents.',
    basePromptTokens: 4200,
    rawGrowthPerSession: 3450,
    gscBaseTokens: 1180,
    gscLogScale: 310,
    baseNodes: 4,
    driftGrowthRate: 1.55,
  },
  {
    id: 'literature-synthesis',
    label: 'Clinical Literature Synthesis',
    summary:
      'Long-horizon research review tracking 180 citations, falsified hypotheses, and human-verified protocol revisions.',
    basePromptTokens: 5600,
    rawGrowthPerSession: 4100,
    gscBaseTokens: 1340,
    gscLogScale: 360,
    baseNodes: 5,
    driftGrowthRate: 1.82,
  },
  {
    id: 'policy-audit',
    label: 'Cross-Team Compliance Audit',
    summary:
      'Multi-stakeholder governance verification requiring deterministic provenance and zero silent policy overrides.',
    basePromptTokens: 3800,
    rawGrowthPerSession: 2950,
    gscBaseTokens: 960,
    gscLogScale: 260,
    baseNodes: 3,
    driftGrowthRate: 1.38,
  },
];

export interface AmnesiaCurvePoint {
  session: number;
  rawTokens: number;
  gscTokens: number;
  rawDriftPct: number;
  gscDriftPct: number;
}

export interface AmnesiaComparisonResult {
  scenario: GscScenarioDefinition;
  sessionCount: number;
  rawTokens: number;
  gscTokens: number;
  tokenSavingsPct: number;
  rawDriftPct: number;
  gscDriftPct: number;
  hydratedNodeCount: number;
  curve: AmnesiaCurvePoint[];
}

export function computeAmnesiaComparison(
  scenarioId: GscScenarioId,
  sessionCount: number
): AmnesiaComparisonResult {
  const scenario =
    GSC_SCENARIOS.find((item) => item.id === scenarioId) ?? GSC_SCENARIOS[0];
  const clampedSessions = Math.max(1, Math.min(30, Math.round(sessionCount)));

  const computeAtSession = (s: number): AmnesiaCurvePoint => {
    const rawTokens = Math.round(
      scenario.basePromptTokens +
        (s - 1) * scenario.rawGrowthPerSession +
        Math.pow(s - 1, 1.38) * 290
    );
    const gscTokens = Math.round(
      scenario.gscBaseTokens + Math.log2(s + 1) * scenario.gscLogScale
    );
    const rawDriftPct = Math.min(
      68.4,
      Number(((s - 1) * scenario.driftGrowthRate + Math.pow(s - 1, 1.18) * 0.42).toFixed(1))
    );
    const gscDriftPct = Number((0.4 + Math.min(1.2, Math.log10(s) * 0.55)).toFixed(1));
    return {
      session: s,
      rawTokens,
      gscTokens,
      rawDriftPct,
      gscDriftPct,
    };
  };

  const curve: AmnesiaCurvePoint[] = [];
  for (let s = 1; s <= 30; s++) {
    curve.push(computeAtSession(s));
  }

  const current = curve[clampedSessions - 1];
  const tokenSavingsPct = Number(
    Math.max(0, ((current.rawTokens - current.gscTokens) / current.rawTokens) * 100).toFixed(1)
  );
  const hydratedNodeCount = Math.min(
    18,
    scenario.baseNodes + Math.floor(Math.log2(clampedSessions + 1) * 2.1)
  );

  return {
    scenario,
    sessionCount: clampedSessions,
    rawTokens: current.rawTokens,
    gscTokens: current.gscTokens,
    tokenSavingsPct,
    rawDriftPct: current.rawDriftPct,
    gscDriftPct: current.gscDriftPct,
    hydratedNodeCount,
    curve,
  };
}

// ── Chapter 02 · Lab Mode A: Three-Tier Scope Lens ───────────────────────────

export interface GscMemoryNode {
  id: string;
  tier: GscStrataTier;
  uri: string;
  title: string;
  rev: string;
  tokens: number;
  rawEquivalentTokens: number;
  reviewer: string;
  status: 'verified' | 'active' | 'pinned';
  inheritanceChain: readonly string[];
  summary: string;
  payload: Record<string, string | number | boolean | string[]>;
  defaultPinned: boolean;
}

export const GSC_SCOPE_TIERS: readonly {
  id: GscStrataTier;
  label: string;
  uriPrefix: string;
  cadence: string;
  description: string;
}[] = [
  {
    id: 'session',
    label: 'Session',
    uriPrefix: 'gsc://session/',
    cadence: 'Ephemeral working branch',
    description:
      'Active scratch hypotheses, tool traces, and proposed patches scoped to the current conversation.',
  },
  {
    id: 'project',
    label: 'Project',
    uriPrefix: 'gsc://project/',
    cadence: 'Cross-week durable memory',
    description:
      'Verified architecture invariants, typed schemas, and human-approved decisions shared across sessions.',
  },
  {
    id: 'org',
    label: 'Organization',
    uriPrefix: 'gsc://org/',
    cadence: 'Institutional grammar',
    description:
      'Read-governed security policies, evaluation rubrics, and shared terminology inherited by every workspace.',
  },
];

export const GSC_MEMORY_NODES: readonly GscMemoryNode[] = [
  {
    id: 'sess-hypothesis',
    tier: 'session',
    uri: 'gsc://session/live-thread/hypothesis',
    title: 'Active Dual-Write Migration Patch',
    rev: 'rev 07',
    tokens: 184,
    rawEquivalentTokens: 4820,
    reviewer: 'Drafted by WAM · Architecture',
    status: 'active',
    inheritanceChain: [
      'gsc://org/chord/shared-grammar',
      'gsc://project/thylas-core/invariants',
      'gsc://session/live-thread/hypothesis',
    ],
    summary:
      'Isolates the reversible dual-write adapter proposal before promotion into project invariants.',
    payload: {
      uri: 'gsc://session/live-thread/hypothesis',
      mode: 'shadow-dual-write',
      rollbackSafe: true,
      pendingHumanApproval: true,
    },
    defaultPinned: true,
  },
  {
    id: 'sess-trace',
    tier: 'session',
    uri: 'gsc://session/live-thread/eval-trace',
    title: 'Determinism Verification Trace',
    rev: 'rev 05',
    tokens: 142,
    rawEquivalentTokens: 3910,
    reviewer: 'Verified by WAM · Verification',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord/eval-invariants',
      'gsc://project/thylas-core/release-gate',
      'gsc://session/live-thread/eval-trace',
    ],
    summary:
      'Compact assertion summary replacing 3,900 tokens of raw CI stack traces with addressable pass proofs.',
    payload: {
      uri: 'gsc://session/live-thread/eval-trace',
      assertionsPassed: 148,
      p99LatencyMs: 14.2,
      divergentSeeds: 0,
    },
    defaultPinned: false,
  },
  {
    id: 'proj-invariants',
    tier: 'project',
    uri: 'gsc://project/thylas-core/invariants',
    title: 'Thylas Core Architecture Invariants',
    rev: 'rev 42',
    tokens: 216,
    rawEquivalentTokens: 11400,
    reviewer: 'Signed by M. Chen · Staff Researcher',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord/shared-grammar',
      'gsc://project/thylas-core/invariants',
    ],
    summary:
      'Canonical constraints governing artifact immutability, zero silent overwrites, and reversible migrations.',
    payload: {
      uri: 'gsc://project/thylas-core/invariants',
      immutability: 'append-only-revisions',
      citationPolicy: 'strict-uri-hash',
      verifiedBy: 'm.chen@chord.ai',
    },
    defaultPinned: true,
  },
  {
    id: 'proj-schema',
    tier: 'project',
    uri: 'gsc://project/thylas-core/schema-v4',
    title: 'Typed Context Graph Schema',
    rev: 'rev 38',
    tokens: 264,
    rawEquivalentTokens: 9650,
    reviewer: 'Signed by E. Alvarez · Systems Lead',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord/shared-grammar',
      'gsc://project/thylas-core/schema-v4',
    ],
    summary:
      'Machine-readable contract defining node scopes, semantic diff envelopes, and conflict predicates.',
    payload: {
      uri: 'gsc://project/thylas-core/schema-v4',
      addressFormat: 'gsc://<scope>/<namespace>/<key>',
      maxHydrationFanout: 16,
      conflictMode: 'optimistic-branch',
    },
    defaultPinned: true,
  },
  {
    id: 'proj-gate',
    tier: 'project',
    uri: 'gsc://project/thylas-core/release-gate',
    title: 'Human Verification Release Gate',
    rev: 'rev 41',
    tokens: 158,
    rawEquivalentTokens: 5400,
    reviewer: 'Signed by R. Patel · Safety Lead',
    status: 'pinned',
    inheritanceChain: [
      'gsc://org/chord/eval-invariants',
      'gsc://project/thylas-core/release-gate',
    ],
    summary:
      'Requires explicit human diff approval before any agent branch promotes from Session into Project scope.',
    payload: {
      uri: 'gsc://project/thylas-core/release-gate',
      humanSignoffRequired: true,
      autoArchiveSuperseded: true,
      auditTrail: 'cryptographic-hash-chain',
    },
    defaultPinned: false,
  },
  {
    id: 'org-grammar',
    tier: 'org',
    uri: 'gsc://org/chord/shared-grammar',
    title: 'Organization Shared Grammar',
    rev: 'rev 19',
    tokens: 192,
    rawEquivalentTokens: 14200,
    reviewer: 'Governed by CHORD Research Council',
    status: 'verified',
    inheritanceChain: ['gsc://org/chord/shared-grammar'],
    summary:
      'Universal ontology and naming conventions inherited automatically across Thylas, WAM, and Rym workloads.',
    payload: {
      uri: 'gsc://org/chord/shared-grammar',
      visibility: 'org-read-only',
      namespaces: ['thylas-core', 'wam-router', 'rym-ops'],
      retention: 'permanent',
    },
    defaultPinned: true,
  },
  {
    id: 'org-eval',
    tier: 'org',
    uri: 'gsc://org/chord/eval-invariants',
    title: 'Global Evaluation & Provenance Policy',
    rev: 'rev 14',
    tokens: 174,
    rawEquivalentTokens: 8900,
    reviewer: 'Governed by CHORD Safety & Alignment',
    status: 'verified',
    inheritanceChain: ['gsc://org/chord/eval-invariants'],
    summary:
      'Ensures every generated claim cites a verifiable GSC revision hash rather than ungrounded model memory.',
    payload: {
      uri: 'gsc://org/chord/eval-invariants',
      requireProvenance: true,
      allowSilentMutation: false,
      snapshotExport: 'open-json-ld',
    },
    defaultPinned: false,
  },
];

export interface HydratedContextStats {
  pinnedNodes: GscMemoryNode[];
  totalGscTokens: number;
  totalRawEquivalentTokens: number;
  compressionRatio: number;
}

export function computeHydratedContextStats(
  pinnedIds: readonly string[]
): HydratedContextStats {
  const pinnedSet = new Set(pinnedIds);
  const pinnedNodes = GSC_MEMORY_NODES.filter((n) => pinnedSet.has(n.id));
  const totalGscTokens = pinnedNodes.reduce((sum, n) => sum + n.tokens, 0);
  const totalRawEquivalentTokens = pinnedNodes.reduce(
    (sum, n) => sum + n.rawEquivalentTokens,
    0
  );
  const compressionRatio =
    totalGscTokens > 0
      ? Number((totalRawEquivalentTokens / totalGscTokens).toFixed(1))
      : 0;

  return {
    pinnedNodes,
    totalGscTokens,
    totalRawEquivalentTokens,
    compressionRatio,
  };
}

// ── Chapter 02 · Lab Mode B: Temporal Compounding Scrubber (Day 1 -> Week 6) ─

export type TemporalNodeLifecycle =
  | 'seed'
  | 'active'
  | 'crystallized'
  | 'superseded';

export interface TemporalMemoryRecord {
  id: string;
  uri: string;
  tier: GscStrataTier;
  title: string;
  rev: string;
  lifecycle: TemporalNodeLifecycle;
  note: string;
}

export interface GscTemporalMilestone {
  index: number;
  label: string;
  daySpan: string;
  sessionNumber: number;
  headline: string;
  narrative: string;
  reusedKnowledgePct: number;
  hydratedTokens: number;
  supersededCount: number;
  records: readonly TemporalMemoryRecord[];
}

export const GSC_TEMPORAL_MILESTONES: readonly GscTemporalMilestone[] = [
  {
    index: 0,
    label: 'Day 01 · Seed',
    daySpan: 'Session 01',
    sessionNumber: 1,
    headline: 'Initial design intent anchors cleanly in Session scope',
    narrative:
      'Instead of an ephemeral chat transcript, opening assumptions are written as typed draft nodes ready for scrutiny.',
    reusedKnowledgePct: 12,
    hydratedTokens: 540,
    supersededCount: 0,
    records: [
      {
        id: 't-1',
        uri: 'gsc://session/s01/intent',
        tier: 'session',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 01',
        lifecycle: 'seed',
        note: 'Created by human researcher at session start.',
      },
      {
        id: 't-2',
        uri: 'gsc://session/s01/cache-guess',
        tier: 'session',
        title: 'Naive Single-Pass Cache Assumption',
        rev: 'rev 01',
        lifecycle: 'active',
        note: 'Unverified hypothesis queued for benchmark testing.',
      },
      {
        id: 't-3',
        uri: 'gsc://org/chord/shared-grammar',
        tier: 'org',
        title: 'Organization Shared Grammar',
        rev: 'rev 19',
        lifecycle: 'crystallized',
        note: 'Inherited automatically without manual prompt pasting.',
      },
    ],
  },
  {
    index: 1,
    label: 'Day 05 · Verify',
    daySpan: 'Session 06',
    sessionNumber: 6,
    headline: 'First verified invariants promote from Session to Project',
    narrative:
      'Benchmarks confirm latency limits; the team promotes verified constraints into durable Project scope so future sessions start already calibrated.',
    reusedKnowledgePct: 41,
    hydratedTokens: 780,
    supersededCount: 0,
    records: [
      {
        id: 't-1',
        uri: 'gsc://project/thylas-core/invariants',
        tier: 'project',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 12',
        lifecycle: 'crystallized',
        note: 'Promoted to Project scope with human verification signature.',
      },
      {
        id: 't-2',
        uri: 'gsc://session/s06/cache-guess',
        tier: 'session',
        title: 'Naive Single-Pass Cache Assumption',
        rev: 'rev 04',
        lifecycle: 'active',
        note: 'Stress tests flag race condition under concurrent writers.',
      },
      {
        id: 't-4',
        uri: 'gsc://session/s06/dual-write',
        tier: 'session',
        title: 'Shadow Dual-Write Alternative',
        rev: 'rev 02',
        lifecycle: 'seed',
        note: 'Forked by WAM Agent B as a reversible candidate.',
      },
    ],
  },
  {
    index: 2,
    label: 'Week 02 · Supersede',
    daySpan: 'Session 14',
    sessionNumber: 14,
    headline: 'Falsified assumptions archive cleanly without polluting prompts',
    narrative:
      'When empirical traces disprove the single-pass cache, GSC marks it Superseded rather than deleting history—removing it from active hydration while keeping full auditability.',
    reusedKnowledgePct: 68,
    hydratedTokens: 910,
    supersededCount: 1,
    records: [
      {
        id: 't-1',
        uri: 'gsc://project/thylas-core/invariants',
        tier: 'project',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 24',
        lifecycle: 'crystallized',
        note: 'Reused verbatim across 14 sessions with zero drift.',
      },
      {
        id: 't-2',
        uri: 'gsc://project/thylas-core/cache-v1',
        tier: 'project',
        title: 'Naive Single-Pass Cache Assumption',
        rev: 'rev 09',
        lifecycle: 'superseded',
        note: 'Superseded by rev 26 dual-write proof; excluded from active prompts.',
      },
      {
        id: 't-4',
        uri: 'gsc://project/thylas-core/dual-write',
        tier: 'project',
        title: 'Reversible Dual-Write Architecture',
        rev: 'rev 26',
        lifecycle: 'crystallized',
        note: 'Verified across 148 deterministic integration assertions.',
      },
    ],
  },
  {
    index: 3,
    label: 'Week 04 · Compound',
    daySpan: 'Session 22',
    sessionNumber: 22,
    headline: 'New collaborators and WAM agents hydrate weeks of proof in 1.1k tokens',
    narrative:
      'A teammate joining on Day 28 opens a fresh session and immediately inherits every verified constraint without reading 40,000 words of prior chat logs.',
    reusedKnowledgePct: 86,
    hydratedTokens: 1090,
    supersededCount: 2,
    records: [
      {
        id: 't-1',
        uri: 'gsc://project/thylas-core/invariants',
        tier: 'project',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 37',
        lifecycle: 'crystallized',
        note: 'Anchor invariant shared by 4 concurrent human & WAM actors.',
      },
      {
        id: 't-4',
        uri: 'gsc://project/thylas-core/dual-write',
        tier: 'project',
        title: 'Reversible Dual-Write Architecture',
        rev: 'rev 38',
        lifecycle: 'crystallized',
        note: 'Passed shadow traffic rollout with 0.0% write divergence.',
      },
      {
        id: 't-5',
        uri: 'gsc://project/thylas-core/release-gate',
        tier: 'project',
        title: 'Human Verification Release Gate',
        rev: 'rev 40',
        lifecycle: 'active',
        note: 'Finalizing promotion checklist for organization-wide standard.',
      },
    ],
  },
  {
    index: 4,
    label: 'Week 06 · Standard',
    daySpan: 'Session 30',
    sessionNumber: 30,
    headline: 'Verified project memory crystallizes into Organization grammar',
    narrative:
      'The completed architecture elevates into Organization scope—lifting every future project on Day 1 to a higher starting elevation.',
    reusedKnowledgePct: 94,
    hydratedTokens: 1180,
    supersededCount: 3,
    records: [
      {
        id: 't-6',
        uri: 'gsc://org/chord/migration-pattern',
        tier: 'org',
        title: 'Zero-Downtime Dual-Write Standard',
        rev: 'rev 42',
        lifecycle: 'crystallized',
        note: 'Elevated to Organization tier; inherited by all CHORD teams.',
      },
      {
        id: 't-1',
        uri: 'gsc://project/thylas-core/invariants',
        tier: 'project',
        title: 'Thylas Core Architecture Invariants',
        rev: 'rev 42',
        lifecycle: 'crystallized',
        note: 'Locked with full cryptographic provenance chain.',
      },
      {
        id: 't-2',
        uri: 'gsc://project/thylas-core/cache-v1',
        tier: 'project',
        title: 'Naive Single-Pass Cache Assumption',
        rev: 'rev 09',
        lifecycle: 'superseded',
        note: 'Preserved in archival lineage so teams never repeat the dead end.',
      },
    ],
  },
];

export function getMilestoneSnapshot(index: number): GscTemporalMilestone {
  const clamped = Math.max(
    0,
    Math.min(GSC_TEMPORAL_MILESTONES.length - 1, Math.round(index))
  );
  return GSC_TEMPORAL_MILESTONES[clamped];
}

// ── Chapter 02 · Lab Mode C: Multi-Agent Concurrency & Human Legibility ──────

export type ActorSyncStatus = 'synced' | 'branching' | 'review-ready';

export interface ConcurrencyActor {
  id: string;
  name: string;
  role: string;
  targetUri: string;
  status: ActorSyncStatus;
  lastAction: string;
}

export interface ConcurrencyState {
  revision: number;
  phase: 'idle' | 'conflict-detected' | 'merged';
  selectedBranch: 'wam-arch' | 'wam-verify';
  actors: ConcurrencyActor[];
  activityLog: string[];
}

export type ConcurrencyAction =
  | { type: 'SIMULATE_CONFLICT' }
  | { type: 'SELECT_BRANCH'; branch: 'wam-arch' | 'wam-verify' }
  | { type: 'APPROVE_COMMIT' }
  | { type: 'RESET' };

export const INITIAL_CONCURRENCY_STATE: ConcurrencyState = {
  revision: 42,
  phase: 'idle',
  selectedBranch: 'wam-verify',
  actors: [
    {
      id: 'human-lead',
      name: 'M. Chen',
      role: 'Human Reviewer',
      targetUri: 'gsc://project/thylas-core/invariants',
      status: 'synced',
      lastAction: 'Holding clean read snapshot at rev 42',
    },
    {
      id: 'wam-arch',
      name: 'WAM · Architecture',
      role: 'Autonomous Planner',
      targetUri: 'gsc://project/thylas-core/invariants',
      status: 'synced',
      lastAction: 'Listening to invariant subscription stream',
    },
    {
      id: 'wam-verify',
      name: 'WAM · Verification',
      role: 'Invariant Prover',
      targetUri: 'gsc://project/thylas-core/invariants',
      status: 'synced',
      lastAction: 'All 148 deterministic checks verified at rev 42',
    },
    {
      id: 'thylas-ui',
      name: 'Thylas Workspace',
      role: 'Shared Canvas',
      targetUri: 'gsc://project/thylas-core/invariants',
      status: 'synced',
      lastAction: 'Displaying live addressable artifact at rev 42',
    },
  ],
  activityLog: [
    'rev 42 · All 4 human and agent actors anchored to gsc://project/thylas-core/invariants.',
  ],
};

export function reduceConcurrencyState(
  state: ConcurrencyState,
  action: ConcurrencyAction
): ConcurrencyState {
  switch (action.type) {
    case 'SIMULATE_CONFLICT': {
      if (state.phase === 'conflict-detected') return state;
      const rev = state.revision;
      return {
        ...state,
        phase: 'conflict-detected',
        selectedBranch: 'wam-verify',
        actors: state.actors.map((actor) => {
          if (actor.id === 'wam-arch') {
            return {
              ...actor,
              status: 'branching',
              lastAction: `Proposed optimistic branch #A (batch_window: 500ms) from rev ${rev}`,
            };
          }
          if (actor.id === 'wam-verify') {
            return {
              ...actor,
              status: 'branching',
              lastAction: `Proposed verified branch #B (batch_window: 120ms, p99 safe) from rev ${rev}`,
            };
          }
          if (actor.id === 'human-lead') {
            return {
              ...actor,
              status: 'review-ready',
              lastAction: 'Inspecting non-destructive semantic diff between Branch #A and #B',
            };
          }
          return {
            ...actor,
            status: 'synced',
            lastAction: `Pinned cleanly at rev ${rev} — zero unverified mutation leaked`,
          };
        }),
        activityLog: [
          `Concurrent write intercepted at rev ${rev} — GSC isolated Branch #A and Branch #B for human diff review.`,
          ...state.activityLog,
        ].slice(0, 5),
      };
    }

    case 'SELECT_BRANCH': {
      return {
        ...state,
        selectedBranch: action.branch,
      };
    }

    case 'APPROVE_COMMIT': {
      if (state.phase !== 'conflict-detected') return state;
      const nextRev = state.revision + 1;
      const chosenLabel =
        state.selectedBranch === 'wam-verify'
          ? 'Branch #B (WAM · Verification · batch_window: 120ms)'
          : 'Branch #A (WAM · Architecture · batch_window: 500ms)';
      return {
        ...state,
        revision: nextRev,
        phase: 'merged',
        actors: state.actors.map((actor) => ({
          ...actor,
          status: 'synced',
          lastAction:
            actor.id === 'human-lead'
              ? `Signed & committed ${chosenLabel} -> rev ${nextRev}`
              : `Hydrated atomic update rev ${nextRev} via GSC watch stream`,
        })),
        activityLog: [
          `rev ${nextRev} · Committed ${chosenLabel}; alternate branch preserved in audit log.`,
          ...state.activityLog,
        ].slice(0, 5),
      };
    }

    case 'RESET': {
      return {
        ...INITIAL_CONCURRENCY_STATE,
        actors: INITIAL_CONCURRENCY_STATE.actors.map((a) => ({ ...a })),
        activityLog: [...INITIAL_CONCURRENCY_STATE.activityLog],
      };
    }

    default:
      return state;
  }
}

// ── Chapter 03: Protocol Guarantees ──────────────────────────────────────────

export interface GscGuarantee {
  index: string;
  title: string;
  description: string;
  proofLine: string;
}

export const GSC_PROTOCOL_GUARANTEES: readonly GscGuarantee[] = [
  {
    index: '01',
    title: 'Deterministic URI Addressing',
    description:
      'Every verified fact, specification, and decision carries a canonical gsc:// address and immutable revision hash—so agents retrieve exact context rather than guessing across fuzzy vector chunks.',
    proofLine: 'O(1) URI resolution · Zero silent truncation',
  },
  {
    index: '02',
    title: 'Lossless Temporal Lineage',
    description:
      'When assumptions change weeks later, GSC appends a new verified revision and archives the prior belief as Superseded—keeping active context razor-sharp while preserving a complete institutional memory.',
    proofLine: 'Append-only revision graph · Full rollback & diff audit',
  },
  {
    index: '03',
    title: 'Model-Agnostic Open Portability',
    description:
      'Your persistent memory belongs to your workspace, not to any single model provider. Hydrate the same structured gsc:// graph across Rym operators, WAM agents, Thylas sessions, or custom runtimes.',
    proofLine: 'Typed JSON-LD export · Zero vendor lock-in',
  },
];

// ── Chapter 04: Developer Protocol & Typed SDK ───────────────────────────────

export type GscSdkTabId = 'hydrate' | 'diff' | 'watch';

export interface GscSdkExample {
  id: GscSdkTabId;
  label: string;
  endpointMeta: string;
  description: string;
  code: string;
  responseJson: string;
}

export const GSC_SDK_EXAMPLES: readonly GscSdkExample[] = [
  {
    id: 'hydrate',
    label: 'Hydrate Context',
    endpointMeta: 'gsc.hydrate() · O(1) scoped retrieval',
    description:
      'Resolve exact addresses across Organization, Project, and Session scopes within a deterministic token ceiling.',
    code: `import { createGscClient } from '@chord-ai/gsc';

const gsc = createGscClient({ workspace: 'thylas-core' });

const context = await gsc.hydrate({
  addresses: [
    'gsc://org/chord/shared-grammar',
    'gsc://project/thylas-core/invariants',
    'gsc://session/live-thread/hypothesis',
  ],
  includeSuperseded: false,
  maxTokens: 1200,
});`,
    responseJson: `{
  "hydratedRevision": "rev_42",
  "tokenCount": 592,
  "rawHistorySavedTokens": 30420,
  "nodes": [
    {
      "uri": "gsc://org/chord/shared-grammar",
      "rev": 19,
      "verified": true
    },
    {
      "uri": "gsc://project/thylas-core/invariants",
      "rev": 42,
      "verified": true
    }
  ]
}`,
  },
  {
    id: 'diff',
    label: 'Propose Scoped Diff',
    endpointMeta: 'gsc.proposeDiff() · Optimistic branch isolation',
    description:
      'Agents propose non-destructive typed patches against a pinned base revision, routing conflicts to human sign-off.',
    code: `const proposal = await gsc.proposeDiff({
  target: 'gsc://project/thylas-core/invariants',
  baseRevision: 42,
  actor: 'wam://agent/verification',
  patch: {
    batchWindowMs: 120,
    rollbackGuarantee: 'reversible-dual-write',
  },
  evidenceUri: 'gsc://session/live-thread/eval-trace',
});`,
    responseJson: `{
  "proposalId": "diff_9f4c2a",
  "status": "awaiting_human_review",
  "baseRevision": 42,
  "conflictWith": ["diff_7b1e08"],
  "evidenceVerified": true,
  "projectedNextRevision": 43
}`,
  },
  {
    id: 'watch',
    label: 'Watch Live Veins',
    endpointMeta: 'gsc.watch() · Multi-agent synchronization',
    description:
      'Subscribe concurrent WAM agents and Thylas UI panes to atomic revision commits without polling or drift.',
    code: `const unsubscribe = gsc.watch(
  'gsc://project/thylas-core/*',
  (commit) => {
    agent.reconcileInvariants({
      revision: commit.revision,
      updatedUris: commit.changedUris,
      supersededUris: commit.archivedUris,
    });
  }
);`,
    responseJson: `{
  "event": "gsc.revision.committed",
  "revision": 43,
  "signedBy": "m.chen@chord.ai",
  "changedUris": [
    "gsc://project/thylas-core/invariants"
  ],
  "archivedUris": [],
  "fanoutActors": 4
}`,
  },
];

// ── Chapter 05: CHORD Stack & Ecosystem Pathways ─────────────────────────────

export const GSC_STACK_LAYERS: readonly {
  id: string;
  layer: string;
  name: string;
  role: string;
  href: string;
  highlight?: boolean;
}[] = [
  {
    id: 'rym',
    layer: '01 · Compute Substrate',
    name: 'Rym',
    role: 'Specialized operators and efficient small models executing tight reasoning loops.',
    href: '/products/ecosystem',
  },
  {
    id: 'gsc',
    layer: '02 · Persistent Memory Spine',
    name: 'GSC',
    role: 'Addressable, versioned shared context uniting sessions, projects, and teams.',
    href: '/products/gsc',
    highlight: true,
  },
  {
    id: 'wam',
    layer: '03 · Agent Orchestration',
    name: 'WAM',
    role: 'Long-horizon parallel agents reading and proposing scoped diffs on GSC.',
    href: '/products/wam',
  },
  {
    id: 'thylas',
    layer: '04 · Human–Agent Workspace',
    name: 'Thylas',
    role: 'Structured dialogue canvas where humans inspect, verify, and ship artifacts.',
    href: '/products/thylas',
  },
];

export const GSC_ACCESS_PATHWAYS: readonly {
  id: string;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}[] = [
  {
    id: 'quickstart',
    kicker: 'Developers',
    title: 'Build on GSC Primitives',
    description:
      'Hydrate addressable context veins and wire optimistic diff gates into your agent runtime in minutes.',
    ctaLabel: 'Open Quickstart',
    href: '/developers/quickstart',
  },
  {
    id: 'thylas',
    kicker: 'Flagship Surface',
    title: 'Experience GSC in Thylas',
    description:
      'See how persistent shared context powers live structured workspaces across multi-week engineering arcs.',
    ctaLabel: 'Explore Thylas',
    href: '/products/thylas',
  },
  {
    id: 'enterprise',
    kicker: 'Governance',
    title: 'Deploy Governed Memory',
    description:
      'Bring auditable provenance, scoped access controls, and zero-lock-in memory graphs to your organization.',
    ctaLabel: 'Talk to Engineering',
    href: '/company/contact',
  },
];
