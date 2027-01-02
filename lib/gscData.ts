import type { GscStrataTier } from './gscStrata';

export interface GscChapterItem {
  id: string;
  label: string;
  heading: string;
}

export const GSC_CHAPTERS: readonly GscChapterItem[] = [
  {
    id: 'memory',
    label: 'Addressable Memory',
    heading: 'Structured permanence beneath every long-horizon session',
  },
  {
    id: 'lifecycle',
    label: 'Live Lifecycle',
    heading: 'Watch shared context hydrate, branch, and compound',
  },
  {
    id: 'protocol-lab',
    label: 'Protocol Lab',
    heading: 'Operate the Global Shared Context protocol live',
  },
  {
    id: 'anatomy',
    label: 'Memory Strata',
    heading: 'Three governed tiers from ephemeral branch to org grammar',
  },
  {
    id: 'sdk',
    label: 'Guarantees & SDK',
    heading: 'Deterministic invariants and typed memory primitives',
  },
  {
    id: 'access',
    label: 'Open Protocol',
    heading: 'Independent shared context built in the open',
  },
];

// ── Centralized Swappable Screenshot Registry (Slots 01 - 03) ────────────────
// Drop real GSC screenshots into public/images/gsc/ and set `src` below to replace
// any architectural preview slot with zero layout changes.

export interface GscScreenshotSlot {
  id: 'graph-inspector' | 'revision-diff' | 'runtime-trace';
  figureNumber: string;
  uri: string;
  title: string;
  caption: string;
  aspectLabel: string;
  reservedHint: string;
  alt: string;
  /** Set to a public asset path (e.g. '/images/gsc/graph-inspector.png') when ready */
  src: string | null;
}

export const GSC_SCREENSHOT_SLOTS: readonly GscScreenshotSlot[] = [
  {
    id: 'graph-inspector',
    figureNumber: 'Fig. 01',
    uri: 'gsc://capture/context-graph-inspector',
    title: 'Context Graph & Hydration Inspector',
    caption:
      'Fig. 01 — Reserved screenshot plate for the live GSC Context Graph & URI Hydration Inspector.',
    aspectLabel: '16:10',
    reservedHint: 'Reserved screenshot slot · Context Graph & URI Hydration Inspector',
    alt: 'Global Shared Context graph and URI hydration inspector interface',
    src: null,
  },
  {
    id: 'revision-diff',
    figureNumber: 'Fig. 02',
    uri: 'gsc://capture/revision-diff-lineage',
    title: 'Revision Diff & Provenance Lineage',
    caption:
      'Fig. 02 — Reserved screenshot plate for optimistic branch diff inspection and immutable lineage history.',
    aspectLabel: '16:10',
    reservedHint: 'Reserved screenshot slot · Revision Diff & Provenance Lineage',
    alt: 'Global Shared Context revision diff and temporal provenance view',
    src: null,
  },
  {
    id: 'runtime-trace',
    figureNumber: 'Fig. 03',
    uri: 'gsc://capture/cli-sdk-hydration-trace',
    title: 'CLI & SDK Hydration Runtime Trace',
    caption:
      'Fig. 03 — Reserved screenshot plate for the GSC developer CLI and live watch-stream telemetry.',
    aspectLabel: '16:10',
    reservedHint: 'Reserved screenshot slot · CLI & SDK Hydration Runtime Trace',
    alt: 'Global Shared Context CLI and SDK hydration runtime trace output',
    src: null,
  },
];

export function getGscScreenshotSlot(
  id: GscScreenshotSlot['id']
): GscScreenshotSlot {
  return (
    GSC_SCREENSHOT_SLOTS.find((slot) => slot.id === id) ??
    GSC_SCREENSHOT_SLOTS[0]
  );
}

// ── Chapter 01: Obsidian-Glass URI Context Sheet & Pull-Quotes ───────────────

export type GscContextSheetModeId = 'graph' | 'diff' | 'lineage';

export interface GscContextSheetLine {
  id: string;
  prefix: string;
  text: string;
  address?: string;
  status?: 'verified' | 'linked' | 'pending';
}

export interface GscContextSheetMode {
  id: GscContextSheetModeId;
  label: string;
  artifactPath: string;
  updatedMeta: string;
  caption: string;
  lines: readonly GscContextSheetLine[];
}

