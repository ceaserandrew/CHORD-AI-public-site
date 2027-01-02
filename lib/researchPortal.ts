import {
  FORTHCOMING_REPORTS,
  RESEARCH_DOMAINS,
  type ForthcomingStatus,
  type ResearchDomainFilter,
  type ResearchDomainId,
  type ResearchSystemRef,
} from './researchOverview';

export type ResearchAreaIconKey =
  | 'network'
  | 'cpu'
  | 'layers'
  | 'compass'
  | 'book-open'
  | 'shield-check'
  | 'grid';

export interface ResearchAreaDetail {
  slug: ResearchDomainId;
  index: string;
  icon: ResearchAreaIconKey;
  shortLabel: string;
  title: string;
  cardDescription: string;
  introParagraphs: readonly [string, string];
  coreQuestions: readonly string[];
  methodology: string;
  relatedSystems: readonly ResearchSystemRef[];
}

export interface ResearchPublicationItem {
  id: string;
  code: string;
  domainId: ResearchDomainId;
  domainLabel: string;
  title: string;
  authorsLead: string;
  authorsRest: string;
  status: ForthcomingStatus;
  venueLabel: string;
  year: string;
  inquiry: string;
  plannedScope: readonly string[];
  relatedSystems: readonly ResearchSystemRef[];
}

export interface SafetyInvariantItem {
  id: string;
  code: string;
  layerLabel: string;
  title: string;
  leadGroup: string;
  statusLabel: string;
  year: string;
  summary: string;
  verificationCriteria: readonly string[];
  relatedSystems: readonly ResearchSystemRef[];
}

export interface ResearchDirectoryCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

export interface EditorialQuoteSpec {
  id: string;
  leadText: string;
  continuationText: string;
  authorName: string;
  authorRole: string;
  monogram: string;
}

export interface ResearchPreviewPayload {
  id: string;
  code: string;
  categoryLabel: string;
  statusLabel: string;
  year: string;
  title: string;
  authorsLine: string;
  summary: string;
  bulletsHeading: string;
  bullets: readonly string[];
  relatedSystems: readonly ResearchSystemRef[];
  citationText: string;
}

export interface ResearchListRow {
  id: string;
  code: string;
  title: string;
  leadAttribution: string;
  restAttribution: string;
  venueOrLayer: string;
  year: string;
  preview: ResearchPreviewPayload;
}

