export interface BusinessAnnouncement {
  badgeText: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
}

export interface HeroCaseCard {
  id: string;
  company: string;
  sector: string;
  headline: string;
  metric: string;
  href: string;
  tiltDeg: number;
  isCenter?: boolean;
}

export interface EnterprisePartner {
  id: string;
  name: string;
  subtitle?: string;
  wordmarkStyle: 'bold' | 'serif' | 'tracked' | 'stacked';
}

export interface BusinessNewsItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  href: string;
  ctaLabel?: string;
}

export type BusinessDepartmentId =
  | 'finance'
  | 'analytics'
  | 'sales'
  | 'marketing'
  | 'operations'
  | 'engineering'
  | 'design'
  | 'security';

export interface BusinessDepartment {
  id: BusinessDepartmentId;
  label: string;
  description: string;
  href: string;
  statementLead: string;
  statementEmphasis: string;
  artifactTitle: string;
  gscUri: string;
  revision: string;
  outcomeMetric: string;
  outcomeContext: string;
  highlights: readonly string[];
}

export type BusinessPillarId = 'thylas' | 'gsc' | 'wam';

export interface WorkspaceThread {
  id: string;
  title: string;
  contextUri: string;
  statusLabel: string;
  responseTitle: string;
  responseSummary: string;
  bullets: readonly string[];
}

export interface BusinessPlatformPillar {
  id: BusinessPillarId;
  label: string;
  summary: string;
  pricingLabel: string;
  pricingHref: string;
  learnMoreLabel: string;
  learnMoreHref: string;
  workspaceAppTitle: string;
  projectName: string;
  promptHeadline: string;
  promptPlaceholder: string;
  governanceLabel: string;
  threads: readonly WorkspaceThread[];
  quickPrompts: readonly {
    id: string;
    label: string;
    threadId: string;
  }[];
}

export type SegmentIllustrationId =
  | 'enterprise'
  | 'mid-market'
  | 'startups'
  | 'developers';

export interface ExploreSegmentCard {
  id: SegmentIllustrationId;
  title: string;
  caption: string;
  href: string;
  frameBg: string;
  innerBg: string;
  accentHex: string;
  inkHex: string;
}

export interface EmailValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

export const BUSINESS_ANNOUNCEMENT: BusinessAnnouncement = {
  badgeText: 'New',
  title: 'Introducing CHORD Enterprise Suite:',
  subtitle:
    'Structured workspaces, persistent GSC memory, and governed WAM agents built for real teams',
  ctaLabel: 'Learn more',
  href: '/products/thylas',
};

export const HERO_CASE_CARDS: readonly HeroCaseCard[] = [
  {
    id: 'kestrel',
    company: 'KESTREL',
    sector: 'Cloud Infrastructure',
    headline: '4.2× faster architecture reviews grounded in persistent GSC specs',
    metric: '4.2× review velocity',
    href: '/enterprise/infrastructure',
    tiltDeg: -5,
  },
  {
    id: 'alder',
    company: 'Alder Capital',
    sector: 'Institutional Advisory',
    headline: 'Zero-drift investment committee briefs verified across quarterly revisions',
    metric: '100% source provenance',
    href: '/enterprise/solutions',
    tiltDeg: -2.5,
  },
  {
    id: 'meridian',
    company: 'MERIDIAN',
    sector: 'Global Banking',
    headline: '62% faster quarterly risk synthesis across 14 institutional desks',
    metric: '62% faster risk synthesis',
    href: '/enterprise/solutions',
    tiltDeg: 0,
    isCenter: true,
  },
  {
    id: 'helios',
    company: 'helios bio',
    sector: 'Clinical R&D',
    headline: '180+ wet-lab assay protocols tracked with lossless lineage in GSC',
    metric: '180+ verified protocols',
    href: '/enterprise/deployment',
    tiltDeg: 2.5,
  },
  {
    id: 'vanguard',
    company: 'Vanguard',
    sector: 'Global Mobility',
    headline: 'Live corridor exception planning coordinated by parallel WAM agents',
    metric: '58% faster exception routing',
    href: '/enterprise/partners',
    tiltDeg: 5,
  },
];