export const GSC_CONTEXT_SHEET_MODES: readonly GscContextSheetMode[] = [
  {
    id: 'graph',
    label: 'Memory Graph',
    artifactPath: 'gsc://project/memory-core/invariants',
    updatedMeta: 'rev 42 · 592 hydrated tokens · 0 silent mutations',
    caption:
      'Addressable URI nodes replace sprawling linear transcripts with deterministic, version-pinned state.',
    lines: [
      {
        id: 'g-1',
        prefix: '01',
        text: 'Dual-write shadow adapter enforces zero-downtime rollback under concurrent load.',
        address: 'gsc://project/memory-core/invariants',
        status: 'verified',
      },
      {
        id: 'g-2',
        prefix: '02',
        text: 'Every client runtime inherits read-governed ontology without manual prompt pasting.',
        address: 'gsc://org/chord-lab/shared-grammar',
        status: 'linked',
      },
      {
        id: 'g-3',
        prefix: '03',
        text: 'Proposed batch window reduction awaits deterministic benchmark proof before promotion.',
        address: 'gsc://session/run-842/hypothesis',
        status: 'pending',
      },
    ],
  },
  {
    id: 'diff',
    label: 'Revision Diff',
    artifactPath: 'gsc://project/memory-core/proposals/diff_9f4c2a',
    updatedMeta: 'Base rev 42 -> Projected rev 43 · Optimistic branch isolated',
    caption:
      'Concurrent agents never overwrite shared truth directly—they submit typed diffs anchored to a base revision.',
    lines: [
      {
        id: 'd-1',
        prefix: '- ',
        text: 'batch_window_ms: 500 (unverified throughput heuristic from session s04)',
        address: 'rev 42 · baseline',
        status: 'pending',
      },
      {
        id: 'd-2',
        prefix: '+ ',
        text: 'batch_window_ms: 120 (verified p99 latency bound across 148 trace assertions)',
        address: 'diff_9f4c2a · verified',
        status: 'verified',
      },
      {
        id: 'd-3',
        prefix: '  ',
        text: 'evidence_uri: gsc://session/run-842/eval-trace · cryptographic digest matched',
        address: 'sha256:8c4a...19e2',
        status: 'linked',
      },
    ],
  },
  {
    id: 'lineage',
    label: 'Provenance Ledger',
    artifactPath: 'gsc://project/memory-core/lineage',
    updatedMeta: 'Append-only revision chain · 3 superseded assumptions archived',
    caption:
      'Falsified hypotheses retire cleanly out of active prompts while remaining auditable forever.',
    lines: [
      {
        id: 'l-1',
        prefix: 'v42',
        text: 'Promoted reversible dual-write architecture to Project scope with human sign-off.',
        address: 'm.chen@chord.ai · active',
        status: 'verified',
      },
      {
        id: 'l-2',
        prefix: 'v26',
        text: 'Archived naive single-pass cache assumption after concurrent race condition proof.',
        address: 'status: superseded',
        status: 'linked',
      },
      {
        id: 'l-3',
        prefix: 'v01',
        text: 'Initialized migration objective and p99 latency budget in ephemeral Session scope.',
        address: 'session/s01 · genesis',
        status: 'linked',
      },
    ],
  },
];

export interface GscEditorialQuote {
  id: string;
  mark: string;
  statement: string;
  attribution: string;
}

export const GSC_EDITORIAL_QUOTES: readonly GscEditorialQuote[] = [
  {
    id: 'q-addressing',
    mark: 'ADDRESSABILITY',
    statement:
      '“Context should behave like versioned infrastructure—not an ever-growing chat log that forgets yesterday’s proof.”',
    attribution: 'GSC Design Principle 01 · Deterministic URI Addressing',
  },
  {
    id: 'q-compounding',
    mark: 'COMPOUNDING MEMORY',
    statement:
      '“When false leads archive cleanly as Superseded, every new session begins at the peak of prior verified understanding.”',
    attribution: 'GSC Design Principle 02 · Lossless Temporal Lineage',
  },
];

// ── Chapter 01B: The Amnesia Tax vs. GSC Surgical Hydration ──────────────────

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
      'Distributed engineering team migrating core graph storage across 30 discontinuous sessions and 4 concurrent runtimes.',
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
      Number(
        (
          (s - 1) * scenario.driftGrowthRate +
          Math.pow(s - 1, 1.18) * 0.42
        ).toFixed(1)
      )
    );
    const gscDriftPct = Number(
      (0.4 + Math.min(1.2, Math.log10(s) * 0.55)).toFixed(1)
    );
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
    Math.max(
      0,
      ((current.rawTokens - current.gscTokens) / current.rawTokens) * 100
    ).toFixed(1)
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

// ── Chapter 02: Playable 6-Track GSC Protocol Lifecycle Workbench ────────────

export type GscWorkbenchTrackTone =
  | 'emerald'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'rose'
  | 'teal';

export interface GscWorkbenchTrackEvent {
  id: string;
  label: string;
  startSec: number;
  endSec?: number;
}

export interface GscWorkbenchTrack {
  id: string;
  label: string;
  tone: GscWorkbenchTrackTone;
  events: readonly GscWorkbenchTrackEvent[];
}

export interface GscWorkbenchCheck {
  label: string;
  state: 'verified' | 'running' | 'pending';
}

