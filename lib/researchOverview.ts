import { isRouteInPlanning } from './navigation';

export type ResearchDomainId =
  | 'agent-frameworks'
  | 'llms-world-models'
  | 'hci-innovation'
  | 'meta-cognition';

export type ResearchDomainFilter = 'all' | ResearchDomainId;

export type ForthcomingStatus = 'Forthcoming' | 'In Preparation';

export interface ResearchSystemRef {
  name: string;
  href: string;
  role: string;
}

export interface ResolvedResearchSystemRef extends ResearchSystemRef {
  isPlanned: boolean;
}

export interface ResearchDomain {
  id: ResearchDomainId;
  index: string;
  shortLabel: string;
  title: string;
  summary: string;
  coreQuestions: readonly string[];
  methodology: string;
  relatedSystems: readonly ResearchSystemRef[];
}

export interface ForthcomingReportSlot {
  code: string;
  domainId: ResearchDomainId;
  domainLabel: string;
  status: ForthcomingStatus;
  targetWindow: string;
  title: string;
  inquiry: string;
  plannedScope: readonly string[];
}

export interface DualArmEntity {
  id: 'lab' | 'group';
  name: string;
  designation: string;
  focus: string;
  output: string;
}

export const RESEARCH_MANIFESTO = {
  eyebrow: 'CHORD AI Lab · Research Overview',
  accessionCode: 'Lab Monograph · 02026',
  headline: 'Studying the structures that let humans and machines think together.',
  lead: 'CHORD AI Lab is the non-profit research arm of CHORD AI. Alongside the commercial CHORD AI Group, we investigate the internal mechanisms of foundation models, multi-agent coordination, human–computer interaction, and meta-cognitive architecture.',
  secondaryNote:
    'We treat research and system building as a single feedback loop: open inquiry shapes durable software, and real operational friction sharpens what we choose to study next.',
  coda: 'Just dive into Patterns, and let it Happen.',
  signature: 'ceaserzhao · 02026.12.28',
} as const;

export const RESEARCH_DUAL_ARM: readonly DualArmEntity[] = [
  {
    id: 'lab',
    name: 'CHORD AI Lab',
    designation: 'Non-profit Research Arm',
    focus:
      'Long-horizon inquiry into agent frameworks, internal representations of LLMs and world models, HCI paradigms, and meta-cognition frameworks.',
    output: 'Working papers, open frameworks, and verifiable conceptual prototypes.',
  },
  {
    id: 'group',
    name: 'CHORD AI Group',
    designation: 'Commercial & Systems Arm',
    focus:
      'Translating validated research structures into independent production systems, persistent context infrastructure, and enterprise deployments.',
    output: 'Independent live systems including Thylas, GSC, and CHORD for Business.',
  },
] as const;

