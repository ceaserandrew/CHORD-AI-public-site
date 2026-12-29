/**
 * Thylas Product Showcase — Authentic Screenshot Registry, Workflow Stages,
 * Capability Groups, Governance Lanes & Pure State Helpers.
 *
 * Every screen entry maps 1:1 to a native high-resolution PNG extracted from
 * the Thylas product specification PDF.
 */

export type ThylasScreenId =
  | 'overview'
  | 'connect'
  | 'recently'
  | 'notes'
  | 'skills'
  | 'artifacts'
  | 'inbox'
  | 'coworkers'
  | 'grant-scope'
  | 'whiteboard'
  | 'research-workspace';

export interface ThylasScreenAsset {
  id: ThylasScreenId;
  label: string;
  shortLabel: string;
  module: string;
  windowTitle: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  highlights: readonly string[];
}

export const THYLAS_SCREENS: Record<ThylasScreenId, ThylasScreenAsset> = {
  overview: {
    id: 'overview',
    label: 'Overview',
    shortLabel: 'Overview',
    module: 'Workspace Home',
    windowTitle: 'Thylas — Overview · Research & Onda Lab',
    src: '/images/thylas/overview.png',
    width: 3024,
    height: 1704,
    alt: 'Thylas Overview workspace showing Chat, Work, and Coworker modes, Continue Working cards, scheduled What is Next cues, and Recent Activity with live baseline-sweep run',
    caption:
      'Unified entry point combining Work/Coworker dispatch, Continue Working resume cards, scheduled What’s Next prompts, and live activity across workspaces.',
    highlights: [
      'Switch seamlessly between Chat, Work, and Coworker threads',
      'Scheduled What’s Next queue surfaces blocked decisions and failed runs',
      'Live Recent Activity tracks background runs such as baseline-sweep',
    ],
  },
  'research-workspace': {
    id: 'research-workspace',
    label: 'Research Workspace',
    shortLabel: 'Research',
    module: 'Workspace Hub',
    windowTitle: 'Thylas — Research · Projects, Processes & Desk',
    src: '/images/thylas/research-workspace.png',
    width: 3200,
    height: 1724,
    alt: 'Thylas Research workspace dashboard displaying Projects, 8 Files, 2 Whiteboards, 9 Processes, active baseline-sweep run bar, Enrolled Coworkers roster, and On the desk materials',
    caption:
      'Dedicated workspace cockpit uniting Projects, Files, Whiteboards, 9 Processes, Enrolled Coworkers, and desk materials inside one scoped boundary.',
    highlights: [
      'Live baseline-sweep status banner with direct Inspect run jump',
      'Enrolled Coworkers roster shows active vs paused workspace agents',
      'On the desk shelf keeps raw-runs.parquet, eval-log.csv, and protocol-v3.pdf at hand',
    ],
  },
  recently: {
    id: 'recently',
    label: 'Recently',
    shortLabel: 'Recently',
    module: 'Unified Recency',
    windowTitle: 'Thylas — Recently · Threads, Files, Boards & Processes',
    src: '/images/thylas/recently.png',
    width: 2844,
    height: 1724,
    alt: 'Thylas Recently stream grouped chronologically across Today, Yesterday, This week, and Earlier with type filters for Threads, Files, Notes, Boards, Processes, and Coworkers',
    caption:
      'Chronological ledger across all workspaces grouping threads, parquet files, notes, whiteboards, failed processes, and active coworkers in one filterable feed.',
    highlights: [
      'One-click filter tabs across Threads, Files, Notes, Boards, Processes, and Coworkers',
      'Explicit inline flags surface failed runs (ablation-7) and human gates (protocol-brief)',
      'Instant continuity across multi-day and cross-session research tracks',
    ],
  },
  inbox: {
    id: 'inbox',
    label: 'Inbox & MemTX',
    shortLabel: 'Inbox',
    module: 'Human Review Gate',
    windowTitle: 'Thylas — Inbox · Protocol Reviewer (L2 Gate)',
    src: '/images/thylas/inbox.png',
    width: 3200,
    height: 1718,
    alt: 'Thylas Inbox showing Protocol Reviewer auditing protocol-v3.pdf and staging a structured gsc.propose_chunk_update MemTX diff to Chunk A Design Principles under L2 Gate',
    caption:
      'Triage coworker proposals, crew handoffs, people threads, and external events in one keyboard-driven inbox—staging GSC MemTX patches instead of mutating shared truth silently.',
    highlights: [
      'Protocol Reviewer audits protocol-v3.pdf §3.4 and flags missing control-group witness',
      'Structured gsc.propose_chunk_update diff staged under Self ∩ Workspace ∩ Project · L2 Gate',
      'Keyboard triage (J/K nav, E done, H snooze, U unread, R reply) keeps reviews fast',
    ],
  },
  coworkers: {
    id: 'coworkers',
    label: 'Coworkers Studio',
    shortLabel: 'Coworkers',
    module: 'Persistent Agents',
    windowTitle: 'Thylas — Coworkers · Protocol Reviewer Studio',
    src: '/images/thylas/coworkers.png',
    width: 3200,
    height: 1722,
    alt: 'Thylas Coworkers directory with Protocol Reviewer, Boundary Table Scribe, and paused Run Archivist alongside dedicated Chat, Footprint, Memory, and Graph views',
    caption:
      'Persistent specialized coworkers—Protocol Reviewer, Boundary Table Scribe, and Run Archivist—each equipped with inspectable Chat, Footprint, Memory, and Graph tabs.',
    highlights: [
      'Coworkers retain pinned artifacts and workspace briefs across threads',
      'Inspectable Footprint, Memory, and Graph views expose agent context boundaries',
      'Pause, activate, or organize coworkers into collaborative crews per workspace',
    ],
  },
  'grant-scope': {
    id: 'grant-scope',
    label: 'Grant Scope',
    shortLabel: 'Grant Scope',
    module: 'Permission Spatial Map',
    windowTitle: 'Thylas — Grant Scope · Self ∩ Workspace ∩ Project',
    src: '/images/thylas/grant-scope.png',
    width: 2086,
    height: 1062,
    alt: 'Thylas Grant Scope Spatial Map showing Effective equals Self intersect Workspace intersect Project across Threads, Artifacts and Notes, GSC Knowledge, Boards and Workspace, and Crew and Handoffs lanes',
    caption:
      'Visual capability lattice enforcing Effective = Self ∩ Workspace ∩ Project across five explicit permission lanes, pairing Spatial map with an Audit stream.',
    highlights: [
      'Capability grants explicitly separated by risk tier (L0 read-only, L1 scoped write, L2 MemTX gate)',
      'Shows pinned methodology artifacts alongside un-wired runtime connectors transparently',
      'Switch cleanly between Spatial map inspection and chronological Audit stream',
    ],
  },
  notes: {
    id: 'notes',
    label: 'Notes + Workbench',
    shortLabel: 'Notes',
    module: 'Authoring & Outline',
    windowTitle: 'Thylas — Notes · Reading list — tokenizers',
    src: '/images/thylas/notes.png',
    width: 3196,
    height: 1712,
    alt: 'Thylas Notes editor showing Reading list tokenizers with Wu 2025, Kudo and Richardson, and Provilkov alongside right-hand Workbench panel with Outline, Graph, AI, and Info tabs',
    caption:
      'Clean research authoring surface paired with a contextual Workbench offering live Outline, Graph links, AI critique, reading progress, and unlinked mention tracking.',
    highlights: [
      'Focused markdown editor for literature notes, methods, and protocol drafts',
      'Contextual Workbench tracks reading progress, word counts, outline headings, and mentions',
      'Tabs keep multiple notes open alongside workspace threads without losing place',
    ],
  },
  whiteboard: {
    id: 'whiteboard',
    label: 'Evidence Whiteboard',
    shortLabel: 'Whiteboard',
    module: 'Spatial Graph',
    windowTitle: 'Thylas — Whiteboard · lit-review (15 cards · 3 sections)',
    src: '/images/thylas/whiteboard.png',
    width: 3200,
    height: 1702,
    alt: 'Thylas lit-review Whiteboard displaying 15 evidence cards organized into Baseline, Evidence, and Counter-evidence sections connected by 4 directed edges with minimap',
    caption:
      'Spatial reasoning board organizing claims, empirical evidence, counter-evidence, and open questions into directed graphs with curve/elbow edges and minimap navigation.',
    highlights: [
      'Structured columns contrast Baseline assumptions against Evidence and Counter-evidence',
      'Typed cards (Claim, Method, Finding, Question, Caveat, Drift) connect with labeled edges',
      'Built-in minimap and zoom controls keep dense 15+ node graphs effortless to navigate',
    ],
  },
  artifacts: {
    id: 'artifacts',
    label: 'Artifacts Library',
    shortLabel: 'Artifacts',
    module: 'Durable Outputs',
    windowTitle: 'Thylas — Library · Artifacts (7 durable outputs)',
    src: '/images/thylas/artifacts.png',
    width: 3200,
    height: 1718,
    alt: 'Thylas Artifacts Library displaying 7 durable outputs including Roadmap, Boundary model, Boundary mapping method, Tokenizer benchmark, tfm-cli, Research vault Obsidian, and Thylas',
    caption:
      'Durable outputs produced across chats, runs, and workspaces—cataloged by type (Structural, Concept, Methodology, Empirical, External Vault) rather than buried in scrollback.',
    highlights: [
      'Filter durable artifacts by recency, creator, external vaults, type, and review status',
      'References external Obsidian vaults cleanly without duplicating source files',
      'Promotes finalized benchmarks and methods into reusable workspace primitives',
    ],
  },
  skills: {
    id: 'skills',
    label: 'Skills Catalog',
    shortLabel: 'Skills',
    module: 'Modular Capabilities',
    windowTitle: 'Thylas — Skills · 189 Official & Custom Capabilities',
    src: '/images/thylas/skills.png',
    width: 2890,
    height: 1720,
    alt: 'Thylas Skills catalog displaying custom skill creation and 189 official reusable skills organized across Metacognition, Engineering, Visual Ability, Foundations, and Domain Knowledge',
    caption:
      'Reusable capability modules enabled across workspaces and coworkers—combining custom recurring workflows with an official catalog of 189 toggleable skills.',
    highlights: [
      'Browse across Metacognition & Methodology, Engineering, Visual Ability, and Domain Knowledge',
      'Inspect referenced source rules and toggle individual skills on or off per workspace',
      'Author custom skills to codify team evaluation checklists and domain standards',
    ],
  },
  connect: {
    id: 'connect',
    label: 'Connect',
    shortLabel: 'Connect',
    module: 'Tools & Connectors',
    windowTitle: 'Thylas — Connect · Google Workspace & Developer Tools',
    src: '/images/thylas/connect.png',
    width: 3198,
    height: 1686,
    alt: 'Thylas Connect hub displaying Google Workspace connectors including Drive, Docs, Calendar, Sheets, Gmail, Slides and Engineering tools including GitHub, Linear, GitLab, Supabase, Cloudflare, Firebase',
    caption:
      'Connect knowledge bases, repositories, issue trackers, and cloud infrastructure—keeping read/write scopes explicit and auditable across every workspace.',
    highlights: [
      'Native Google Workspace coverage across Drive, Docs, Sheets, Gmail, Calendar, and Slides',
      'Engineering stack links GitHub, Linear, GitLab, Supabase, Cloudflare, and Firebase',
      'Supports custom connectors with scoped read-only OAuth where required',
    ],
  },
};

