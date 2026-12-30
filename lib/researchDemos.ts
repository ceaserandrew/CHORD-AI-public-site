export type DelegationMode = 'transcript' | 'state-graph';

export interface DelegationStage {
  index: string;
  id: 'planner' | 'researcher' | 'verifier' | 'synthesizer';
  label: string;
  role: string;
  transcriptAction: string;
  stateGraphAction: string;
}

export interface DelegationStageSnapshot extends DelegationStage {
  status: 'completed' | 'active' | 'pending';
  payloadMultiple: number;
  provenancePct: number;
}

export interface DelegationSimulationResult {
  mode: DelegationMode;
  activeStageIndex: number;
  activeStage: DelegationStageSnapshot;
  stages: DelegationStageSnapshot[];
  contextOverheadLabel: string;
  provenanceClarityPct: number;
  conflictIsolationLabel: string;
  observation: string;
}

export const DELEGATION_STAGES: readonly DelegationStage[] = [
  {
    index: '01',
    id: 'planner',
    label: 'Planner',
    role: 'Task Decomposition',
    transcriptAction: 'Appends full specification and rationale to linear message history.',
    stateGraphAction: 'Writes typed goal constraints into an addressable root state node.',
  },
  {
    index: '02',
    id: 'researcher',
    label: 'Researcher',
    role: 'Evidence Retrieval',
    transcriptAction: 'Re-ingests entire prior chat plus raw tool dumps on every turn.',
    stateGraphAction: 'Reads scoped goal slice and attaches cited evidence refs to leaf nodes.',
  },
  {
    index: '03',
    id: 'verifier',
    label: 'Verifier',
    role: 'Constraint Audit',
    transcriptAction: 'Scans sprawling transcript; subtle premise edits become hard to trace.',
    stateGraphAction: 'Diffs mutated fields directly against root invariants with full lineage.',
  },
  {
    index: '04',
    id: 'synthesizer',
    label: 'Synthesizer',
    role: 'Artifact Assembly',
    transcriptAction: 'Summarizes noisy multi-turn log with compounding context dilution.',
    stateGraphAction: 'Compiles verified state slices into a clean, auditable final artifact.',
  },
] as const;

const TRANSCRIPT_PAYLOAD_CURVE = [1.0, 2.3, 4.1, 6.8] as const;
const TRANSCRIPT_PROVENANCE_CURVE = [92, 74, 56, 39] as const;

const STATE_GRAPH_PAYLOAD_CURVE = [1.0, 1.2, 1.3, 1.4] as const;
const STATE_GRAPH_PROVENANCE_CURVE = [98, 97, 96, 96] as const;

export function computeDelegationMetrics(
  mode: DelegationMode,
  stageIndex: number
): DelegationSimulationResult {
  const clampedIndex = Math.max(0, Math.min(DELEGATION_STAGES.length - 1, Math.floor(stageIndex)));
  const payloadCurve = mode === 'transcript' ? TRANSCRIPT_PAYLOAD_CURVE : STATE_GRAPH_PAYLOAD_CURVE;
  const provenanceCurve =
    mode === 'transcript' ? TRANSCRIPT_PROVENANCE_CURVE : STATE_GRAPH_PROVENANCE_CURVE;

  const stages: DelegationStageSnapshot[] = DELEGATION_STAGES.map((stage, idx) => ({
    ...stage,
    status: idx < clampedIndex ? 'completed' : idx === clampedIndex ? 'active' : 'pending',
    payloadMultiple: payloadCurve[idx],
    provenancePct: provenanceCurve[idx],
  }));

  const activeStage = stages[clampedIndex];

  return {
    mode,
    activeStageIndex: clampedIndex,
    activeStage,
    stages,
    contextOverheadLabel: `${activeStage.payloadMultiple.toFixed(1)}x`,
    provenanceClarityPct: activeStage.provenancePct,
    conflictIsolationLabel:
      mode === 'transcript' ? 'Implicit · Shared Prompt' : 'Scoped · Typed Vein',
    observation:
      mode === 'transcript' ? activeStage.transcriptAction : activeStage.stateGraphAction,
  };
}

export interface HorizonDriftPoint {
  step: number;
  unconstrainedDrift: number;
  groundedDrift: number;
  activeDrift: number;
  isCheckpoint: boolean;
}

export type HorizonStabilityBand = 'Bounded Stability' | 'Moderate Drift' | 'Silent Divergence';

export interface HorizonDriftSimulationResult {
  horizonStep: number;
  groundedCheckpoints: boolean;
  points: HorizonDriftPoint[];
  currentPoint: HorizonDriftPoint;
  driftReductionPct: number;
  stabilityBand: HorizonStabilityBand;
  checkpointCountReached: number;
}