export const RESEARCH_DOMAINS: readonly ResearchDomain[] = [
  {
    id: 'agent-frameworks',
    index: '01',
    shortLabel: 'Agent Frameworks',
    title: 'Agent Frameworks & Collaborative Orchestration',
    summary:
      'Designing structured protocols that allow multiple specialized agents and human collaborators to coordinate over shared, addressable state rather than fragile message loops.',
    coreQuestions: [
      'How can multiple agents read and mutate shared working memory without collapsing into noisy transcript replay?',
      'What delegation boundaries preserve human judgment while allowing reliable multi-step execution?',
      'How do we make agent reasoning traces and artifact diffs verifiable after the fact?',
    ],
    methodology:
      'Formal state-graph abstractions paired with live orchestration studies across Global Shared Context and multi-agent workspaces.',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Dialogue Workspace' },
      { name: 'GSC', href: '/products/gsc', role: 'Shared Context Layer' },
      { name: 'WAM', href: '/products/wam', role: 'Agent Orchestration' },
    ],
  },
  {
    id: 'llms-world-models',
    index: '02',
    shortLabel: 'LLMs & World Models',
    title: 'Internal Mechanisms of LLMs & World Models',
    summary:
      'Probing how language models and world models form internal abstractions, maintain causal consistency across long contexts, and break down outside familiar distributions.',
    coreQuestions: [
      'Which internal representations carry structural invariants across multi-turn reasoning versus surface pattern matching?',
      'How can symbolic external state in shared memory couple cleanly with latent world-model transitions?',
      'Where do current language models silently fabricate coherence when environmental constraints shift?',
    ],
    methodology:
      'Controlled mechanistic probes, compositional generalization evaluations, and comparative stress tests across long-horizon state transitions.',
    relatedSystems: [
      { name: 'GSC', href: '/products/gsc', role: 'Context Provenance' },
      { name: 'WAM', href: '/products/wam', role: 'World & Agent Modeling' },
    ],
  },
  {
    id: 'hci-innovation',
    index: '03',
    shortLabel: 'HCI Innovation',
    title: 'Human–Computer Interaction Innovation',
    summary:
      'Moving past linear chat transcripts toward artifact-native, spatial, and continuous interfaces where human intent and machine reasoning co-evolve transparently.',
    coreQuestions: [
      'What interaction primitives replace scrolling text threads when humans and agents co-author complex artifacts?',
      'How can interfaces surface provenance, branching alternatives, and uncertainty without overwhelming working memory?',
      'How should interaction cadence adapt across exploratory thinking, rapid execution, and careful review?',
    ],
    methodology:
      'Research-through-design prototyping, instrumenting live human–agent workflows, and iterative convergence critiques.',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Artifact Dialogue UI' },
      { name: 'Rym', href: '/products/rym', role: 'Spatial Interaction Surface' },
    ],
  },
  {
    id: 'meta-cognition',
    index: '04',
    shortLabel: 'Meta-Cognition',
    title: 'Meta-Cognition & Convergence Frameworks',
    summary:
      'Investigating how intelligent systems—and the human teams guiding them—monitor uncertainty, critique their own premises, and converge toward coherent architectures.',
    coreQuestions: [
      'How can an agent recognize epistemic uncertainty early enough to request clarification instead of guessing fluently?',
      'What lightweight reflection loops measurably reduce compounding errors across multi-stage tasks?',
      'How do organizational convergence principles keep diverse research threads unified into one coherent architecture?',
    ],
    methodology:
      'Epistemic calibration experiments, structured self-critique protocols, and cross-product convergence design reviews.',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Structured Reasoning' },
      { name: 'GSC', href: '/products/gsc', role: 'Memory Verification' },
      { name: 'WAM', href: '/products/wam', role: 'Reflective Orchestration' },
    ],
  },
] as const;

export const FORTHCOMING_REPORTS: readonly ForthcomingReportSlot[] = [
  {
    code: 'CHORD-TR-01',
    domainId: 'agent-frameworks',
    domainLabel: 'Agent Frameworks',
    status: 'Forthcoming',
    targetWindow: '02026 · Upcoming',
    title: 'Global Shared Context: Addressable Memory Veins for Multi-Agent Collaboration',
    inquiry:
      'Examines how scoped, provenance-tracked memory layers replace redundant prompt copying when multiple agents collaborate across long-lived tasks.',
    plannedScope: [
      'Formal memory scope hierarchy (session, workspace, and durable organizational veins).',
      'Conflict resolution semantics when concurrent agents update overlapping artifacts.',
      'Comparative latency and context-fidelity evaluation against append-only transcript passing.',
    ],
  },
  {
    code: 'CHORD-TR-02',
    domainId: 'hci-innovation',
    domainLabel: 'HCI Innovation',
    status: 'Forthcoming',
    targetWindow: '02026 · Upcoming',
    title: 'Beyond Linear Chat: Artifact-Native Dialogue Surfaces in Thylas',
    inquiry:
      'Investigates interface architectures where conversation branches attach directly to live structured artifacts rather than disappearing in a vertical feed.',
    plannedScope: [
      'Taxonomy of cognitive friction points in single-stream chat interfaces.',
      'Design principles for simultaneous side-by-side reasoning, diffing, and provenance inspection.',
      'Qualitative workflow patterns observed during early human–agent co-authoring.',
    ],
  },
  {
    code: 'CHORD-TR-03',
    domainId: 'llms-world-models',
    domainLabel: 'LLMs & World Models',
    status: 'In Preparation',
    targetWindow: '02026 · In Preparation',
    title: 'Latent State Stability Across Long-Horizon Language Model Reasoning',
    inquiry:
      'Studies how internal model representations drift across extended multi-step chains and what structural checkpoints restore state fidelity.',
    plannedScope: [
      'Diagnostic probes measuring constraint retention across branching reasoning steps.',
      'Characterization of silent coherence failures versus overt contradiction.',
      'Lightweight external grounding hooks connecting latent inference to verifiable state.',
    ],
  },
  {
    code: 'CHORD-TR-04',
    domainId: 'meta-cognition',
    domainLabel: 'Meta-Cognition',
    status: 'In Preparation',
    targetWindow: '02026 · In Preparation',
    title: 'Epistemic Calibration and Structured Reflection in Collaborative Agents',
    inquiry:
      'Explores explicit meta-cognitive checkpoints that help agents distinguish verified workspace facts from unverified assumptions prior to taking action.',
    plannedScope: [
      'Calibration criteria for deciding between autonomous continuation and targeted human clarification.',
      'Cost-bounded critique loops designed to prevent degenerate over-thinking.',
      'Evaluation rubric measuring error catch rate without degrading interaction fluency.',
    ],
  },
  {
    code: 'CHORD-TR-05',
    domainId: 'agent-frameworks',
    domainLabel: 'Agent Frameworks',
    status: 'Forthcoming',
    targetWindow: '02026 · Upcoming',
    title: 'Delegation Boundaries and Verifiable Handoffs in Human–Agent Teams',
    inquiry:
      'Defines explicit responsibility contracts and inspectable checkpoints when tasks transition between human judgment and autonomous agent execution.',
    plannedScope: [
      'Permission and reversibility tiers for multi-agent tool execution.',
      'Compact handoff summaries that preserve decision rationale without raw log bloat.',
      'Patterns for graceful recovery when downstream sub-agents encounter ambiguous specs.',
    ],
  },
  {
    code: 'CHORD-TR-06',
    domainId: 'llms-world-models',
    domainLabel: 'LLMs & World Models',
    status: 'In Preparation',
    targetWindow: '02026 · In Preparation',
    title: 'Coupling Language Abstractions with Grounded World-Model Priors',
    inquiry:
      'Investigates architectural bridges between symbolic linguistic planning and structured spatial or physical environment models.',
    plannedScope: [
      'Shared interface schemas between linguistic planners and predictive state simulators.',
      'Failure analysis where text-only priors diverge from causal world constraints.',
      'Design implications for future WAM and spatial interaction research.',
    ],
  },
] as const;