export const ENTERPRISE_PARTNERS: readonly EnterprisePartner[] = [
  { id: 'meridian', name: 'MERIDIAN', wordmarkStyle: 'bold' },
  { id: 'alder', name: 'ALDER CAPITAL', wordmarkStyle: 'serif' },
  { id: 'kestrel', name: 'KESTREL', wordmarkStyle: 'tracked' },
  {
    id: 'nordic',
    name: 'Nordic Grid',
    subtitle: 'Energy Systems',
    wordmarkStyle: 'stacked',
  },
  { id: 'helios', name: 'HeliosBio', wordmarkStyle: 'bold' },
  { id: 'vanguard', name: 'VANGUARD', wordmarkStyle: 'tracked' },
];

export const LATEST_FEATURED_UPDATE: BusinessNewsItem = {
  id: 'chord-enterprise-suite',
  kicker: 'Product · Release',
  title: 'Introducing CHORD Enterprise Suite',
  summary:
    'Unite Thylas workspaces, Global Shared Context, and private VPC deployment under a single verifiable governance layer.',
  href: '/products/thylas',
  ctaLabel: 'Learn more',
};

export const LATEST_SECONDARY_UPDATES: readonly BusinessNewsItem[] = [
  {
    id: 'gsc-governance',
    kicker: 'Product · Persistent Memory',
    title: 'Introducing GSC Institutional Governance',
    summary:
      'Scoped memory tiers with human sign-off gates and cryptographic revision histories across every department.',
    href: '/products/gsc',
  },
  {
    id: 'wam-orchestration',
    kicker: 'Product · Agent Runtime',
    title: 'Meet WAM Parallel Workflows',
    summary:
      'Delegate multi-step research, compliance checks, and codebase migrations to observable parallel agent branches.',
    href: '/products/wam',
  },
];