export interface GscWorkbenchStage {
  id: string;
  startSec: number;
  endSec: number;
  phaseLabel: string;
  headline: string;
  dialogueActor: string;
  dialogueBody: string;
  artifactTitle: string;
  artifactLines: readonly string[];
  activeNodeIds: readonly string[];
  activeEdgeIds: readonly string[];
  activeBranchLabel: string;
  checks: readonly GscWorkbenchCheck[];
}

export const GSC_WORKBENCH_DURATION_SEC = 28;

export const GSC_WORKBENCH_TRACKS: readonly GscWorkbenchTrack[] = [
  {
    id: 'session-write',
    label: 'Session Write',
    tone: 'sky',
    events: [
      { id: 'sw-1', label: 'Anchor intent node', startSec: 0.6, endSec: 3.4 },
      { id: 'sw-2', label: 'Attach trace proof', startSec: 13.4, endSec: 16.0 },
    ],
  },
  {
    id: 'uri-hydration',
    label: 'URI Hydration',
    tone: 'teal',
    events: [
      { id: 'uh-1', label: 'Resolve org + project URIs', startSec: 3.6, endSec: 7.4 },
      { id: 'uh-2', label: 'Fanout rev 43 watch', startSec: 23.2, endSec: 27.2 },
    ],
  },
  {
    id: 'branch-diff',
    label: 'Branch Diff',
    tone: 'violet',
    events: [
      { id: 'bd-1', label: 'Agent A optimistic patch', startSec: 6.4, endSec: 11.2 },
      { id: 'bd-2', label: 'Agent B verified patch', startSec: 7.2, endSec: 12.6 },
    ],
  },
  {
    id: 'conflict-gate',
    label: 'Conflict Gate',
    tone: 'amber',
    events: [
      { id: 'cg-1', label: 'Intercept concurrent rev 42', startSec: 11.2 },
      { id: 'cg-2', label: 'Human diff sign-off', startSec: 14.8, endSec: 17.6 },
    ],
  },
  {
    id: 'supersede-archive',
    label: 'Supersede Archive',
    tone: 'rose',
    events: [
      { id: 'sa-1', label: 'Retire stale cache-v1', startSec: 17.8, endSec: 21.8 },
    ],
  },
  {
    id: 'org-promotion',
    label: 'Org Promotion',
    tone: 'emerald',
    events: [
      { id: 'op-1', label: 'Commit rev 43 & elevate', startSec: 22.0, endSec: 26.8 },
    ],
  },
];