export const RESEARCH_AREA_DETAILS: readonly ResearchAreaDetail[] = [
  {
    slug: 'agent-frameworks',
    index: '01',
    icon: 'network',
    shortLabel: 'Agent Frameworks',
    title: 'Agent Frameworks & Collaborative Orchestration',
    cardDescription:
      'Structured protocols for multi-agent coordination, delegation boundaries, and verifiable shared state.',
    introParagraphs: [
      'CHORD AI Lab studies how specialized agents and human collaborators can coordinate over long-horizon tasks without collapsing into fragile message loops or opaque transcript replay. Rather than treating collaboration as unstructured prompt passing, our frameworks model explicit responsibility boundaries, inspectable handoffs, and addressable working state.',
      'Across formal state-graph specifications and empirical workspace studies, we investigate how concurrent actors share provenance, recover gracefully from ambiguous specifications, and preserve human oversight at every irreversible decision boundary.',
    ],
    coreQuestions: RESEARCH_DOMAINS[0].coreQuestions,
    methodology: RESEARCH_DOMAINS[0].methodology,
    relatedSystems: RESEARCH_DOMAINS[0].relatedSystems,
  },
  {
    slug: 'llms-world-models',
    index: '02',
    icon: 'cpu',
    shortLabel: 'LLMs & World Models',
    title: 'Internal Mechanisms of LLMs & World Models',
    cardDescription:
      'Mechanistic probes of long-horizon representation stability, causal consistency, and grounded priors.',
    introParagraphs: [
      'Understanding why foundation models succeed—and where they silently fabricate coherence—requires looking beneath benchmark scores into internal state dynamics. Our research examines how language models and predictive world models construct structural invariants, retain constraints across extended reasoning chains, and respond to distribution shifts.',
      'By pairing controlled mechanistic probes with external grounding hooks, we aim to bridge symbolic workspace state and latent world-model transitions so models remain reliable when operating over evolving real-world environments.',
    ],
    coreQuestions: RESEARCH_DOMAINS[1].coreQuestions,
    methodology: RESEARCH_DOMAINS[1].methodology,
    relatedSystems: RESEARCH_DOMAINS[1].relatedSystems,
  },
  {
    slug: 'hci-innovation',
    index: '03',
    icon: 'layers',
    shortLabel: 'HCI Innovation',
    title: 'Human–Computer Interaction Innovation',
    cardDescription:
      'Post-chat spatial interfaces and artifact-native workspaces where human intent and AI reasoning co-evolve.',
    introParagraphs: [
      'Linear chat feeds flatten complex reasoning into a single scrolling stream, forcing humans to reconstruct context, verify provenance manually, and lose branching alternatives. CHORD AI Lab designs post-chat interaction primitives where conversation, evidence graphs, and durable artifacts inhabit one legible workspace.',
      'Through research-through-design prototyping and instrumented collaborative studies, we explore how interfaces communicate epistemic uncertainty, surface reviewable diffs, and adapt their interaction cadence across exploration, execution, and careful verification.',
    ],
    coreQuestions: RESEARCH_DOMAINS[2].coreQuestions,
    methodology: RESEARCH_DOMAINS[2].methodology,
    relatedSystems: RESEARCH_DOMAINS[2].relatedSystems,
  },
  {
    slug: 'meta-cognition',
    index: '04',
    icon: 'compass',
    shortLabel: 'Meta-Cognition',
    title: 'Meta-Cognition & Convergence Frameworks',
    cardDescription:
      'Epistemic calibration, bounded self-critique loops, and architectural convergence across intelligent systems.',
    introParagraphs: [
      'Capable systems must recognize the limits of what they know before acting with misplaced fluency. Our meta-cognition track studies explicit calibration mechanisms, cost-bounded reflection loops, and structured premise checks that distinguish verified workspace facts from unverified assumptions.',
      'At an organizational and architectural level, we also study convergence frameworks—principles that keep diverse research threads, model evaluations, and independent software systems aligned around durable engineering clarity.',
    ],
    coreQuestions: RESEARCH_DOMAINS[3].coreQuestions,
    methodology: RESEARCH_DOMAINS[3].methodology,
    relatedSystems: RESEARCH_DOMAINS[3].relatedSystems,
  },
] as const;

const REPORT_AUTHOR_META: Record<
  string,
  { authorsLead: string; authorsRest: string; relatedSystems: readonly ResearchSystemRef[] }
> = {
  'CHORD-TR-01': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'Agent Frameworks & Memory Protocols Track',
    relatedSystems: [
      { name: 'GSC', href: '/products/gsc', role: 'Standalone Shared Context Protocol' },
      { name: 'WAM', href: '/products/wam', role: 'Agent Orchestration' },
    ],
  },
  'CHORD-TR-02': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'Human–Computer Interaction Track',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Standalone Structured Workspace' },
      { name: 'Rym', href: '/products/rym', role: 'Spatial Interaction Surface' },
    ],
  },
  'CHORD-TR-03': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'LLMs & World Models Track',
    relatedSystems: [
      { name: 'GSC', href: '/products/gsc', role: 'External Grounding Layer' },
      { name: 'WAM', href: '/products/wam', role: 'World & Agent Modeling' },
    ],
  },
  'CHORD-TR-04': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'Meta-Cognition & Convergence Track',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Review-Gated Workspace' },
      { name: 'GSC', href: '/products/gsc', role: 'Context Provenance' },
    ],
  },
  'CHORD-TR-05': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'Agent Frameworks & Safety Track',
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Human-in-the-Loop Reviews' },
      { name: 'WAM', href: '/products/wam', role: 'Delegation Boundaries' },
    ],
  },
  'CHORD-TR-06': {
    authorsLead: 'CHORD AI Lab',
    authorsRest: 'World Models & Simulation Track',
    relatedSystems: [
      { name: 'WAM', href: '/products/wam', role: 'World & Agent Modeling' },
      { name: 'GSC', href: '/products/gsc', role: 'Structured State Graphs' },
    ],
  },
};