export const BUSINESS_DEPARTMENTS: readonly BusinessDepartment[] = [
  {
    id: 'finance',
    label: 'Finance',
    description:
      'Streamline variance analysis, board forecasting, and audit reporting with higher speed and verifiable accuracy.',
    href: '/enterprise/solutions',
    statementLead: 'Less time reconciling spreadsheets —',
    statementEmphasis: 'and more time shaping what happens next.',
    artifactTitle: 'Q3_Operating_Variance_Brief.md',
    gscUri: 'gsc://org/meridian/q3-forecast',
    revision: 'rev 18',
    outcomeMetric: '4.8 hrs',
    outcomeContext: 'saved per analyst weekly on close & reconciliation',
    highlights: [
      'Trace every variance line item back to its signed ledger revision',
      'Generate board-ready narrative summaries directly from verified models',
    ],
  },
  {
    id: 'analytics',
    label: 'Data & Analytics',
    description:
      'Turn multi-warehouse metrics into reproducible executive briefs backed by live schema definitions.',
    href: '/enterprise/solutions',
    statementLead: 'Fewer ad-hoc query queues —',
    statementEmphasis: 'and clearer answers every team can inspect.',
    artifactTitle: 'Retention_Cohort_Synthesis.sql',
    gscUri: 'gsc://project/analytics/q3-cohorts',
    revision: 'rev 24',
    outcomeMetric: '3.6×',
    outcomeContext: 'faster insight turnaround across product & finance squads',
    highlights: [
      'Bind SQL hypotheses directly to canonical metric definitions in GSC',
      'Archive superseded assumptions automatically without polluting reports',
    ],
  },
  {
    id: 'sales',
    label: 'Sales',
    description:
      'Assemble tailored account dossiers, security questionnaires, and executive proposals grounded in live product specs.',
    href: '/enterprise/solutions',
    statementLead: 'Less time hunting across docs —',
    statementEmphasis: 'and more time winning complex accounts.',
    artifactTitle: 'Enterprise_RFP_Dossier.md',
    gscUri: 'gsc://org/sales/meridian-rfp',
    revision: 'rev 11',
    outcomeMetric: '+41%',
    outcomeContext: 'faster technical RFP turnaround in 90-day pilot',
    highlights: [
      'Pull verified deployment, SLA, and compliance proofs in one structured view',
      'Share live account context cleanly between AE, Solutions, and Legal',
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    description:
      'Coordinate launches, research storytelling, and competitive messaging from one shared organizational truth.',
    href: '/enterprise/solutions',
    statementLead: 'Less fragmented copy review —',
    statementEmphasis: 'and more launches shipped in lockstep.',
    artifactTitle: 'Global_Launch_Narrative.md',
    gscUri: 'gsc://project/launch-2026/narrative',
    revision: 'rev 09',
    outcomeMetric: '0 drifts',
    outcomeContext: 'between engineering release notes and regional briefs',
    highlights: [
      'Inherit verified product claims automatically from engineering milestones',
      'Localize launch assets while preserving core positioning invariants',
    ],
  },
  {
    id: 'operations',
    label: 'Operations',
    description:
      'Coordinate vendor reviews, procurement approvals, and SOP updates without losing prior policy decisions.',
    href: '/enterprise/infrastructure',
    statementLead: 'Fewer silent handoff gaps —',
    statementEmphasis: 'and steadier execution across every region.',
    artifactTitle: 'Vendor_SLA_Reconciliation.json',
    gscUri: 'gsc://org/ops/q3-vendors',
    revision: 'rev 31',
    outcomeMetric: '58%',
    outcomeContext: 'fewer manual cross-team escalation loops',
    highlights: [
      'Compare competing vendor proposals side by side with audit provenance',
      'Propagate approved SOP revisions automatically to downstream teams',
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering',
    description:
      'Coordinate multi-week architecture refactors, code reviews, and incident postmortems across parallel WAM agents.',
    href: '/enterprise/infrastructure',
    statementLead: 'Less prompt repetition across weeks —',
    statementEmphasis: 'and more durable systems shipped on time.',
    artifactTitle: 'DualWrite_Migration_Plan.md',
    gscUri: 'gsc://project/thylas-core/invariants',
    revision: 'rev 42',
    outcomeMetric: '74%',
    outcomeContext: 'lower context token overhead across 30-session refactors',
    highlights: [
      'Isolate agent migration patches in optimistic branches for human diff review',
      'Keep architecture invariants addressable across every repository and PR',
    ],
  },
  {
    id: 'design',
    label: 'Design',
    description:
      'Anchor design reviews, token updates, and accessibility audits right beside living product specifications.',
    href: '/enterprise/solutions',
    statementLead: 'Less lost critique history —',
    statementEmphasis: 'and higher craft carried into production.',
    artifactTitle: 'Design_System_Audit_v4.md',
    gscUri: 'gsc://project/ui-craft/tokens',
    revision: 'rev 15',
    outcomeMetric: '100%',
    outcomeContext: 'WCAG AA contrast and keyboard audit trace coverage',
    highlights: [
      'Preserve the rationale behind layout and typography choices across sprints',
      'Inspect live UI artifacts alongside engineering constraints in Thylas',
    ],
  },
  {
    id: 'security',
    label: 'Security',
    description:
      'Enforce scoped memory permissions, human approval gates, and private VPC deployment across every AI workflow.',
    href: '/enterprise/deployment',
    statementLead: 'Zero opaque model writes —',
    statementEmphasis: 'and full provenance verified at the protocol.',
    artifactTitle: 'SOC2_Provenance_Ledger.json',
    gscUri: 'gsc://org/security/release-gate',
    revision: 'rev 29',
    outcomeMetric: '0',
    outcomeContext: 'unverified write commits permitted in production scopes',
    highlights: [
      'Strict read/write isolation across Session, Project, and Organization tiers',
      'Cryptographic hash chains exportable for external compliance audits',
    ],
  },
];

export const BUSINESS_PLATFORM_PILLARS: readonly BusinessPlatformPillar[] = [
  {
    id: 'thylas',
    label: 'Thylas',
    summary:
      'Accelerate writing, research, and strategic decision-making inside structured human–agent workspaces.',
    pricingLabel: 'View deployment tiers',
    pricingHref: '/enterprise/deployment',
    learnMoreLabel: 'Learn more',
    learnMoreHref: '/products/thylas',
    workspaceAppTitle: 'Thylas',
    projectName: 'Q3 business review',
    promptHeadline: 'What should we work on?',
    promptPlaceholder: 'Ask Thylas to draft, verify, or synthesize across workspace artifacts',
    governanceLabel: 'Approve for me',
    threads: [
      {
        id: 'monday-staff',
        title: 'Prep Monday staff meeting',
        contextUri: 'gsc://project/q3-review/staff-brief',
        statusLabel: 'Verified · rev 14',
        responseTitle: 'Monday Executive Staff Agenda',
        responseSummary:
          'Synthesized 6 department updates into 3 decision gates with linked GSC provenance.',
        bullets: [
          'EMEA enterprise pipeline closed 18% ahead of Q3 baseline',
          'Core storage migration cleared 148 deterministic verification checks',
          'Action required: sign off VPC residency tier for Meridian Bank',
        ],
      },
      {
        id: 'vendor-proposals',
        title: 'Compare vendor proposals',
        contextUri: 'gsc://org/ops/vendor-matrix',
        statusLabel: 'Active diff · rev 09',
        responseTitle: 'Vendor Commercial & SLA Matrix',
        responseSummary:
          'Normalized three regional cloud contracts against CHORD security invariants.',
        bullets: [
          'Option B reduces egress overhead by 31% under peak multi-region load',
          'Zero data-retention addendum confirmed across all sub-processors',
          'Recommended: promote Option B to Procurement sign-off gate',
        ],
      },
      {
        id: 'action-items',
        title: 'Turn notes into action items',
        contextUri: 'gsc://session/q3-sync/actions',
        statusLabel: 'Draft · rev 04',
        responseTitle: 'Owner-Assigned Action Ledger',
        responseSummary:
          'Extracted 5 commitments from the leadership sync and linked owners to project scopes.',
        bullets: [
          'Finalize Q4 capacity budget with Finance by Thursday 16:00',
          'Publish updated GSC retention policy to Enterprise partners',
          'Schedule architecture walkthrough with Helios Bio R&D lead',
        ],
      },
      {
        id: 'leadership-update',
        title: 'Draft leadership update',
        contextUri: 'gsc://org/exec/monthly-letter',
        statusLabel: 'Verified · rev 21',
        responseTitle: 'Monthly Leadership Briefing',
        responseSummary:
          'Drafted concise board narrative citing live telemetry without manual copy-paste.',
        bullets: [
          'Enterprise workspace adoption rose 2.4× quarter-over-quarter',
          'Zero security incidents across 14 private VPC customer clusters',
          'Next milestone: roll out WAM parallel compliance workflows',
        ],
      },
      {
        id: 'steering-committee',
        title: 'Prep steering committee',
        contextUri: 'gsc://project/q3-review/steering',
        statusLabel: 'Pinned · rev 12',
        responseTitle: 'Steering Committee Decision Pack',
        responseSummary:
          'Aligned roadmap trade-offs, staffing forecasts, and customer delivery timelines.',
        bullets: [
          'Prioritize deterministic audit export for regulated banking accounts',
          'Lock Q4 release calendar across Thylas, GSC, and WAM runtimes',
          'Approve 2 dedicated forward-deployed engineering pods',
        ],
      },
      {
        id: 'qbr-notes',
        title: 'Summarize QBR notes',
        contextUri: 'gsc://org/meridian/q3-qbr',
        statusLabel: 'Verified · rev 17',
        responseTitle: 'Quarterly Business Review Summary',
        responseSummary:
          'Distilled 90-minute partner review into quantified outcomes and open commitments.',
        bullets: [
          '62% faster risk memo assembly confirmed across 14 trading desks',
          'Analyst satisfaction reached 4.9/5 with zero citation regressions',
          'Expansion scope agreed: onboard EMEA Compliance desk in Q4',
        ],
      },
      {
        id: 'key-risks',
        title: 'Identify key risks',
        contextUri: 'gsc://project/q3-review/risk-register',
        statusLabel: 'Review ready · rev 08',
        responseTitle: 'Cross-Program Risk Register',
        responseSummary:
          'Flagged 3 schedule dependencies with concrete mitigation branches ready for sign-off.',
        bullets: [
          'EU regional failover drill scheduled 10 days before launch cutover',
          'Dual-write shadow verification running at 0.0% divergence',
          'Secondary key-rotation runbook reviewed by Security Engineering',
        ],
      },
    ],
    quickPrompts: [
      { id: 'qp-qbr', label: 'Summarize QBR notes', threadId: 'qbr-notes' },
      { id: 'qp-vendor', label: 'Compare vendor proposals', threadId: 'vendor-proposals' },
      { id: 'qp-risks', label: 'Identify key risks', threadId: 'key-risks' },
    ],
  },
  {
    id: 'gsc',
    label: 'GSC',
    summary:
      'Anchor durable, addressable memory across sessions, projects, and departments with zero vendor lock-in.',
    pricingLabel: 'View deployment tiers',
    pricingHref: '/enterprise/deployment',
    learnMoreLabel: 'Explore GSC',
    learnMoreHref: '/products/gsc',
    workspaceAppTitle: 'GSC Console',
    projectName: 'org / meridian-bank',
    promptHeadline: 'Which memory vein should we hydrate?',
    promptPlaceholder: 'Inspect gsc:// addresses, revision diffs, or inheritance rules',
    governanceLabel: 'Human sign-off gate',
    threads: [
      {
        id: 'gsc-invariants',
        title: 'gsc://org/meridian/risk-invariants',
        contextUri: 'gsc://org/meridian/risk-invariants',
        statusLabel: 'Crystallized · rev 42',
        responseTitle: 'Institutional Risk Invariants',
        responseSummary:
          'Hydrated 216 structured tokens replacing 11,400 tokens of raw historical policy PDFs.',
        bullets: [
          'Inherited automatically by 14 regional analyst workspaces',
          'Signed by Chief Risk Officer with cryptographic hash lineage',
          'Zero silent overwrites permitted from autonomous session branches',
        ],
      },
      {
        id: 'gsc-schema',
        title: 'gsc://project/thylas-core/schema',
        contextUri: 'gsc://project/thylas-core/schema',
        statusLabel: 'Verified · rev 38',
        responseTitle: 'Typed Context Graph Contract',
        responseSummary:
          'Canonical URI grammar shared across Engineering, Security, and WAM agents.',
        bullets: [
          'Deterministic O(1) URI resolution under 14ms p99 latency',
          'Automatic archival of superseded assumptions for full auditability',
          'Model-agnostic JSON-LD snapshot export enabled',
        ],
      },
      {
        id: 'gsc-retention',
        title: 'gsc://org/security/data-residency',
        contextUri: 'gsc://org/security/data-residency',
        statusLabel: 'Locked · rev 19',
        responseTitle: 'Regional Data Residency Policy',
        responseSummary:
          'Enforces Frankfurt and Zurich VPC boundaries across every hydrated session.',
        bullets: [
          'Zero training retention on customer workspace artifacts',
          'Customer-managed KMS encryption keys verified hourly',
          'Automated regional boundary assertions prior to hydration',
        ],
      },
      {
        id: 'gsc-lineage',
        title: 'Audit superseded assumptions',
        contextUri: 'gsc://project/q3-review/lineage',
        statusLabel: 'Archived · 3 nodes',
        responseTitle: 'Temporal Supersession Ledger',
        responseSummary:
          'Preserves disproven hypotheses in archival history without polluting active prompts.',
        bullets: [
          'Single-pass cache assumption superseded by rev 26 dual-write proof',
          'Legacy EMEA pricing tier archived cleanly at quarter close',
          'Full point-in-time rollback available for compliance audits',
        ],
      },
    ],
    quickPrompts: [
      { id: 'qp-inv', label: 'Inspect risk invariants', threadId: 'gsc-invariants' },
      { id: 'qp-res', label: 'Verify data residency', threadId: 'gsc-retention' },
      { id: 'qp-lin', label: 'Audit superseded nodes', threadId: 'gsc-lineage' },
    ],
  },
  {
    id: 'wam',
    label: 'WAM & API',
    summary:
      'Orchestrate parallel autonomous agent branches and integrate CHORD primitives directly into internal systems.',
    pricingLabel: 'View API reference',
    pricingHref: '/developers/api',
    learnMoreLabel: 'Explore WAM',
    learnMoreHref: '/products/wam',
    workspaceAppTitle: 'WAM Orchestrator',
    projectName: 'prod / parallel-fleet',
    promptHeadline: 'Which parallel workflow should WAM run?',
    promptPlaceholder: 'Dispatch scoped WAM branches or inspect live API execution traces',
    governanceLabel: 'Optimistic branch lock',
    threads: [
      {
        id: 'wam-migration',
        title: 'Run dual-write schema verification',
        contextUri: 'wam://fleet/schema-verify',
        statusLabel: '3 branches converged',
        responseTitle: 'Parallel Verification Convergence',
        responseSummary:
          'Planner, Migration, and Verification branches converged into 1 human-reviewable diff.',
        bullets: [
          '148 deterministic integration assertions passed at 0.0% write drift',
          'Conflict between Branch #A and #B isolated cleanly for lead sign-off',
          'Promoted atomically to gsc://project/thylas-core/invariants rev 43',
        ],
      },
      {
        id: 'wam-compliance',
        title: 'Audit 120 vendor SOC 2 packets',
        contextUri: 'wam://fleet/compliance-sweep',
        statusLabel: 'Running · 98% complete',
        responseTitle: 'Parallel Compliance Evidence Sweep',
        responseSummary:
          'Dispatched 8 parallel reader agents across encrypted document vaults.',
        bullets: [
          '117 vendor packets cleared all 24 control invariants automatically',
          '3 exception clauses flagged with exact page citations for Legal review',
          'Audit bundle exported to gsc://org/security/q3-vendors',
        ],
      },
      {
        id: 'wam-sdk',
        title: 'Inspect TypeScript SDK stream',
        contextUri: 'api://v1/gsc.watch',
        statusLabel: 'Connected · 12ms p99',
        responseTitle: 'Typed SDK Integration Trace',
        responseSummary:
          'Live event fanout synchronizing 4 internal microservices on commit rev 43.',
        bullets: [
          'Zero polling overhead via atomic gsc.watch() commit notifications',
          'Strict TypeScript schema validation on every proposed patch payload',
          'Compatible with private VPC gateways and custom model endpoints',
        ],
      },
      {
        id: 'wam-rollback',
        title: 'Simulate conflict rollback gate',
        contextUri: 'wam://fleet/conflict-drill',
        statusLabel: 'Verified · 0 leaks',
        responseTitle: 'Non-Destructive Conflict Drill',
        responseSummary:
          'Confirmed simultaneous agent writes never corrupt pinned production snapshots.',
        bullets: [
          'Concurrent branch writes automatically fork from pinned base rev 42',
          'Production workspace readers stay anchored until human approval',
          'Alternate branch retained verbatim in cryptographic audit trail',
        ],
      },
    ],
    quickPrompts: [
      { id: 'qp-mig', label: 'Run schema verification', threadId: 'wam-migration' },
      { id: 'qp-soc', label: 'Audit SOC 2 packets', threadId: 'wam-compliance' },
      { id: 'qp-sdk', label: 'Inspect SDK stream', threadId: 'wam-sdk' },
    ],
  },
];

export const EXPLORE_SEGMENTS: readonly ExploreSegmentCard[] = [
  {
    id: 'enterprise',
    title: 'Enterprise',
    caption: 'Private VPC, SSO, and governed GSC across global organizations',
    href: '/enterprise/deployment',
    frameBg: '#F9A070',
    innerBg: '#FDD5BF',
    accentHex: '#E0703B',
    inkHex: '#6E2B0D',
  },
  {
    id: 'mid-market',
    title: 'Mid-Market',
    caption: 'Rapid department rollout with prebuilt Thylas workflow templates',
    href: '/enterprise/solutions',
    frameBg: '#6EC8FF',
    innerBg: '#C4E9FF',
    accentHex: '#1888D6',
    inkHex: '#0B4670',
  },
  {
    id: 'startups',
    title: 'Startups',
    caption: 'Ship durable agent products fast with generous builder credits',
    href: '/developers/quickstart',
    frameBg: '#4EDAC8',
    innerBg: '#B8F2EA',
    accentHex: '#0F9D8D',
    inkHex: '#074F47',
  },
  {
    id: 'developers',
    title: 'Developers',
    caption: 'Typed GSC and WAM SDKs, open protocols, and full API reference',
    href: '/developers/api',
    frameBg: '#EF8CE0',
    innerBg: '#F8CBF1',
    accentHex: '#BD42AC',
    inkHex: '#631859',
  },
];

export function resolveDepartmentById(
  id: BusinessDepartmentId
): BusinessDepartment {
  return (
    BUSINESS_DEPARTMENTS.find((dept) => dept.id === id) ??
    BUSINESS_DEPARTMENTS[0]
  );
}

export function resolvePillarById(
  id: BusinessPillarId
): BusinessPlatformPillar {
  return (
    BUSINESS_PLATFORM_PILLARS.find((pillar) => pillar.id === id) ??
    BUSINESS_PLATFORM_PILLARS[0]
  );
}

export function resolveThreadPreview(
  pillarId: BusinessPillarId,
  threadId?: string | null
): WorkspaceThread {
  const pillar = resolvePillarById(pillarId);
  if (!threadId) return pillar.threads[0];
  return (
    pillar.threads.find((thread) => thread.id === threadId) ?? pillar.threads[0]
  );
}

export function validateBusinessEmail(rawInput: string): EmailValidationResult {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter a work email address.',
    };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter a valid email address (for example, alex@company.com).',
    };
  }
  return {
    valid: true,
    normalized,
  };
}
