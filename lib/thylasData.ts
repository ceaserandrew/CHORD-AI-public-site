import { NARRATIVE_ROUTE, TOPBAR_SECTIONS, normalizePathname } from './navigation';

export interface ThylasChapter {
  id: string;
  label: string;
  heading: string;
}

export const THYLAS_CHAPTERS: readonly ThylasChapter[] = [
  {
    id: 'workspace',
    label: 'Shared Workspace',
    heading: 'Shared workspace & living artifacts',
  },
  {
    id: 'workbench',
    label: 'Live Workbench',
    heading: 'Synchronized multi-track collaboration',
  },
  {
    id: 'context',
    label: 'Persistent Context',
    heading: 'Memory that travels like living veins',
  },
  {
    id: 'orchestration',
    label: 'Parallel Agents',
    heading: 'Every branch explores, then converges',
  },
  {
    id: 'verification',
    label: 'Verification & Safety',
    heading: 'Observable state and human checkpoints',
  },
  {
    id: 'access',
    label: 'Access & Ecosystem',
    heading: 'Built across the CHORD architecture',
  },
] as const;

export type WorkspaceArtifactModeId = 'spec' | 'graph' | 'ledger';

export interface WorkspaceArtifactLine {
  id: string;
  prefix: string;
  text: string;
  address?: string;
  status: 'verified' | 'linked' | 'active';
}

export interface WorkspaceArtifactMode {
  id: WorkspaceArtifactModeId;
  label: string;
  caption: string;
  artifactPath: string;
  updatedMeta: string;
  lines: readonly WorkspaceArtifactLine[];
}

export const WORKSPACE_ARTIFACT_MODES: readonly WorkspaceArtifactMode[] = [
  {
    id: 'spec',
    label: 'Structured Spec',
    caption:
      'Open-ended dialogue distills directly into versioned, human-editable specification blocks rather than disappearing into scrollback.',
    artifactPath: 'workspace://thylas/architecture-spec',
    updatedMeta: 'Synced with GSC · Verified by human reviewer',
    lines: [
      {
        id: 'spec-1',
        prefix: '01',
        text: 'Scope boundary: unify multi-session workspace artifacts under addressable schema nodes.',
        address: 'gsc://core/schema/v4',
        status: 'verified',
      },
      {
        id: 'spec-2',
        prefix: '02',
        text: 'Agent coworkers propose structured diffs against live sections instead of overwriting whole documents.',
        address: 'thylas://diff/patch-14',
        status: 'verified',
      },
      {
        id: 'spec-3',
        prefix: '03',
        text: 'Open question pinned for human sign-off before downstream WAM branches execute.',
        address: 'gate://review/02',
        status: 'active',
      },
    ],
  },
  {
    id: 'graph',
    label: 'Context Graph',
    caption:
      'Every claim, code reference, and prior decision links back to its exact addressable vein inside Global Shared Context.',
    artifactPath: 'gsc://workspace/thylas-graph',
    updatedMeta: '4 linked context veins · Zero prompt bloat',
    lines: [
      {
        id: 'graph-1',
        prefix: 'N1',
        text: 'Root objective: design durable handoff protocol between dialogue turns and long-horizon workers.',
        address: 'gsc://intent/01',
        status: 'verified',
      },
      {
        id: 'graph-2',
        prefix: 'N2',
        text: 'Inherited constraint from Week 02 research review: all workspace mutations must remain reversible.',
        address: 'gsc://constraints/reversible',
        status: 'linked',
      },
      {
        id: 'graph-3',
        prefix: 'N3',
        text: 'Active synthesis branch aggregating environment verification outputs from WAM.',
        address: 'wam://branch/omega-3',
        status: 'active',
      },
    ],
  },
  {
    id: 'ledger',
    label: 'Decision Ledger',
    caption:
      'Every assumption surfaced, checkpoint approved, and alternative deferred stays permanently auditable across teams and sessions.',
    artifactPath: 'ledger://thylas/decisions',
    updatedMeta: 'Chronological state log · Deterministic rollback ready',
    lines: [
      {
        id: 'ledger-1',
        prefix: 'D1',
        text: 'Approved: separate persistent context pointers from transient turn-level dialogue tokens.',
        address: 'commit://9f3a',
        status: 'verified',
      },
      {
        id: 'ledger-2',
        prefix: 'D2',
        text: 'Verified: parallel exploration branches share read-only snapshots until human merge approval.',
        address: 'commit://c41e',
        status: 'verified',
      },
      {
        id: 'ledger-3',
        prefix: 'D3',
        text: 'Pending review: publish finalized architecture artifact to shared organization workspace.',
        address: 'gate://publish',
        status: 'active',
      },
    ],
  },
] as const;