export const ALL_THYLAS_SCREEN_IDS: readonly ThylasScreenId[] = Object.keys(
  THYLAS_SCREENS
) as ThylasScreenId[];

export const HERO_PREVIEW_TABS: readonly ThylasScreenId[] = [
  'overview',
  'research-workspace',
  'whiteboard',
] as const;

export interface EcosystemConnectorItem {
  id: string;
  name: string;
  category: string;
}

export const THYLAS_ECOSYSTEM_CONNECTORS: readonly EcosystemConnectorItem[] = [
  { id: 'gsc', name: 'GSC Memory', category: 'Protocol' },
  { id: 'github', name: 'GitHub', category: 'Repositories' },
  { id: 'google-workspace', name: 'Google Workspace', category: 'Docs & Drive' },
  { id: 'linear', name: 'Linear', category: 'Issues' },
  { id: 'supabase', name: 'Supabase', category: 'Database' },
  { id: 'cloudflare', name: 'Cloudflare', category: 'Edge' },
  { id: 'firebase', name: 'Firebase', category: 'Runtime' },
  { id: 'obsidian', name: 'Obsidian', category: 'Vault' },
] as const;

export interface CapabilityShowcaseBlock {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  screenIds: readonly ThylasScreenId[];
  defaultScreenId: ThylasScreenId;
}