export const RESEARCH_PUBLICATIONS: readonly ResearchPublicationItem[] =
  FORTHCOMING_REPORTS.map((slot) => {
    const meta = REPORT_AUTHOR_META[slot.code] ?? {
      authorsLead: 'CHORD AI Lab',
      authorsRest: `${slot.domainLabel} Track`,
      relatedSystems: [],
    };
    return {
      id: slot.code.toLowerCase(),
      code: slot.code,
      domainId: slot.domainId,
      domainLabel: slot.domainLabel,
      title: slot.title,
      authorsLead: meta.authorsLead,
      authorsRest: meta.authorsRest,
      status: slot.status,
      venueLabel: `${slot.status} · ${slot.domainLabel}`,
      year: '02026',
      inquiry: slot.inquiry,
      plannedScope: slot.plannedScope,
      relatedSystems: meta.relatedSystems,
    };
  });

export const SAFETY_INVARIANTS: readonly SafetyInvariantItem[] = [
  {
    id: 'chord-sr-01',
    code: 'CHORD-SR-01',
    layerLabel: 'Delegation & Review Gates',
    title: 'Explicit Responsibility Contracts for Irreversible Agent Actions',
    leadGroup: 'CHORD AI Lab · Safety & Reliability',
    statusLabel: 'Active Protocol Standard',
    year: '02026',
    summary:
      'Every autonomous tool invocation or artifact mutation crossing a workspace permission boundary must present a human-readable diff, declared intent, and rollback path before execution commits.',
    verificationCriteria: [
      'Scoped permission grants separate read-only synthesis from state-mutating actions.',
      'High-impact operations stage structured proposals in an explicit review queue before commit.',
      'Execution traces preserve exact input state, tool calls, and human approval signatures.',
    ],
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Review-Gated Coworkers' },
      { name: 'WAM', href: '/products/wam', role: 'Orchestration Boundaries' },
    ],
  },
  {
    id: 'chord-sr-02',
    code: 'CHORD-SR-02',
    layerLabel: 'Provenance & Version Lineage',
    title: 'Append-Only Memory Provenance and Optimistic Concurrency Guarantees',
    leadGroup: 'CHORD AI Lab · Context Infrastructure',
    statusLabel: 'Active Protocol Standard',
    year: '02026',
    summary:
      'Shared memory layers must never permit silent overwrites between concurrent agents or sessions. Every context delta carries immutable revision lineage and verifiable author attribution.',
    verificationCriteria: [
      'Addressable URI references bind claims and observations to immutable historical snapshots.',
      'Concurrent updates isolate onto scoped branches and trigger explicit conflict resolution on merge.',
      'Auditors can reconstruct exact workspace context as seen at any prior decision step.',
    ],
    relatedSystems: [
      { name: 'GSC', href: '/products/gsc', role: 'Standalone Memory Protocol' },
    ],
  },
  {
    id: 'chord-sr-03',
    code: 'CHORD-SR-03',
    layerLabel: 'Epistemic Calibration',
    title: 'Distinguishing Verified Workspace Evidence from Unverified Model Priors',
    leadGroup: 'CHORD AI Lab · Meta-Cognition Track',
    statusLabel: 'Evaluation Framework · 02026',
    year: '02026',
    summary:
      'Models operating in long-horizon research workflows must surface uncertainty explicitly and request targeted clarification rather than synthesizing plausible but unsupported claims.',
    verificationCriteria: [
      'Source-edge binding differentiates directly observed workspace artifacts from model inference.',
      'Cost-bounded self-critique checkpoints flag missing constraints before downstream execution.',
      'Calibration suites measure silent fabrication rate under incomplete or shifting task specs.',
    ],
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Evidence Whiteboards' },
      { name: 'GSC', href: '/products/gsc', role: 'Verified Context Nodes' },
    ],
  },
  {
    id: 'chord-sr-04',
    code: 'CHORD-SR-04',
    layerLabel: 'Failure Containment',
    title: 'Bounded Execution Footprints and Observable Long-Running Processes',
    leadGroup: 'CHORD AI Lab · Systems Reliability',
    statusLabel: 'Active Protocol Standard',
    year: '02026',
    summary:
      'Unattended background processes and multi-agent loops operate under strict compute, time, and permission envelopes with live inspectable traces and immediate pause or revocation controls.',
    verificationCriteria: [
      'Deterministic step ceilings prevent runaway retry loops and silent token exhaustion.',
      'Structured execution logs remain inspectable during and after every background run.',
      'Operators can pause, inspect, or revoke any active coworker process without corrupting workspace state.',
    ],
    relatedSystems: [
      { name: 'Thylas', href: '/products/thylas', role: 'Background Processes' },
      { name: 'Enterprise', href: '/enterprise', role: 'Governed Deployment' },
    ],
  },
  {
    id: 'chord-sr-05',
    code: 'CHORD-SR-05',
    layerLabel: 'Factual & Scientific Honesty',
    title: 'Transparent Publication Status and Independent System Boundaries',
    leadGroup: 'CHORD AI Lab · Research Governance',
    statusLabel: 'Standing Commitment',
    year: '02026',
    summary:
      'CHORD AI publishes honest status labels across all forthcoming technical reports, open benchmarks, and system capabilities—never inflating early work into fabricated peer-review claims or conflating independent products.',
    verificationCriteria: [
      'Forthcoming and in-preparation technical reports clearly declare their current publication stage.',
      'Independent products—including Thylas and Global Shared Context (GSC)—are documented separately without artificial coupling.',
      'Open-source specifications and research tools are linked directly to public repositories for independent inspection.',
    ],
    relatedSystems: [
      { name: 'Open Source', href: '/developers/open-source', role: 'Public Repositories' },
      { name: 'Technical Reports', href: '/research/reports', role: 'Report Archive' },
    ],
  },
] as const;