export interface WorkspacePrincipleCard {
  id: string;
  mark: string;
  statement: string;
  attribution: string;
}

export const WORKSPACE_PRINCIPLES: readonly WorkspacePrincipleCard[] = [
  {
    id: 'principle-durable-artifacts',
    mark: 'THYLAS · SHARED STATE',
    statement:
      '“Structure shapes thought. When humans and AI coworkers share a living artifact instead of scrolling through buried chat transcripts, ambiguity resolves into durable work that anyone on the team can inspect and extend.”',
    attribution: 'Workspace Architecture · Thylas τ',
  },
  {
    id: 'principle-compounding-cycles',
    mark: 'THYLAS · CONTINUITY',
    statement:
      '“Great work compounds instead of resetting at the start of every session. Because Thylas reads and writes addressable context veins in GSC, every verified insight lifts the next research or engineering cycle.”',
    attribution: 'Persistent Context Integration · GSC + WAM',
  },
] as const;

// ── Playable Multi-Pane Workbench & 6-Track Timeline Engine ──────────────────

export const WORKBENCH_DURATION_SEC = 28;

export type WorkbenchTrackTone =
  | 'emerald'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'rose'
  | 'teal';

export interface WorkbenchTrackEvent {
  id: string;
  startSec: number;
  endSec?: number;
  label: string;
}

export interface WorkbenchTrack {
  id: string;
  label: string;
  tone: WorkbenchTrackTone;
  events: readonly WorkbenchTrackEvent[];
}

export const WORKBENCH_TRACKS: readonly WorkbenchTrack[] = [
  {
    id: 'human-intent',
    label: 'Human intent',
    tone: 'emerald',
    events: [
      { id: 'hi-1', startSec: 1.2, label: 'Frame architecture goal' },
      { id: 'hi-2', startSec: 11.6, label: 'Approve constraint boundary' },
      { id: 'hi-3', startSec: 22.4, label: 'Sign off final artifact' },
    ],
  },
  {
    id: 'dialogue-turn',
    label: 'Dialogue turn',
    tone: 'amber',
    events: [
      { id: 'dt-1', startSec: 2.8, label: 'Clarify open variables' },
      { id: 'dt-2', startSec: 8.4, label: 'Compare two branch proposals' },
      { id: 'dt-3', startSec: 15.2, label: 'Refine verification criteria' },
      { id: 'dt-4', startSec: 24.4, label: 'Summarize durable outcome' },
    ],
  },
  {
    id: 'gsc-vein',
    label: 'GSC memory vein',
    tone: 'sky',
    events: [
      { id: 'gv-1', startSec: 3.6, label: 'Hydrate prior spec node' },
      { id: 'gv-2', startSec: 5.4, label: 'Link operator contract' },
      { id: 'gv-3', startSec: 9.8, label: 'Retrieve evaluation invariant' },
      { id: 'gv-4', startSec: 13.4, label: 'Bind session checkpoint' },
      { id: 'gv-5', startSec: 18.6, label: 'Index branch evidence' },
      { id: 'gv-6', startSec: 21.0, label: 'Write updated memory vein' },
    ],
  },
  {
    id: 'wam-branch',
    label: 'WAM branch',
    tone: 'violet',
    events: [
      { id: 'wb-1', startSec: 5.8, endSec: 10.6, label: 'Parallel exploration A & B' },
      { id: 'wb-2', startSec: 15.6, endSec: 20.4, label: 'Verify unified execution plan' },
    ],
  },
  {
    id: 'verification-gate',
    label: 'Verification gate',
    tone: 'rose',
    events: [
      { id: 'vg-1', startSec: 10.8, endSec: 12.6, label: 'Human state review #1' },
      { id: 'vg-2', startSec: 21.2, endSec: 23.4, label: 'Final invariant sign-off' },
    ],
  },
  {
    id: 'artifact-commit',
    label: 'Artifact commit',
    tone: 'teal',
    events: [
      { id: 'ac-1', startSec: 0.4, endSec: 2.0, label: 'Initialize workspace frame' },
      { id: 'ac-2', startSec: 24.8, endSec: 27.6, label: 'Commit durable artifact v4' },
    ],
  },
] as const;