export const THYLAS_CORE_CAPABILITIES: readonly CapabilityShowcaseBlock[] = [
  {
    id: 'continuity',
    index: '01',
    eyebrow: 'Unattended continuity',
    title: 'Workspaces that hold state across sessions and runs',
    description:
      'Keep long-horizon research moving without starting from a blank prompt. Thylas surfaces active runs, scheduled What’s Next prompts, desk materials, and unified recency across Research and Onda Lab in one place.',
    screenIds: ['overview', 'research-workspace', 'recently'],
    defaultScreenId: 'overview',
  },
  {
    id: 'governance',
    index: '02',
    eyebrow: 'Traceable governance',
    title: 'Every coworker proposal passes through inspectable boundaries',
    description:
      'Coworkers never overwrite shared knowledge in the dark. Protocol Reviewer audits primary sources, stages structured GSC MemTX patches in your Inbox, and operates strictly inside Self ∩ Workspace ∩ Project grants.',
    screenIds: ['inbox', 'grant-scope', 'coworkers'],
    defaultScreenId: 'inbox',
  },
  {
    id: 'durable-outputs',
    index: '03',
    eyebrow: 'Persistent context & craft',
    title: 'Turn ephemeral runs into durable artifacts, skills, and live links',
    description:
      'Promote verified benchmarks, boundary models, and Obsidian vaults into a typed Artifacts Library—backed by 189 modular skills and native connections to Google Workspace and engineering infrastructure.',
    screenIds: ['artifacts', 'skills', 'connect'],
    defaultScreenId: 'artifacts',
  },
] as const;