export const RESEARCH_OVERVIEW_QUOTE: EditorialQuoteSpec = {
  id: 'overview-quote',
  leadText: 'We treat research and system building as one continuous inquiry.',
  continuationText:
    'Open scientific questions shape durable software, and real operational friction sharpens what we choose to study next.',
  authorName: 'CHORD AI Lab',
  authorRole: 'Non-Profit Research Arm · Just dive into Patterns, and let it Happen.',
  monogram: 'CL',
};

export const RESEARCH_SAFETY_QUOTE: EditorialQuoteSpec = {
  id: 'safety-quote',
  leadText: 'Reliability is not a post-hoc filter layered onto opaque models.',
  continuationText:
    'It is built directly into addressable memory, explicit delegation boundaries, and interfaces where humans can inspect every step.',
  authorName: 'CHORD AI Lab',
  authorRole: 'Safety & Reliability Architecture · 02026',
  monogram: 'SR',
};

export const RESEARCH_AREA_DIRECTORY_CARDS: readonly ResearchDirectoryCard[] = [
  ...RESEARCH_AREA_DETAILS.map((area) => ({
    id: area.slug,
    title: area.shortLabel,
    subtitle: area.cardDescription,
    href: `/research/areas/${area.slug}`,
  })),
  {
    id: 'technical-reports',
    title: 'Technical Reports',
    subtitle: 'Forthcoming monographs and working papers from CHORD AI Lab (CHORD-TR-01–06).',
    href: '/research/reports',
  },
  {
    id: 'safety-reliability',
    title: 'Safety & Reliability',
    subtitle: 'Architectural invariants, review gates, and verification protocols for collaborative AI.',
    href: '/research/safety',
  },
] as const;

export function getResearchAreaBySlug(slug: string): ResearchAreaDetail | undefined {
  return RESEARCH_AREA_DETAILS.find((area) => area.slug === slug);
}

export function getAllResearchAreaSlugs(): readonly ResearchDomainId[] {
  return RESEARCH_AREA_DETAILS.map((area) => area.slug);
}

export function getPublicationsByArea(
  slug: ResearchDomainId
): ResearchPublicationItem[] {
  return RESEARCH_PUBLICATIONS.filter((item) => item.domainId === slug);
}