export interface WorkbenchStageSnapshot {
  index: number;
  startSec: number;
  phaseLabel: string;
  headline: string;
  dialogueActor: string;
  dialogueBody: string;
  artifactTitle: string;
  artifactLines: readonly string[];
  activeNodeIds: readonly string[];
  activeEdgeIds: readonly string[];
  checks: readonly {
    label: string;
    state: 'verified' | 'running' | 'pending';
  }[];
  activeBranchLabel: string;
}

export const WORKBENCH_STAGES: readonly WorkbenchStageSnapshot[] = [
  {
    index: 0,
    startSec: 0,
    phaseLabel: '01 · Session Initialization',
    headline: 'Human defines the open-ended workspace objective',
    dialogueActor: 'Human collaborator',
    dialogueBody:
      '“Structure our multi-agent handoff protocol so context stays addressable across long-running engineering reviews.”',
    artifactTitle: 'Draft Artifact · Handoff Protocol',
    artifactLines: [
      'Intent anchored to workspace://thylas/handoff-v4',
      'Loading prior architectural invariants from GSC…',
      'Awaiting structured problem decomposition',
    ],
    activeNodeIds: ['intent', 'spec'],
    activeEdgeIds: ['intent-spec'],
    checks: [
      { label: 'Workspace scope bounded', state: 'verified' },
      { label: 'Prior GSC veins hydrated', state: 'running' },
      { label: 'Human sign-off checkpoint', state: 'pending' },
    ],
    activeBranchLabel: 'Main workspace frame',
  },
  {
    index: 1,
    startSec: 4.5,
    phaseLabel: '02 · Context Hydration & Branching',
    headline: 'GSC veins surface relevant memory while WAM forks parallel paths',
    dialogueActor: 'Thylas coworker',
    dialogueBody:
      '“Retrieved three prior context nodes without bloating the turn. Dispatching two observable WAM branches to test competing state layouts.”',
    artifactTitle: 'Living Spec · Branch Comparison',
    artifactLines: [
      '+ Linked gsc://core/schema/v4 (verified last week)',
      'Branch ω-1: event-sourced artifact snapshots',
      'Branch ω-2: addressable graph pointers + diff patches',
    ],
    activeNodeIds: ['intent', 'spec', 'gsc', 'wamA', 'wamB'],
    activeEdgeIds: ['intent-spec', 'spec-gsc', 'gsc-wamA', 'gsc-wamB'],
    checks: [
      { label: 'Workspace scope bounded', state: 'verified' },
      { label: 'Prior GSC veins hydrated', state: 'verified' },
      { label: 'Parallel branch trace observable', state: 'running' },
    ],
    activeBranchLabel: 'WAM ω-1 & ω-2 exploring in parallel',
  },
  {
    index: 2,
    startSec: 10.6,
    phaseLabel: '03 · First Verification Gate',
    headline: 'Assumptions surface cleanly for explicit human checkpoint review',
    dialogueActor: 'Verification checkpoint',
    dialogueBody:
      '“Branch ω-2 preserves deterministic rollback without duplicating full workspace snapshots. Confirm the graph-pointer model before synthesis?”',
    artifactTitle: 'Checkpoint #1 · Pending Review',
    artifactLines: [
      'Candidate selected: Addressable Graph Pointers',
      'Rollback invariant: verified across nested sub-tasks',
      'Human decision recorded at t = 0:11.6',
    ],
    activeNodeIds: ['spec', 'gsc', 'wamB', 'gate'],
    activeEdgeIds: ['spec-gsc', 'gsc-wamB', 'wamB-gate'],
    checks: [
      { label: 'Workspace scope bounded', state: 'verified' },
      { label: 'Parallel branch trace observable', state: 'verified' },
      { label: 'Human checkpoint #1 approved', state: 'verified' },
    ],
    activeBranchLabel: 'Converged · Branch ω-2',
  },
  {
    index: 3,
    startSec: 15.0,
    phaseLabel: '04 · Deep Synthesis & Verification',
    headline: 'WAM executes the approved plan while updating living artifact blocks',
    dialogueActor: 'Thylas coworker',
    dialogueBody:
      '“Integrating verified graph pointers into the specification, attaching reproducible validation checks, and refreshing context veins.”',
    artifactTitle: 'Living Spec · Synthesis Pass',
    artifactLines: [
      '+ Section 2.1: Addressable vein contract finalized',
      '+ Section 2.2: Explicit permission & rollback boundaries',
      'Cross-checking all citations against GSC memory nodes',
    ],
    activeNodeIds: ['spec', 'gsc', 'wamB', 'gate', 'artifact'],
    activeEdgeIds: ['spec-gsc', 'gsc-wamB', 'wamB-gate', 'gate-artifact'],
    checks: [
      { label: 'All citations resolved in GSC', state: 'verified' },
      { label: 'Permission boundaries enforced', state: 'verified' },
      { label: 'Final artifact integrity check', state: 'running' },
    ],
    activeBranchLabel: 'WAM synthesis pass running',
  },
  {
    index: 4,
    startSec: 21.0,
    phaseLabel: '05 · Durable Artifact Commit',
    headline: 'Verified work commits back into GSC so future sessions compound',
    dialogueActor: 'Thylas workspace',
    dialogueBody:
      '“All invariants verified and approved. Artifact v4 is now committed and addressable across every future session and coworker.”',
    artifactTitle: 'Committed Artifact · Handoff v4',
    artifactLines: [
      '✓ Commit hash: thylas://artifact/handoff-v4',
      '✓ Memory vein published to gsc://project/thylas-core',
      '✓ Ready for downstream engineering & team reuse',
    ],
    activeNodeIds: ['intent', 'spec', 'gsc', 'gate', 'artifact'],
    activeEdgeIds: ['intent-spec', 'spec-gsc', 'gsc-artifact', 'gate-artifact'],
    checks: [
      { label: 'All citations resolved in GSC', state: 'verified' },
      { label: 'Human final sign-off recorded', state: 'verified' },
      { label: 'Durable artifact committed', state: 'verified' },
    ],
    activeBranchLabel: 'Committed · Ready for next cycle',
  },
] as const;