export const GSC_WORKBENCH_STAGES: readonly GscWorkbenchStage[] = [
  {
    id: 'stage-write',
    startSec: 0,
    endSec: 4.5,
    phaseLabel: '01 · Session Write',
    headline: 'Opening assumptions anchor as typed Session URI nodes',
    dialogueActor: 'CLI Client · gsc.write()',
    dialogueBody:
      '“Pin latency target <= 120ms and zero-downtime rollback invariant into gsc://session/run-842/intent before dispatching downstream agents.”',
    artifactTitle: 'gsc://session/run-842/intent · rev 01',
    artifactLines: [
      'scope: session (ephemeral branch · isolated from project truth)',
      'tokens: 164 structured tokens replacing 4,200-token transcript',
      'lineage_parent: gsc://org/chord-lab/shared-grammar@rev19',
    ],
    activeNodeIds: ['session', 'uri'],
    activeEdgeIds: ['session-uri'],
    activeBranchLabel: 'branch: session/run-842 (clean)',
    checks: [
      { label: 'URI syntax & schema validated', state: 'verified' },
      { label: 'Org ontology inherited read-only', state: 'running' },
      { label: 'Project invariant merge gate', state: 'pending' },
    ],
  },
  {
    id: 'stage-hydrate',
    startSec: 4.5,
    endSec: 10.2,
    phaseLabel: '02 · Surgical Hydration',
    headline: 'Concurrent runtimes hydrate exact URIs in 592 tokens',
    dialogueActor: 'GSC Resolver · O(1) Hydration',
    dialogueBody:
      '“Hydrating 3 pinned addresses across Org, Project, and Session tiers. 30,420 tokens of raw chat replay skipped with zero truncation.”',
    artifactTitle: 'Hydration Envelope · rev 42',
    artifactLines: [
      'gsc://org/chord-lab/shared-grammar (rev 19 · 192 tok)',
      'gsc://project/memory-core/invariants (rev 42 · 216 tok)',
      'gsc://session/run-842/intent (rev 01 · 184 tok)',
    ],
    activeNodeIds: ['session', 'uri', 'branchA', 'branchB'],
    activeEdgeIds: ['session-uri', 'uri-branchA', 'uri-branchB'],
    activeBranchLabel: 'hydrating: 2 concurrent agent branches',
    checks: [
      { label: 'URI syntax & schema validated', state: 'verified' },
      { label: 'O(1) scoped hydration (592 tok)', state: 'verified' },
      { label: 'Optimistic branch isolation active', state: 'running' },
    ],
  },
  {
    id: 'stage-conflict',
    startSec: 10.2,
    endSec: 17.5,
    phaseLabel: '03 · Conflict Gate',
    headline: 'Optimistic concurrency intercepts competing patches cleanly',
    dialogueActor: 'Human Reviewer · Verification Gate',
    dialogueBody:
      '“Two agents proposed conflicting batch_window_ms updates against rev 42. Inspect semantic diff #B with attached 148-assertion trace proof before committing.”',
    artifactTitle: 'Conflict Envelope · diff_7b1e08 vs diff_9f4c2a',
    artifactLines: [
      'Branch #A (Planner Agent): batch_window_ms = 500 (unverified)',
      'Branch #B (Verifier Agent): batch_window_ms = 120 (p99 proven)',
      'Project rev 42 remains immutable until human cryptographic sign-off',
    ],
    activeNodeIds: ['uri', 'branchA', 'branchB', 'gate'],
    activeEdgeIds: ['uri-branchA', 'uri-branchB', 'branchB-gate'],
    activeBranchLabel: 'gate: awaiting sign-off on diff_9f4c2a',
    checks: [
      { label: 'Concurrent write isolated cleanly', state: 'verified' },
      { label: 'Evidence URI digest verified', state: 'verified' },
      { label: 'Human sign-off checkpoint', state: 'running' },
    ],
  },
  {
    id: 'stage-supersede',
    startSec: 17.5,
    endSec: 22.0,
    phaseLabel: '04 · Supersede Archive',
    headline: 'Falsified cache assumption retires out of active context',
    dialogueActor: 'Lineage Compactor · Append-Only Graph',
    dialogueBody:
      '“Marking gsc://project/memory-core/cache-v1 as Superseded by rev 43. Excluded from future default hydrations while retaining complete audit lineage.”',
    artifactTitle: 'Lineage Compaction · 1 node archived',
    artifactLines: [
      'archived: gsc://project/memory-core/cache-v1 (status: superseded)',
      'active_surface: 100% verified constraints · 0 contradictory claims',
      'rollback_pointer: preserved in cryptographic hash chain',
    ],
    activeNodeIds: ['uri', 'gate', 'project'],
    activeEdgeIds: ['branchB-gate', 'gate-project', 'uri-project'],
    activeBranchLabel: 'compacting: archiving superseded node',
    checks: [
      { label: 'Human sign-off recorded', state: 'verified' },
      { label: 'Stale assumption marked Superseded', state: 'verified' },
      { label: 'Watch-stream fanout queued', state: 'running' },
    ],
  },
  {
    id: 'stage-promote',
    startSec: 22.0,
    endSec: 28.01,
    phaseLabel: '05 · Org Promotion',
    headline: 'Verified memory commits atomically and elevates to Org tier',
    dialogueActor: 'GSC Watch Stream · Atomic Commit rev 43',
    dialogueBody:
      '“Committed rev 43 and promoted dual-write invariant to gsc://org/chord-lab/migration-pattern. All subscribed clients synchronized in 14ms.”',
    artifactTitle: 'gsc://org/chord-lab/migration-pattern · rev 43',
    artifactLines: [
      'status: crystallized · read-governed across all team workspaces',
      'subscribers_synced: 4 active runtimes · 0.0% drift',
      'next_session_baseline: starts hydrated at Week 06 elevation',
    ],
    activeNodeIds: ['uri', 'gate', 'project', 'org'],
    activeEdgeIds: ['gate-project', 'uri-project', 'project-org'],
    activeBranchLabel: 'committed: rev 43 synced across 4 clients',
    checks: [
      { label: 'Atomic revision rev 43 committed', state: 'verified' },
      { label: 'Org-tier standard elevated', state: 'verified' },
      { label: 'All watch subscribers synchronized', state: 'verified' },
    ],
  },
];

export interface ResolvedGscWorkbenchState {
  timeSec: number;
  progressPercent: number;
  clockLabel: string;
  durationLabel: string;
  stage: GscWorkbenchStage;
  activeEventIds: string[];
}