export function filterPublications(
  items: readonly ResearchPublicationItem[],
  domainFilter: ResearchDomainFilter,
  rawQuery: string
): ResearchPublicationItem[] {
  const query = rawQuery.trim().toLowerCase();
  const tokens = query ? query.split(/\s+/).filter(Boolean) : [];

  return items.filter((item) => {
    if (domainFilter !== 'all' && item.domainId !== domainFilter) {
      return false;
    }
    if (tokens.length === 0) {
      return true;
    }
    const haystack = [
      item.code,
      item.title,
      item.domainLabel,
      item.status,
      item.authorsLead,
      item.authorsRest,
      item.inquiry,
      ...item.plannedScope,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export function formatReportCitation(item: ResearchPublicationItem): string {
  const bibKey = `chord2026_${item.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  return [
    `@techreport{${bibKey},`,
    `  title       = {${item.title}},`,
    `  author      = {CHORD AI Lab},`,
    `  institution = {CHORD AI Lab},`,
    `  number      = {${item.code}},`,
    `  year        = {2026},`,
    `  note        = {${item.status} — ${item.domainLabel}}`,
    `}`,
  ].join('\n');
}

export function formatInvariantCitation(item: SafetyInvariantItem): string {
  const bibKey = `chord2026_${item.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  return [
    `@misc{${bibKey},`,
    `  title        = {${item.title}},`,
    `  author       = {CHORD AI Lab},`,
    `  howpublished = {CHORD AI Safety & Reliability Specification (${item.code})},`,
    `  year         = {2026},`,
    `  note         = {${item.statusLabel}}`,
    `}`,
  ].join('\n');
}

export function mapPublicationToRow(item: ResearchPublicationItem): ResearchListRow {
  return {
    id: item.id,
    code: item.code,
    title: item.title,
    leadAttribution: item.authorsLead,
    restAttribution: item.authorsRest,
    venueOrLayer: item.venueLabel,
    year: item.year,
    preview: {
      id: item.id,
      code: item.code,
      categoryLabel: item.domainLabel,
      statusLabel: item.status,
      year: item.year,
      title: item.title,
      authorsLine: `${item.authorsLead} · ${item.authorsRest}`,
      summary: item.inquiry,
      bulletsHeading: 'Planned Technical Scope',
      bullets: item.plannedScope,
      relatedSystems: item.relatedSystems,
      citationText: formatReportCitation(item),
    },
  };
}

export function mapInvariantToRow(item: SafetyInvariantItem): ResearchListRow {
  return {
    id: item.id,
    code: item.code,
    title: item.title,
    leadAttribution: item.leadGroup,
    restAttribution: item.statusLabel,
    venueOrLayer: item.layerLabel,
    year: item.year,
    preview: {
      id: item.id,
      code: item.code,
      categoryLabel: item.layerLabel,
      statusLabel: item.statusLabel,
      year: item.year,
      title: item.title,
      authorsLine: `${item.leadGroup} · ${item.statusLabel}`,
      summary: item.summary,
      bulletsHeading: 'Verification Criteria',
      bullets: item.verificationCriteria,
      relatedSystems: item.relatedSystems,
      citationText: formatInvariantCitation(item),
    },
  };
}

export function getRelatedDirectoryCardsForArea(
  slug: ResearchDomainId
): ResearchDirectoryCard[] {
  const area = getResearchAreaBySlug(slug);
  const siblingAreas: ResearchDirectoryCard[] = RESEARCH_AREA_DETAILS.filter(
    (entry) => entry.slug !== slug
  ).map((entry) => ({
    id: entry.slug,
    title: entry.shortLabel,
    subtitle: entry.cardDescription,
    href: `/research/areas/${entry.slug}`,
  }));

  const systemCards: ResearchDirectoryCard[] = (area?.relatedSystems ?? []).map(
    (sys) => ({
      id: `system-${sys.name.toLowerCase()}`,
      title: sys.name,
      subtitle: sys.role,
      href: sys.href,
    })
  );

  return [
    ...siblingAreas,
    ...systemCards,
    {
      id: 'safety-reliability',
      title: 'Safety & Reliability',
      subtitle: 'Architectural invariants and verification protocols across CHORD AI.',
      href: '/research/safety',
    },
  ];
}