// ── Section 5: Question-to-Deliverable Workflow ──────────────────────────────

export interface WorkflowExecutionStage {
  id: 'evidence' | 'processes' | 'memtx-gate';
  timestamp: string;
  duration: string;
  title: string;
  summary: string;
  actor: string;
  screenId: ThylasScreenId;
  activityLines: readonly {
    time: string;
    label: string;
    detail: string;
  }[];
  artifactsProduced: readonly string[];
}

export const THYLAS_WORKFLOW_EXECUTION_STAGES: readonly WorkflowExecutionStage[] = [
  {
    id: 'evidence',
    timestamp: '09:18 – 10:04',
    duration: '46 min',
    title: 'Spatial evidence mapping & counter-evidence synthesis',
    summary:
      'Extract comparability claims from Wu 2025, Kudo & Richardson, and Provilkov onto the lit-review Whiteboard—linking baseline assumptions directly to counter-evidence and model drift observations.',
    actor: 'Boundary Table Scribe · Whiteboard',
    screenId: 'whiteboard',
    activityLines: [
      {
        time: '09:22',
        label: 'Ingest reading list',
        detail: 'Parsed wu-2025.pdf & notes-on-baseline into 15 typed graph cards',
      },
      {
        time: '09:41',
        label: 'Link counter-evidence',
        detail: 'Connected "Replication: same swing on 4 models" → "Replication failed 2 / 3"',
      },
      {
        time: '10:04',
        label: 'Flag open question',
        detail: 'Queued "Which section should hold counter-evidence?" to Overview What’s Next',
      },
    ],
    artifactsProduced: ['lit-review (15 cards · 4 edges)', 'Tokenizer diff note'],
  },
  {
    id: 'processes',
    timestamp: '10:08 – 11:16',
    duration: '1h 08m',
    title: 'Background benchmark sweeps & failure detection',
    summary:
      'Execute multi-run evaluations inside the Research workspace while tracking live confidence intervals on baseline-sweep and surfacing stopped failures such as ablation-7 for immediate inspection.',
    actor: 'Research Workspace · Processes',
    screenId: 'research-workspace',
    activityLines: [
      {
        time: '10:12',
        label: 'Launch baseline-sweep',
        detail: 'Running 12m · estimating confidence interval across raw-runs.parquet',
      },
      {
        time: '10:49',
        label: 'Detect ablation-7 halt',
        detail: 'Marked process failed in Recently & queued inspection prompt',
      },
      {
        time: '11:16',
        label: 'Stage desk datasets',
        detail: 'Indexed eval-log.csv, tokens-per-run.csv, and protocol-v3.pdf on the desk',
      },
    ],
    artifactsProduced: ['raw-runs.parquet', 'eval-log.csv', 'tokens-per-run.csv'],
  },
  {
    id: 'memtx-gate',
    timestamp: '11:24 – 11:42',
    duration: '18 min',
    title: 'Protocol audit & L2 Gate MemTX staging',
    summary:
      'Protocol Reviewer inspects protocol-v3.pdf §3.4, catches a missing control-group witness, and stages a reversible gsc.propose_chunk_update patch for explicit human approval in Inbox.',
    actor: 'Protocol Reviewer · cw-reviewer',
    screenId: 'inbox',
    activityLines: [
      {
        time: '11:27',
        label: 'Audit protocol-v3.pdf §3.4',
        detail: 'Detected missing control-group witness in completeness invariants',
      },
      {
        time: '11:35',
        label: 'Stage MemTX patch',
        detail: 'Proposed gsc.propose_chunk_update on Chunk A · Design Principles (v12)',
      },
      {
        time: '11:42',
        label: 'Human sign-off recorded',
        detail: 'Approved & staged for MemTX commit under Self ∩ Workspace ∩ Project · L2 Gate',
      },
    ],
    artifactsProduced: ['Chunk A · Design Principles (v12) diff', 'Signed L2 audit entry'],
  },
] as const;