function formatClock(sec: number): string {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const rem = Math.floor(clamped % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function resolveGscWorkbenchState(
  rawTimeSec: number
): ResolvedGscWorkbenchState {
  const timeSec = Math.max(
    0,
    Math.min(
      GSC_WORKBENCH_DURATION_SEC,
      Number.isFinite(rawTimeSec) ? rawTimeSec : 0
    )
  );

  const stage =
    GSC_WORKBENCH_STAGES.find(
      (s) => timeSec >= s.startSec && timeSec < s.endSec
    ) ?? GSC_WORKBENCH_STAGES[GSC_WORKBENCH_STAGES.length - 1];

  const activeEventIds: string[] = [];
  for (const track of GSC_WORKBENCH_TRACKS) {
    for (const ev of track.events) {
      if (ev.endSec !== undefined) {
        if (timeSec >= ev.startSec - 0.15 && timeSec <= ev.endSec + 0.15) {
          activeEventIds.push(ev.id);
        }
      } else if (Math.abs(timeSec - ev.startSec) <= 0.9) {
        activeEventIds.push(ev.id);
      }
    }
  }

  return {
    timeSec,
    progressPercent: Number(
      ((timeSec / GSC_WORKBENCH_DURATION_SEC) * 100).toFixed(2)
    ),
    clockLabel: formatClock(timeSec),
    durationLabel: formatClock(GSC_WORKBENCH_DURATION_SEC),
    stage,
    activeEventIds,
  };
}

// ── Chapter 03 · Lab Mode A: Three-Tier Scope Lens ───────────────────────────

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
  highlights: readonly string[];
}[] = [
  {
    id: 'session',
    label: 'Session',
    uriPrefix: 'gsc://session/',
    cadence: 'Ephemeral working branch',
    description:
      'Active scratch hypotheses, tool traces, and proposed patches scoped to the current session without polluting shared project truth.',
    highlights: [
      'Isolated copy-on-write sandbox for experimental agent hypotheses',
      'Compacts raw CI logs and tool traces into addressable pass proofs',
    ],
  },
  {
    id: 'project',
    label: 'Project',
    uriPrefix: 'gsc://project/',
    cadence: 'Cross-week durable memory',
    description:
      'Verified architecture invariants, typed schemas, and human-approved decisions shared across sessions and collaborators.',
    highlights: [
      'Append-only revisions with explicit human diff sign-off gates',
      'Falsified decisions retire cleanly as Superseded without deletion',
    ],
  },
  {
    id: 'org',
    label: 'Organization',
    uriPrefix: 'gsc://org/',
    cadence: 'Institutional grammar',
    description:
      'Read-governed security policies, evaluation rubrics, and shared terminology inherited automatically by every project and runtime.',
    highlights: [
      'Zero manual prompt pasting—inherited deterministically on hydration',
      'Cryptographically signed provenance chain with open JSON-LD export',
    ],
  },
];

export const GSC_MEMORY_NODES: readonly GscMemoryNode[] = [
  {
    id: 'sess-hypothesis',
    tier: 'session',
    uri: 'gsc://session/run-842/hypothesis',
    title: 'Active Dual-Write Migration Patch',
    rev: 'rev 07',
    tokens: 184,
    rawEquivalentTokens: 4820,
    reviewer: 'Drafted by Planner Agent · Runtime A',
    status: 'active',
    inheritanceChain: [
      'gsc://org/chord-lab/shared-grammar',
      'gsc://project/memory-core/invariants',
      'gsc://session/run-842/hypothesis',
    ],
    summary:
      'Isolates the reversible dual-write adapter proposal before promotion into durable project invariants.',
    payload: {
      uri: 'gsc://session/run-842/hypothesis',
      mode: 'shadow-dual-write',
      rollbackSafe: true,
      pendingHumanApproval: true,
    },
    defaultPinned: true,
  },
  {
    id: 'sess-trace',
    tier: 'session',
    uri: 'gsc://session/run-842/eval-trace',
    title: 'Determinism Verification Trace',
    rev: 'rev 05',
    tokens: 142,
    rawEquivalentTokens: 3910,
    reviewer: 'Verified by Verifier Runtime · Suite B',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord-lab/eval-invariants',
      'gsc://project/memory-core/release-gate',
      'gsc://session/run-842/eval-trace',
    ],
    summary:
      'Compact assertion summary replacing 3,900 tokens of raw CI stack traces with addressable pass proofs.',
    payload: {
      uri: 'gsc://session/run-842/eval-trace',
      assertionsPassed: 148,
      p99LatencyMs: 14.2,
      divergentSeeds: 0,
    },
    defaultPinned: false,
  },
  {
    id: 'proj-invariants',
    tier: 'project',
    uri: 'gsc://project/memory-core/invariants',
    title: 'Memory Core Protocol Invariants',
    rev: 'rev 42',
    tokens: 216,
    rawEquivalentTokens: 11400,
    reviewer: 'Signed by M. Chen · Staff Researcher',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord-lab/shared-grammar',
      'gsc://project/memory-core/invariants',
    ],
    summary:
      'Canonical constraints governing revision immutability, zero silent overwrites, and reversible migrations.',
    payload: {
      uri: 'gsc://project/memory-core/invariants',
      immutability: 'append-only-revisions',
      citationPolicy: 'strict-uri-hash',
      verifiedBy: 'm.chen@chord.ai',
    },
    defaultPinned: true,
  },
  {
    id: 'proj-schema',
    tier: 'project',
    uri: 'gsc://project/memory-core/schema-v4',
    title: 'Typed Context Graph Schema',
    rev: 'rev 38',
    tokens: 264,
    rawEquivalentTokens: 9650,
    reviewer: 'Signed by E. Alvarez · Systems Lead',
    status: 'verified',
    inheritanceChain: [
      'gsc://org/chord-lab/shared-grammar',
      'gsc://project/memory-core/schema-v4',
    ],
    summary:
      'Machine-readable contract defining node scopes, semantic diff envelopes, and conflict predicates.',
    payload: {
      uri: 'gsc://project/memory-core/schema-v4',
      addressFormat: 'gsc://<scope>/<namespace>/<key>',
      maxHydrationFanout: 16,
      conflictMode: 'optimistic-branch',
    },
    defaultPinned: true,
  },
  {
    id: 'proj-gate',
    tier: 'project',
    uri: 'gsc://project/memory-core/release-gate',
    title: 'Human Verification Release Gate',
    rev: 'rev 41',
    tokens: 158,
    rawEquivalentTokens: 5400,
    reviewer: 'Signed by R. Patel · Safety Lead',
    status: 'pinned',
    inheritanceChain: [
      'gsc://org/chord-lab/eval-invariants',
      'gsc://project/memory-core/release-gate',
    ],
    summary:
      'Requires explicit human diff approval before any agent branch promotes from Session into Project scope.',
    payload: {
      uri: 'gsc://project/memory-core/release-gate',
      humanSignoffRequired: true,
      autoArchiveSuperseded: true,
      auditTrail: 'cryptographic-hash-chain',
    },
    defaultPinned: false,
  },
  {
    id: 'org-grammar',
    tier: 'org',
    uri: 'gsc://org/chord-lab/shared-grammar',
    title: 'Organization Shared Grammar',
    rev: 'rev 19',
    tokens: 192,
    rawEquivalentTokens: 14200,
    reviewer: 'Governed by Protocol Architecture Council',
    status: 'verified',
    inheritanceChain: ['gsc://org/chord-lab/shared-grammar'],
    summary:
      'Universal ontology and URI naming conventions inherited automatically across every subscribed client runtime.',
    payload: {
      uri: 'gsc://org/chord-lab/shared-grammar',
      visibility: 'org-read-only',
      namespaces: ['memory-core', 'eval-harness', 'sdk-clients'],
      retention: 'permanent',
    },
    defaultPinned: true,
  },
  {
    id: 'org-eval',
    tier: 'org',
    uri: 'gsc://org/chord-lab/eval-invariants',
    title: 'Global Evaluation & Provenance Policy',
    rev: 'rev 14',
    tokens: 174,
    rawEquivalentTokens: 8900,
    reviewer: 'Governed by Safety & Verification Group',
    status: 'verified',
    inheritanceChain: ['gsc://org/chord-lab/eval-invariants'],
    summary:
      'Ensures every generated claim cites a verifiable GSC revision hash rather than ungrounded model memory.',
    payload: {
      uri: 'gsc://org/chord-lab/eval-invariants',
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

// ── Chapter 03 · Lab Mode B: Temporal Compounding Scrubber (Day 1 -> Week 6) ─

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
        uri: 'gsc://org/chord-lab/shared-grammar',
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
        uri: 'gsc://project/memory-core/invariants',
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
        note: 'Forked by Verifier Runtime B as a reversible candidate.',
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
        uri: 'gsc://project/memory-core/invariants',
        tier: 'project',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 24',
        lifecycle: 'crystallized',
        note: 'Reused verbatim across 14 sessions with zero drift.',
      },
      {
        id: 't-2',
        uri: 'gsc://project/memory-core/cache-v1',
        tier: 'project',
        title: 'Naive Single-Pass Cache Assumption',
        rev: 'rev 09',
        lifecycle: 'superseded',
        note: 'Superseded by rev 26 dual-write proof; excluded from active prompts.',
      },
      {
        id: 't-4',
        uri: 'gsc://project/memory-core/dual-write',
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
    headline: 'New collaborators and agents hydrate weeks of proof in 1.1k tokens',
    narrative:
      'A teammate joining on Day 28 opens a fresh session and immediately inherits every verified constraint without reading 40,000 words of prior chat logs.',
    reusedKnowledgePct: 86,
    hydratedTokens: 1090,
    supersededCount: 2,
    records: [
      {
        id: 't-1',
        uri: 'gsc://project/memory-core/invariants',
        tier: 'project',
        title: 'Migration Objective & Latency Budget',
        rev: 'rev 37',
        lifecycle: 'crystallized',
        note: 'Anchor invariant shared by 4 concurrent human & agent actors.',
      },
      {
        id: 't-4',
        uri: 'gsc://project/memory-core/dual-write',
        tier: 'project',
        title: 'Reversible Dual-Write Architecture',
        rev: 'rev 38',
        lifecycle: 'crystallized',
        note: 'Passed shadow traffic rollout with 0.0% write divergence.',
      },
      {
        id: 't-5',
        uri: 'gsc://project/memory-core/release-gate',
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
        uri: 'gsc://org/chord-lab/migration-pattern',
        tier: 'org',
        title: 'Zero-Downtime Dual-Write Standard',
        rev: 'rev 42',
        lifecycle: 'crystallized',
        note: 'Elevated to Organization tier; inherited by all subscribed teams.',
      },
      {
        id: 't-1',
        uri: 'gsc://project/memory-core/invariants',
        tier: 'project',
        title: 'Memory Core Protocol Invariants',
        rev: 'rev 42',
        lifecycle: 'crystallized',
        note: 'Locked with full cryptographic provenance chain.',
      },
      {
        id: 't-2',
        uri: 'gsc://project/memory-core/cache-v1',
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

// ── Chapter 03 · Lab Mode C: Multi-Agent Concurrency & Human Legibility ──────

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
      targetUri: 'gsc://project/memory-core/invariants',
      status: 'synced',
      lastAction: 'Holding clean read snapshot at rev 42',
    },
    {
      id: 'wam-arch',
      name: 'Planner Runtime · A',
      role: 'Autonomous Planner',
      targetUri: 'gsc://project/memory-core/invariants',
      status: 'synced',
      lastAction: 'Listening to invariant subscription stream',
    },
    {
      id: 'wam-verify',
      name: 'Verifier Runtime · B',
      role: 'Invariant Prover',
      targetUri: 'gsc://project/memory-core/invariants',
      status: 'synced',
      lastAction: 'All 148 deterministic checks verified at rev 42',
    },
    {
      id: 'sdk-client',
      name: 'CLI Watch Client',
      role: 'Subscribed Runtime',
      targetUri: 'gsc://project/memory-core/invariants',
      status: 'synced',
      lastAction: 'Streaming live addressable snapshot at rev 42',
    },
  ],
  activityLog: [
    'rev 42 · All 4 human and runtime actors anchored to gsc://project/memory-core/invariants.',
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
              lastAction:
                'Inspecting non-destructive semantic diff between Branch #A and #B',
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
          ? 'Branch #B (Verifier Runtime · batch_window: 120ms)'
          : 'Branch #A (Planner Runtime · batch_window: 500ms)';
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

// ── Chapter 05: Protocol Guarantees & Typed SDK ──────────────────────────────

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
      'Every verified fact, specification, and decision carries a canonical gsc:// address and immutable revision hash—so runtimes retrieve exact context rather than guessing across fuzzy vector chunks.',
    proofLine: 'O(1) URI resolution · Zero silent truncation',
  },
  {
    index: '02',
    title: 'Lossless Temporal Lineage',
    description:
      'When assumptions change weeks later, GSC appends a new verified revision and archives the prior belief as Superseded—keeping active context razor-sharp while preserving complete institutional memory.',
    proofLine: 'Append-only revision graph · Full rollback & diff audit',
  },
  {
    index: '03',
    title: 'Model-Agnostic Open Portability',
    description:
      'Your persistent memory belongs to your team, not to any single model vendor or application surface. Hydrate the same structured gsc:// graph from any CLI, agent framework, or custom runtime.',
    proofLine: 'Typed JSON-LD export · Zero vendor lock-in',
  },
];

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

const gsc = createGscClient({ namespace: 'memory-core' });

const context = await gsc.hydrate({
  addresses: [
    'gsc://org/chord-lab/shared-grammar',
    'gsc://project/memory-core/invariants',
    'gsc://session/run-842/hypothesis',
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
      "uri": "gsc://org/chord-lab/shared-grammar",
      "rev": 19,
      "verified": true
    },
    {
      "uri": "gsc://project/memory-core/invariants",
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
      'Runtimes propose non-destructive typed patches against a pinned base revision, routing conflicts to human sign-off.',
    code: `const proposal = await gsc.proposeDiff({
  target: 'gsc://project/memory-core/invariants',
  baseRevision: 42,
  actor: 'runtime://verifier/suite-b',
  patch: {
    batchWindowMs: 120,
    rollbackGuarantee: 'reversible-dual-write',
  },
  evidenceUri: 'gsc://session/run-842/eval-trace',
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
    endpointMeta: 'gsc.watch() · Multi-runtime synchronization',
    description:
      'Subscribe concurrent agents, CLIs, and dashboards to atomic revision commits without polling or state drift.',
    code: `const unsubscribe = gsc.watch(
  'gsc://project/memory-core/*',
  (commit) => {
    runtime.reconcileInvariants({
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
    "gsc://project/memory-core/invariants"
  ],
  "archivedUris": [],
  "fanoutActors": 4
}`,
  },
];

// ── Chapter 06: Independent Open-Protocol Access Pathways ────────────────────

export const GSC_ACCESS_PATHWAYS: readonly {
  id: string;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}[] = [
  {
    id: 'github',
    kicker: 'Open Source',
    title: 'Explore CHORD on GitHub',
    description:
      'Inspect open protocol schemas, reference implementations, and active repositories maintained by CHORD AI.',
    ctaLabel: 'Open GitHub Hub',
    href: '/developers/open-source',
  },
  {
    id: 'research',
    kicker: 'Foundations',
    title: 'Read Research Overview',
    description:
      'Explore the systems theory behind addressable memory graphs, reusable cognitive operators, and verifiable state.',
    ctaLabel: 'Explore Research',
    href: '/research',
  },
  {
    id: 'careers',
    kicker: 'Build With Us',
    title: 'Join the Founding Team',
    description:
      'Work directly on open context protocols, distributed storage primitives, and long-horizon memory infrastructure.',
    ctaLabel: 'View Careers',
    href: '/company/careers',
  },
];

// ── OpenAI-Style Release Page Metadata & Placeholder Registry ────────────────
// Zero AI-generated images: every visual slot renders a clean, swappable light
// placeholder plate until production captures or diagrams are dropped in.

export const GSC_GITHUB_REPO_URL = 'https://github.com/CHORD-ai-org/GSC';

export interface GscVisualPlaceholderSpec {
  id: string;
  figureNumber: string;
  uri: string;
  title: string;
  caption: string;
  aspectRatio: '16:9' | '16:10';
  reservedHint: string;
  alt: string;
  src: string | null;
}

export const GSC_HERO_VISUAL_SLOT: GscVisualPlaceholderSpec = {
  id: 'hero-overview',
  figureNumber: 'Fig. 00',
  uri: 'gsc://visual/protocol-architecture-hero',
  title: 'Global Shared Context — Protocol Overview Visual',
  caption:
    'Fig. 00 — Reserved 16:9 hero plate for the Global Shared Context architecture illustration or product film still.',
  aspectRatio: '16:9',
  reservedHint: 'Reserved 16:9 visual placeholder · public/images/gsc/hero-overview.png',
  alt: 'Global Shared Context protocol architecture overview visual placeholder',
  src: null,
};

export interface GscReleaseAnchor {
  id: string;
  label: string;
}

export const GSC_RELEASE_ANCHORS: readonly GscReleaseAnchor[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'examples', label: 'Examples' },
  { id: 'evaluations', label: 'Evaluations' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'protocol-sdk', label: 'Protocol & SDK' },
  { id: 'faq', label: 'FAQ' },
] as const;

export const GSC_OVERVIEW_METRICS: readonly {
  value: string;
  label: string;
  detail: string;
}[] = [
  {
    value: '98%+',
    label: 'Token reduction at session 30',
    detail: 'Surgical URI hydration vs. raw chat replay',
  },
  {
    value: '0',
    label: 'Silent concurrent overwrites',
    detail: 'Optimistic branch isolation & diff sign-off',
  },
  {
    value: '3 tiers',
    label: 'Governed memory strata',
    detail: 'Session, Project, and Organization scopes',
  },
] as const;

export interface GscRelatedReleaseCard {
  id: string;
  category: string;
  title: string;
  summary: string;
  href: string;
  figureNumber: string;
  placeholderLabel: string;
  src: string | null;
}

export const GSC_RELATED_RELEASES: readonly GscRelatedReleaseCard[] = [
  {
    id: 'open-source',
    category: 'Developers',
    title: 'CHORD-ai-org Open Source Hub',
    summary:
      'Browse GSC, MCP bridges, browser extensions, and live public repositories.',
    href: '/developers/open-source',
    figureNumber: 'Plate A',
    placeholderLabel: 'Reserved 16:10 cover · Open Source Ecosystem',
    src: null,
  },
  {
    id: 'research',
    category: 'Research',
    title: 'CHORD AI Lab Technical Reports',
    summary:
      'Read our foundational research on agent frameworks, world models, and verifiable memory.',
    href: '/research',
    figureNumber: 'Plate B',
    placeholderLabel: 'Reserved 16:10 cover · CHORD AI Research',
    src: null,
  },
  {
    id: 'enterprise',
    category: 'Enterprise',
    title: 'Custom Deployment & Governance',
    summary:
      'Deploy governed shared-context infrastructure inside private enterprise environments.',
    href: '/enterprise',
    figureNumber: 'Plate C',
    placeholderLabel: 'Reserved 16:10 cover · Enterprise Infrastructure',
    src: null,
  },
] as const;