export interface ResolvedWorkbenchState {
  timeSec: number;
  clockLabel: string;
  durationLabel: string;
  progressPercent: number;
  stage: WorkbenchStageSnapshot;
  activeEventIds: readonly string[];
}

export function clampWorkbenchTime(timeSec: number): number {
  if (!Number.isFinite(timeSec)) return 0;
  return Math.max(0, Math.min(WORKBENCH_DURATION_SEC, timeSec));
}

export function formatTimelineClock(timeSec: number): string {
  const clamped = clampWorkbenchTime(timeSec);
  const wholeSeconds = Math.floor(clamped);
  const minutes = Math.floor(wholeSeconds / 60);
  const seconds = wholeSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function resolveWorkbenchState(rawTimeSec: number): ResolvedWorkbenchState {
  const timeSec = clampWorkbenchTime(rawTimeSec);
  let stage: WorkbenchStageSnapshot = WORKBENCH_STAGES[0];
  for (const candidate of WORKBENCH_STAGES) {
    if (timeSec >= candidate.startSec) {
      stage = candidate;
    }
  }

  const activeEventIds: string[] = [];
  for (const track of WORKBENCH_TRACKS) {
    for (const ev of track.events) {
      const end = ev.endSec ?? ev.startSec + 0.9;
      if (timeSec >= ev.startSec - 0.35 && timeSec <= end + 0.35) {
        activeEventIds.push(ev.id);
      }
    }
  }

  return {
    timeSec,
    clockLabel: formatTimelineClock(timeSec),
    durationLabel: formatTimelineClock(WORKBENCH_DURATION_SEC),
    progressPercent: (timeSec / WORKBENCH_DURATION_SEC) * 100,
    stage,
    activeEventIds,
  };
}

// ── Chapter 3: GSC Context Scope Layers ──────────────────────────────────────

export interface ContextScopeLayer {
  id: 'session' | 'project' | 'organization';
  label: string;
  address: string;
  summary: string;
  highlights: readonly string[];
}

export const GSC_SCOPE_LAYERS: readonly ContextScopeLayer[] = [
  {
    id: 'session',
    label: 'Active Session',
    address: 'gsc://session/live-thread',
    summary:
      'Captures immediate workspace edits, open assumptions, and live coworker reasoning while keeping token budgets lean and inspectable.',
    highlights: [
      'Separates active working memory from raw conversation logs',
      'Streams structured updates straight into shared artifacts',
    ],
  },
  {
    id: 'project',
    label: 'Project Graph',
    address: 'gsc://project/thylas-core',
    summary:
      'Preserves verified specs, experiments, and architectural decisions across weeks of work so every new session begins with full continuity.',
    highlights: [
      'Addressable memory units link directly to prior verification checkpoints',
      'Multiple human and agent threads read the exact same source of truth',
    ],
  },
  {
    id: 'organization',
    label: 'Organization Memory',
    address: 'gsc://org/shared-grammar',
    summary:
      'Carries reusable operators, domain standards, and institutional conventions across independent research and product teams.',
    highlights: [
      'Explicit permission boundaries govern which workspaces read or write',
      'Keeps every cross-team reference traceable and auditable',
    ],
  },
] as const;

// ── Chapter 5: Verification & Safety Invariants ──────────────────────────────

export interface VerificationInvariant {
  index: string;
  title: string;
  description: string;
  guarantee: string;
}

export const VERIFICATION_INVARIANTS: readonly VerificationInvariant[] = [
  {
    index: '01',
    title: 'Addressable & Auditable Context',
    description:
      'Every statement, diff, and synthesized recommendation inside Thylas resolves back to an explicit Global Shared Context node—never an untraceable black-box prompt dump.',
    guarantee: 'Traceable across sessions',
  },
  {
    index: '02',
    title: 'Observable Long-Horizon Execution',
    description:
      'When WAM orchestrates multi-step exploration in unfamiliar workspaces, every branch, tool output, and plan adaptation renders live inside the workspace timeline.',
    guarantee: 'No silent background drift',
  },
  {
    index: '03',
    title: 'Bounded Autonomy & Deterministic Rollback',
    description:
      'Human collaborators define clear review gates and permission scopes upfront. Any intermediate state or branch merge can be inspected, revised, or rolled back cleanly.',
    guarantee: 'Human judgment stays primary',
  },
] as const;

// ── Chapter 6: Access & Ecosystem Pathways ───────────────────────────────────

export interface AccessPathway {
  id: string;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const ACCESS_PATHWAYS: readonly AccessPathway[] = [
  {
    id: 'pathway-workspace',
    kicker: 'Thylas Workspace',
    title: 'Start with Quickstart Guides',
    description:
      'Configure your first structured workspace, connect persistent context veins, and run verifiable human-agent sessions.',
    ctaLabel: 'Open Quickstart',
    href: '/developers/quickstart',
  },
  {
    id: 'pathway-developers',
    kicker: 'Developers & SDK',
    title: 'Build on GSC & WAM Primitives',
    description:
      'Explore technical documentation, API specifications, and open-source operators powering the CHORD ecosystem.',
    ctaLabel: 'Read Documentation',
    href: '/developers/docs',
  },
  {
    id: 'pathway-enterprise',
    kicker: 'Enterprise & Custom',
    title: 'Deploy for Complex Organizations',
    description:
      'Bring private agent infrastructure, auditable workspaces, and custom deployments to your research or engineering teams.',
    ctaLabel: 'Contact Sales',
    href: '/enterprise/contact',
  },
] as const;

// ── Unified 5-Column Multi-Group Site Footer Directory ───────────────────────

export interface UnifiedFooterLink {
  label: string;
  href: string;
}

export interface UnifiedFooterGroup {
  heading: string;
  links: readonly UnifiedFooterLink[];
}

export interface UnifiedFooterColumn {
  id: string;
  groups: readonly UnifiedFooterGroup[];
}

/**
 * Unified 5-column multi-group footer structure modeled on the final visual reference,
 * adapting seamlessly across dark (#000000), white (#FFFFFF), and archival (#FAF9F6) pages.
 */
export const UNIFIED_FOOTER_COLUMNS: readonly UnifiedFooterColumn[] = [
  {
    id: 'col-research',
    groups: [
      {
        heading: 'Research',
        links: [
          { label: 'Research Overview', href: '/research' },
          { label: 'Research Areas', href: '/research/areas' },
          { label: 'Technical Reports', href: '/research/reports' },
        ],
      },
      {
        heading: 'Safety',
        links: [
          { label: 'Safety & Reliability', href: '/research/safety' },
          { label: 'Agent Infrastructure', href: '/enterprise/infrastructure' },
        ],
      },
    ],
  },
  {
    id: 'col-products',
    groups: [
      {
        heading: 'Products',
        links: [
          { label: 'Thylas', href: '/products/thylas' },
          { label: 'Thylas Desktop', href: '/products/thylas/download' },
          { label: 'GSC', href: '/products/gsc' },
          { label: 'WAM', href: '/products/wam' },
          { label: 'CHORD Ecosystem', href: '/products/ecosystem' },
        ],
      },
      {
        heading: 'Platform',
        links: [
          { label: 'Documentation', href: '/developers/docs' },
          { label: 'API Reference', href: '/developers/api' },
        ],
      },
    ],
  },
  {
    id: 'col-enterprise',
    groups: [
      {
        heading: 'Enterprise',
        links: [
          { label: 'Overview', href: '/enterprise' },
          { label: 'Solutions', href: '/enterprise/solutions' },
          { label: 'Agent Infrastructure', href: '/enterprise/infrastructure' },
          { label: 'Custom Deployment', href: '/enterprise/deployment' },
          { label: 'Partners', href: '/enterprise/partners' },
          { label: 'Contact Sales', href: '/enterprise/contact' },
        ],
      },
    ],
  },
  {
    id: 'col-company',
    groups: [
      {
        heading: 'Company',
        links: [
          { label: 'About', href: '/company/about' },
          { label: 'Mission & Vision', href: '/company/mission' },
          { label: 'News', href: '/company/news' },
          { label: 'Careers', href: '/company/careers' },
          { label: 'Contact', href: '/company/contact' },
        ],
      },
    ],
  },
  {
    id: 'col-developers-more',
    groups: [
      {
        heading: 'Developers',
        links: [
          { label: 'Quickstart', href: '/developers/quickstart' },
          { label: 'GitHub', href: '/developers/open-source' },
          { label: 'Community', href: '/developers/community' },
        ],
      },
      {
        heading: 'Explore',
        links: [
          { label: 'Enter the Narrative', href: NARRATIVE_ROUTE },
          { label: 'Products Overview', href: '/products' },
          { label: 'Company Overview', href: '/company' },
        ],
      },
    ],
  },
] as const;

const VALID_CANONICAL_SET = new Set<string>([
  '/',
  NARRATIVE_ROUTE,
  '/products/thylas/download',
  ...TOPBAR_SECTIONS.map((s) => normalizePathname(s.href)),
  ...TOPBAR_SECTIONS.flatMap((s) => s.items.map((i) => normalizePathname(i.href))),
]);

export function isValidUnifiedRoute(href: string): boolean {
  if (!href.startsWith('/') || href.includes('#')) return false;
  return VALID_CANONICAL_SET.has(normalizePathname(href));
}

export type FooterSocialPlatform =
  | 'x'
  | 'youtube'
  | 'linkedin'
  | 'github'
  | 'discord'
  | 'instagram';

export interface FooterSocialLink {
  platform: FooterSocialPlatform;
  label: string;
  href: string;
  external: boolean;
}

export const FOOTER_SOCIAL_LINKS: readonly FooterSocialLink[] = [
  {
    platform: 'x',
    label: 'CHORD AI on X',
    href: 'https://x.com/chordai',
    external: true,
  },
  {
    platform: 'youtube',
    label: 'CHORD AI on YouTube',
    href: 'https://youtube.com/@chordai',
    external: true,
  },
  {
    platform: 'linkedin',
    label: 'CHORD AI on LinkedIn',
    href: 'https://linkedin.com/company/chordai',
    external: true,
  },
  {
    platform: 'github',
    label: 'CHORD AI Open Source on GitHub',
    href: '/developers/open-source',
    external: false,
  },
  {
    platform: 'discord',
    label: 'CHORD AI Community on Discord',
    href: 'https://discord.gg/chordai',
    external: true,
  },
  {
    platform: 'instagram',
    label: 'CHORD AI on Instagram',
    href: 'https://instagram.com/chordai',
    external: true,
  },
] as const;