// ── Section 6: Inbox & Coworker Governance Records ───────────────────────────

export interface InboxTriageRecord {
  id: string;
  sender: string;
  group: 'Coworker' | 'Crew' | 'People' | 'External';
  age: string;
  summary: string;
  gate?: string;
}

export const THYLAS_INBOX_RECORDS: readonly InboxTriageRecord[] = [
  {
    id: 'rec-protocol-reviewer',
    sender: 'Protocol Reviewer',
    group: 'Coworker',
    age: '4m',
    summary: 'Audited protocol-v3.pdf §3.4 and staged MemTX patch for Chunk A (v12).',
    gate: 'L2 Gate',
  },
  {
    id: 'rec-boundary-scribe',
    sender: 'Boundary Table Scribe',
    group: 'Coworker',
    age: '9h',
    summary: 'Drafted boundary comparison tables across 2 active workspaces.',
    gate: 'L1 Scope',
  },
  {
    id: 'rec-boundary-crew',
    sender: 'Boundary Crew',
    group: 'Crew',
    age: '18m',
    summary: 'Coordinated evidence synthesis handoff between lit-review and notes.',
  },
  {
    id: 'rec-archival-pack',
    sender: 'Archival Handoff Pack',
    group: 'Crew',
    age: '1d',
    summary: 'Bundled signed methodology records for Research workspace review.',
  },
  {
    id: 'rec-people-external',
    sender: 'Lin Chen · GitHub · Calendar',
    group: 'External',
    age: '2h',
    summary: 'Human comments, repository checks, and read-only calendar schedule cues.',
  },
] as const;