const UNCONSTRAINED_DRIFT_CURVE = [
  0.04, 0.08, 0.13, 0.19, 0.26, 0.34, 0.43, 0.51, 0.59, 0.66, 0.72, 0.78,
] as const;

const GROUNDED_DRIFT_CURVE = [
  0.04, 0.07, 0.11, 0.06, 0.09, 0.12, 0.15, 0.07, 0.1, 0.13, 0.16, 0.08,
] as const;

export function computeHorizonDriftSeries(
  horizonStep: number,
  groundedCheckpoints: boolean
): HorizonDriftSimulationResult {
  const clampedStep = Math.max(1, Math.min(12, Math.round(horizonStep)));

  const points: HorizonDriftPoint[] = UNCONSTRAINED_DRIFT_CURVE.map((unconstrainedDrift, idx) => {
    const step = idx + 1;
    const groundedDrift = GROUNDED_DRIFT_CURVE[idx];
    const activeDrift = groundedCheckpoints ? groundedDrift : unconstrainedDrift;
    return {
      step,
      unconstrainedDrift,
      groundedDrift,
      activeDrift,
      isCheckpoint: step % 4 === 0,
    };
  });

  const currentPoint = points[clampedStep - 1];
  const rawReduction =
    currentPoint.unconstrainedDrift > 0
      ? ((currentPoint.unconstrainedDrift - currentPoint.groundedDrift) /
          currentPoint.unconstrainedDrift) *
        100
      : 0;
  const driftReductionPct = groundedCheckpoints ? Math.max(0, Math.round(rawReduction)) : 0;

  let stabilityBand: HorizonStabilityBand = 'Bounded Stability';
  if (currentPoint.activeDrift >= 0.4) {
    stabilityBand = 'Silent Divergence';
  } else if (currentPoint.activeDrift >= 0.18) {
    stabilityBand = 'Moderate Drift';
  }

  const checkpointCountReached = groundedCheckpoints ? Math.floor(clampedStep / 4) : 0;

  return {
    horizonStep: clampedStep,
    groundedCheckpoints,
    points,
    currentPoint,
    driftReductionPct,
    stabilityBand,
    checkpointCountReached,
  };
}

export type WorkspaceParadigm = 'linear-chat' | 'artifact-workspace';

export interface WorkspaceParadigmMetrics {
  paradigm: WorkspaceParadigm;
  title: string;
  subtitle: string;
  contextSwitches: string;
  parallelBranches: string;
  artifactClarity: string;
  frictionNote: string;
  principles: readonly string[];
}

export function computeWorkspaceParadigm(paradigm: WorkspaceParadigm): WorkspaceParadigmMetrics {
  if (paradigm === 'linear-chat') {
    return {
      paradigm: 'linear-chat',
      title: 'Linear Transcript Stream',
      subtitle: 'Single-column chronological feed where intermediate edits scroll out of view.',
      contextSwitches: '14 / task',
      parallelBranches: '01 active thread',
      artifactClarity: 'Buried in feed',
      frictionNote:
        'Revising an earlier premise forces manual copy-paste or repeating constraints downstream.',
      principles: [
        'Reasoning, drafts, and questions compete inside one vertical stream.',
        'Comparing alternative hypotheses requires scrolling back through prior turns.',
      ],
    };
  }

  return {
    paradigm: 'artifact-workspace',
    title: 'Artifact-Native Spatial Surface',
    subtitle: 'Conversation branches anchor directly to live versioned artifacts side by side.',
    contextSwitches: '03 / task',
    parallelBranches: '03 pinned views',
    artifactClarity: 'Live structural diff',
    frictionNote:
      'Human intent and machine revisions remain inspectable in parallel without losing lineage.',
    principles: [
      'Exploratory branches stay attached to the exact section they critique.',
      'Provenance, diffs, and open questions remain visible without scrolling.',
    ],
  };
}

export type CalibrationBand = 'autonomous' | 'self-critique' | 'clarify';

export interface CalibrationProbe {
  id: string;
  label: string;
  uncertainty: number;
  band: CalibrationBand;
  bandLabel: string;
}

export interface EpistemicCalibrationResult {
  threshold: number;
  primaryUncertainty: number;
  primaryBand: CalibrationBand;
  primaryBandLabel: string;
  primaryGuidance: string;
  probes: CalibrationProbe[];
  autonomousCount: number;
  critiqueCount: number;
  clarifyCount: number;
  estimatedErrorCatchPct: number;
  humanInterruptionPct: number;
}

const CALIBRATION_PROBES = [
  { id: 'spec-lookup', label: 'Verified specification lookup', uncertainty: 0.18 },
  { id: 'cross-module', label: 'Cross-module architectural inference', uncertainty: 0.44 },
  { id: 'ambiguous-goal', label: 'Ambiguous user constraint trade-off', uncertainty: 0.62 },
  { id: 'external-premise', label: 'Unverified external system assumption', uncertainty: 0.81 },
] as const;