export const RESEARCH_DOMAIN_FILTERS: readonly {
  id: ResearchDomainFilter;
  label: string;
}[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'agent-frameworks', label: 'Agent Frameworks' },
  { id: 'llms-world-models', label: 'LLMs & World Models' },
  { id: 'hci-innovation', label: 'HCI Innovation' },
  { id: 'meta-cognition', label: 'Meta-Cognition' },
] as const;

export const RESEARCH_COLLABORATION_ROLES: readonly {
  title: string;
  location: string;
  focus: string;
}[] = [
  {
    title: 'Agent Collaboration Researcher',
    location: 'Remote',
    focus: 'Multi-agent coordination protocols, delegation boundaries, and shared context architecture.',
  },
  {
    title: 'Meta-Cognition Framework Researcher',
    location: 'Remote',
    focus: 'Epistemic calibration, self-monitoring loops, and reflective reasoning architectures.',
  },
  {
    title: 'Convergence Researcher',
    location: 'Chengdu',
    focus: 'Cross-system convergence design alongside Ceaser across CHORD AI Lab and Group systems.',
  },
] as const;

/**
 * Pure filter returning Forthcoming publication slots matching the selected research domain.
 */
export function filterForthcomingReports(
  reports: readonly ForthcomingReportSlot[],
  domainFilter: ResearchDomainFilter
): ForthcomingReportSlot[] {
  if (domainFilter === 'all') {
    return [...reports];
  }
  return reports.filter((report) => report.domainId === domainFilter);
}

/**
 * Pure tally of Forthcoming publication slots across all domains and each individual domain.
 */
export function countReportsByDomain(
  reports: readonly ForthcomingReportSlot[]
): Record<ResearchDomainFilter, number> {
  const counts: Record<ResearchDomainFilter, number> = {
    all: reports.length,
    'agent-frameworks': 0,
    'llms-world-models': 0,
    'hci-innovation': 0,
    'meta-cognition': 0,
  };

  for (const report of reports) {
    counts[report.domainId] += 1;
  }

  return counts;
}

/**
 * Pure resolver classifying connected systems against the canonical site route registry
 * so live systems link cleanly while unbuilt systems remain muted "In Planning".
 */
export function resolveResearchSystemLinks(
  systems: readonly ResearchSystemRef[]
): ResolvedResearchSystemRef[] {
  return systems.map((sys) => ({
    ...sys,
    isPlanned: isRouteInPlanning(sys.href),
  }));
}

/**
 * Pure formatter for tabular Forthcoming slot counts.
 */
export function formatSlotCount(count: number): string {
  const safe = Math.max(0, Math.floor(count));
  const padded = String(safe).padStart(2, '0');
  return `${padded} ${safe === 1 ? 'forthcoming slot' : 'forthcoming slots'}`;
}