// ── Section 8: Grant Scope Interactive Capability Lanes ──────────────────────

export interface GrantScopeLane {
  id: 'threads' | 'artifacts-notes' | 'gsc-knowledge' | 'boards-workspace' | 'crew-handoffs';
  title: string;
  grants: string;
  tier: 'L0' | 'L1' | 'L2';
  tierLabel: string;
  statusNote: string;
  pinnedItem?: string;
  explanation: string;
}

export const THYLAS_GRANT_SCOPE_LANES: readonly GrantScopeLane[] = [
  {
    id: 'threads',
    title: 'Threads',
    grants: 'thread.create · thread.read',
    tier: 'L1',
    tierLabel: 'Scoped workspace write',
    statusNote: 'Active lane · Ready for scoped coworker threads',
    explanation:
      'Allows an enrolled coworker to open or read threads strictly inside its assigned workspace and project intersection without leaking into personal or sibling workspaces.',
  },
  {
    id: 'artifacts-notes',
    title: 'Artifacts & Notes',
    grants: 'artifact.pin · note.create',
    tier: 'L1',
    tierLabel: 'Scoped artifact authorship',
    statusNote: 'Active lane · 1 methodology artifact pinned',
    pinnedItem: 'methodology · Boundary mapping method',
    explanation:
      'Pins canonical methods as read-verified working briefs and lets coworkers draft structured notes without mutating finalized deliverables in place.',
  },
  {
    id: 'gsc-knowledge',
    title: 'GSC Knowledge',
    grants: 'gsc.query_view · gsc.propose',
    tier: 'L2',
    tierLabel: 'Human MemTX approval gate',
    statusNote: 'MemTX proposal commit · Explicit sign-off required',
    explanation:
      'Highest-trust knowledge lane. Coworkers may query scoped GSC views and stage MemTX diffs, but promoting a change into shared truth always requires explicit human sign-off.',
  },
  {
    id: 'boards-workspace',
    title: 'Boards & Workspace',
    grants: 'workspace.inspect · board.read',
    tier: 'L0',
    tierLabel: 'Read-only inspection',
    statusNote: 'Read-only scope · Non-destructive visibility',
    explanation:
      'Grants transparent inspection of workspace structure, files, and whiteboard evidence graphs without allowing silent structural edits.',
  },
  {
    id: 'crew-handoffs',
    title: 'Crew & Handoffs',
    grants: 'task.delegate · task.handoff',
    tier: 'L1',
    tierLabel: 'Signed handoff envelope',
    statusNote: 'Signed envelope · Verifiable inter-agent provenance',
    explanation:
      'Every delegation between coworkers travels inside a signed handoff envelope recording source scope, constraints, and parent thread provenance.',
  },
] as const;

// ── Section 9: Processes, Skills & Connectors Runtime Console ────────────────

export interface RuntimeProcessMetric {
  id: string;
  name: string;
  workspace: string;
  status: 'Running' | 'Failed' | 'Needs review' | 'Active';
  detail: string;
  metric: string;
}

export const THYLAS_RUNTIME_METRICS: readonly RuntimeProcessMetric[] = [
  {
    id: 'proc-baseline-sweep',
    name: 'baseline-sweep',
    workspace: 'Research',
    status: 'Running',
    detail: 'Estimating confidence interval across raw-runs.parquet',
    metric: '12m live',
  },
  {
    id: 'proc-ablation-7',
    name: 'ablation-7',
    workspace: 'Research',
    status: 'Failed',
    detail: 'Stopped 3h ago · Surfaced in What’s Next & Recently',
    metric: 'Inspect',
  },
  {
    id: 'proc-protocol-brief',
    name: 'protocol-brief',
    workspace: 'Onda Lab',
    status: 'Needs review',
    detail: 'Waiting on audience decision: field team or lab?',
    metric: '5h wait',
  },
  {
    id: 'stat-skills',
    name: 'Official skills catalog',
    workspace: 'Global',
    status: 'Active',
    detail: 'Metacognition, Engineering, Visual Ability & Domain packs',
    metric: '188 / 189',
  },
  {
    id: 'stat-connectors',
    name: 'External connectors',
    workspace: 'Connect',
    status: 'Active',
    detail: 'Google Workspace read-only OAuth, GitHub, Linear & cloud',
    metric: '4 linked',
  },
] as const;