const FOCAL_UNCERTAINTY = 0.52;

function classifyBand(uncertainty: number, threshold: number): CalibrationBand {
  if (uncertainty <= threshold - 0.12) {
    return 'autonomous';
  }
  if (uncertainty <= threshold + 0.12) {
    return 'self-critique';
  }
  return 'clarify';
}

function getBandLabel(band: CalibrationBand): string {
  if (band === 'autonomous') return 'Autonomous Proceed';
  if (band === 'self-critique') return 'Bounded Self-Critique';
  return 'Targeted Human Clarification';
}

export function evaluateEpistemicCalibration(threshold: number): EpistemicCalibrationResult {
  const clampedThreshold = Math.round(Math.max(0.15, Math.min(0.85, threshold)) * 100) / 100;

  const probes: CalibrationProbe[] = CALIBRATION_PROBES.map((probe) => {
    const band = classifyBand(probe.uncertainty, clampedThreshold);
    return {
      ...probe,
      band,
      bandLabel: getBandLabel(band),
    };
  });

  const primaryBand = classifyBand(FOCAL_UNCERTAINTY, clampedThreshold);
  const primaryBandLabel = getBandLabel(primaryBand);

  const primaryGuidance =
    primaryBand === 'autonomous'
      ? 'High autonomy tolerance: agent executes immediately while logging verifiable trace hooks.'
      : primaryBand === 'self-critique'
        ? 'Balanced verification zone: agent runs a single cost-bounded critique pass before acting.'
        : 'Conservative epistemic guard: agent pauses and asks a targeted clarifying question instead of guessing.';

  const autonomousCount = probes.filter((p) => p.band === 'autonomous').length;
  const critiqueCount = probes.filter((p) => p.band === 'self-critique').length;
  const clarifyCount = probes.filter((p) => p.band === 'clarify').length;

  // Lower threshold => higher error catch and more frequent human clarification
  const normalizedStrictness = (0.85 - clampedThreshold) / 0.7;
  const estimatedErrorCatchPct = Math.round(58 + normalizedStrictness * 37);
  const humanInterruptionPct = Math.round(10 + normalizedStrictness * 54);

  return {
    threshold: clampedThreshold,
    primaryUncertainty: FOCAL_UNCERTAINTY,
    primaryBand,
    primaryBandLabel,
    primaryGuidance,
    probes,
    autonomousCount,
    critiqueCount,
    clarifyCount,
    estimatedErrorCatchPct,
    humanInterruptionPct,
  };
}

export interface ResearchMonographCard {
  id: string;
  index: string;
  category: string;
  title: string;
  excerpt: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const RESEARCH_MONOGRAPHS: readonly ResearchMonographCard[] = [
  {
    id: 'grounded-reasoning',
    index: 'Plate 01',
    category: 'World Models & State',
    title: 'Grounded Long-Horizon Reasoning',
    excerpt:
      'Studying why fluent chain-of-thought drifts silently over extended horizons, and how structured external checkpoints preserve causal invariants.',
    caption: 'Linear optical calibration study — sequential stability across extended steps.',
    imageSrc: '/images/research/plate-grounding.jpg',
    imageAlt:
      'Minimalist studio photograph of translucent optical quartz lenses and frosted glass plates aligned in rhythmic linear sequence on a bright neutral plinth.',
  },
  {
    id: 'artifact-surfaces',
    index: 'Plate 02',
    category: 'Human–Computer Interaction',
    title: 'Artifact-First Human Interfaces',
    excerpt:
      'Moving beyond disposable linear chat threads toward calm spatial surfaces where human judgment, live diffs, and reasoning provenance coexist.',
    caption: 'Layered glass depth study — parallel context without cognitive clutter.',
    imageSrc: '/images/research/plate-surfaces.jpg',
    imageAlt:
      'Minimalist architectural studio photograph of layered translucent frosted glass sheets arranged at staggered spatial depths over a pure white background.',
  },
  {
    id: 'open-methodology',
    index: 'Plate 03',
    category: 'Open Lab Architecture',
    title: 'Open Reproducible Methodologies',
    excerpt:
      'Publishing verifiable protocols, negative findings, and modular abstractions openly so independent engineering teams can inspect every premise.',
    caption: 'Modular porcelain and prism lattice — transparent, inspectable system primitives.',
    imageSrc: '/images/research/plate-open.jpg',
    imageAlt:
      'Minimalist scientific studio sculpture of matte white porcelain geometric blocks and clear optical prisms arranged in an open modular lattice.',
  },
] as const;