// ── Section 10: Deliverables Gallery (3 Finished Outputs) ────────────────────

export interface DeliverableGalleryItem {
  id: string;
  screenId: ThylasScreenId;
  category: string;
  title: string;
  description: string;
  meta: string;
  fileInfo: string;
}

export const THYLAS_DELIVERABLES_GALLERY: readonly DeliverableGalleryItem[] = [
  {
    id: 'deliv-whiteboard',
    screenId: 'whiteboard',
    category: 'Evidence Board',
    title: 'lit-review — Tokenizer Comparability Graph',
    description:
      'Spatial synthesis connecting baseline comparability claims, empirical replication swings across four models, and counter-evidence caveats with explicit directed edges.',
    meta: '15 cards · 3 sections · 4 edges',
    fileInfo: 'Research · Board · Updated 2h ago',
  },
  {
    id: 'deliv-note',
    screenId: 'notes',
    category: 'Research Note & Workbench',
    title: 'Reading list — tokenizers',
    description:
      'Annotated literature synthesis ordering Wu 2025, Kudo & Richardson, and Provilkov by methodological impact alongside live outline, graph, and reading progress panels.',
    meta: '43 words · Outline · Graph · AI',
    fileInfo: 'Personal · Note · Created Nov 7',
  },
  {
    id: 'deliv-artifacts',
    screenId: 'artifacts',
    category: 'Durable Artifact Library',
    title: 'Boundary Model & Tokenizer Benchmark Suite',
    description:
      'Catalog of seven typed durable outputs spanning structural roadmaps, conceptual models, repeatable boundary-mapping procedures, empirical probes, and Obsidian vault links.',
    meta: '7 artifacts · 5 typed categories',
    fileInfo: 'STRUCTURAL · CONCEPT · METHODOLOGY · EMPIRICAL',
  },
] as const;

// ── Section 11: Use Cases Matrix (6 Application Domains) ─────────────────────

export interface ThylasUseCase {
  id: string;
  domain: string;
  headline: string;
  summary: string;
  modules: string;
  deliverableTitle: string;
  deliverableLines: readonly string[];
  deliverableMeta: string;
  featured?: boolean;
}

export const THYLAS_USE_CASES: readonly ThylasUseCase[] = [
  {
    id: 'uc-research',
    domain: 'Research & Academia',
    headline: 'Reproducible literature reviews & experimental protocols',
    summary:
      'Organize competing claims and counter-evidence on Whiteboards while coworkers audit protocol completeness and monitor multi-run benchmark sweeps.',
    modules: 'Whiteboard · Processes · Protocol Reviewer',
    deliverableTitle: 'lit-review · Replication Audit Packet',
    deliverableLines: [
      '15 linked claim & counter-evidence cards across 3 columns',
      'protocol-v3.pdf §3.4 MemTX completeness patch (L2 Gate)',
      'raw-runs.parquet + eval-log.csv archived on workspace desk',
    ],
    deliverableMeta: 'Board + Empirical Artifact',
    featured: true,
  },
  {
    id: 'uc-engineering',
    domain: 'Engineering & Technical Evaluation',
    headline: 'Inspectable architecture RFCs & benchmark regressions',
    summary:
      'Pair GitHub, Linear, Supabase, and Cloudflare connectors with scoped coworkers that flag regression failures and stage reversible specification diffs.',
    modules: 'Connect · Artifacts · Recently',
    deliverableTitle: 'tfm-cli · Boundary Evaluation Brief',
    deliverableLines: [
      'Tracks failed ablation runs inline with repository PR links',
      'Typed STRUCTURAL & EMPIRICAL specs synced to GSC memory',
    ],
    deliverableMeta: 'CLI Spec + Benchmark Log',
    featured: true,
  },
  {
    id: 'uc-consulting',
    domain: 'Consulting & Due Diligence',
    headline: 'Cross-source evidence rooms with auditable provenance',
    summary:
      'Pull Drive documents, spreadsheets, and interview notes into scoped client workspaces where every recommendation traces back to verified source chunks.',
    modules: 'Google Workspace · Inbox · Artifacts',
    deliverableTitle: 'Onda Lab · Readiness & Risk Dossier',
    deliverableLines: [
      'Every executive finding pinned to source PDF section & witness',
      'Human-approved L2 Gate revisions prevent unverified claims',
    ],
    deliverableMeta: 'Methodology + Audit Trail',
  },
  {
    id: 'uc-policy',
    domain: 'Policy & Think Tanks',
    headline: 'Regulatory readiness audits & structured position briefs',
    summary:
      'Activate domain compliance skills (such as EU AI Act readiness and ISO 42001 audits) to cross-examine draft briefs against primary statutory clauses.',
    modules: 'Skills Catalog · Notes Workbench · Grant Scope',
    deliverableTitle: 'ai-act-readiness · Clause Compliance Matrix',
    deliverableLines: [
      'Maps risk tiers, duties, and evidence gaps per workspace',
      'Read-only L0 inspection guarantees clean archival integrity',
    ],
    deliverableMeta: 'Compliance Brief + Skill Run',
  },
  {
    id: 'uc-finance',
    domain: 'Finance & Investment Research',
    headline: 'Long-horizon thesis tracking with explicit counter-cases',
    summary:
      'Maintain living investment memos where bull evidence, bear counter-evidence, and quarterly data updates evolve inside one persistent workspace instead of scattered decks.',
    modules: 'Whiteboard · Notes · GSC Knowledge',
    deliverableTitle: 'Sector Thesis · Bear/Bull Evidence Graph',
    deliverableLines: [
      'Separates verified filing metrics from open diligence questions',
      'Versioned Chunk updates record exactly when assumptions shift',
    ],
    deliverableMeta: 'Living Memo + Graph',
  },
  {
    id: 'uc-market',
    domain: 'Market & Competitive Research',
    headline: 'Continuous competitive intelligence across teams',
    summary:
      'Combine scheduled What’s Next prompts with enrolled research coworkers so new product launches, pricing changes, and customer signals surface cleanly each week.',
    modules: 'Overview · Coworkers · Recently',
    deliverableTitle: 'Quarterly Landscape · Boundary Table',
    deliverableLines: [
      'Boundary Table Scribe maintains normalized feature comparisons',
      'Signed crew handoffs feed verified summaries to product teams',
    ],
    deliverableMeta: 'Boundary Table + Weekly Brief',
  },
] as const;

// ── Pure Deterministic Helpers (Unit Tested) ─────────────────────────────────

export function getThylasScreen(id: ThylasScreenId): ThylasScreenAsset {
  return THYLAS_SCREENS[id];
}

export function resolveLightboxIndex(
  groupIds: readonly ThylasScreenId[],
  currentId: ThylasScreenId,
  delta: 1 | -1
): ThylasScreenId {
  if (groupIds.length === 0) return currentId;
  const currentIdx = groupIds.indexOf(currentId);
  if (currentIdx === -1) return groupIds[0];
  const nextIdx = (currentIdx + delta + groupIds.length) % groupIds.length;
  return groupIds[nextIdx];
}

export function resolveGrantScopeLane(
  laneId: GrantScopeLane['id']
): GrantScopeLane {
  return (
    THYLAS_GRANT_SCOPE_LANES.find((lane) => lane.id === laneId) ??
    THYLAS_GRANT_SCOPE_LANES[2]
  );
}

export function resolveWorkflowStage(
  stageId: WorkflowExecutionStage['id']
): WorkflowExecutionStage {
  return (
    THYLAS_WORKFLOW_EXECUTION_STAGES.find((stage) => stage.id === stageId) ??
    THYLAS_WORKFLOW_EXECUTION_STAGES[0]
  );
}
