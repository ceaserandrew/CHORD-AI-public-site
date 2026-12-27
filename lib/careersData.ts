/**
 * CHORD AI Careers — Pure Data Catalog, Filtering & Form Validation Engine
 *
 * All open roles below are concise placeholder templates structured for easy
 * manual replacement once live openings are ready. Keep entries in this single
 * module so filtering, team grouping, and the role detail drawer update
 * automatically.
 */

export type CareerTeam =
  | 'Research'
  | 'Engineering'
  | 'Product & Design'
  | 'Operations';

export type CareerLocation = 'San Francisco' | 'London' | 'Remote';

export type CareerWorkModel = 'Hybrid' | 'On-site' | 'Remote';

export interface CareerRole {
  id: string;
  title: string;
  team: CareerTeam;
  location: CareerLocation;
  workModel: CareerWorkModel;
  employmentType: 'Full-time';
  summary: string;
  teamContext: string;
  responsibilities: readonly string[];
  qualifications: readonly string[];
  /** Marks concise starter records intended for future replacement with live reqs. */
  isPlaceholder: true;
}

export interface CareerPrinciple {
  index: string;
  title: string;
  body: string;
}

export interface CareerBenefit {
  title: string;
  description: string;
}

export interface CultureStackCard {
  id: string;
  title: string;
  body: string;
  surfaceColor: string;
}

export type BenefitIconKey =
  | 'stethoscope'
  | 'brain'
  | 'heart-pulse'
  | 'circle-dollar'
  | 'plane'
  | 'check'
  | 'book-open'
  | 'briefcase'
  | 'users'
  | 'party-popper'
  | 'utensils'
  | 'message-circle';

export interface BenefitListItem {
  icon: BenefitIconKey;
  label: string;
}

export interface BenefitCategoryCard {
  id: 'employees' | 'life-family' | 'culture-dev';
  title: string;
  charmKey: 'amber' | 'coral' | 'emerald';
  items: readonly BenefitListItem[];
}

export interface RoleFilterState {
  query: string;
  team: 'All' | CareerTeam;
  location: 'All' | CareerLocation;
}

export interface RoleTeamGroup {
  team: CareerTeam;
  roles: CareerRole[];
}

export interface ApplicationFormInput {
  fullName: string;
  email: string;
  portfolioUrl: string;
  note: string;
}

export interface ApplicationFieldErrors {
  fullName?: string;
  email?: string;
  portfolioUrl?: string;
  note?: string;
}

export interface ApplicationValidationResult {
  valid: boolean;
  errors: ApplicationFieldErrors;
}

export const INITIAL_ROLE_FILTERS: RoleFilterState = {
  query: '',
  team: 'All',
  location: 'All',
};

export const CAREER_TEAM_OPTIONS: readonly ('All' | CareerTeam)[] = [
  'All',
  'Research',
  'Engineering',
  'Product & Design',
  'Operations',
] as const;

export const CAREER_LOCATION_OPTIONS: readonly ('All' | CareerLocation)[] = [
  'All',
  'San Francisco',
  'London',
  'Remote',
] as const;

const CANONICAL_TEAM_ORDER: readonly CareerTeam[] = [
  'Research',
  'Engineering',
  'Product & Design',
  'Operations',
];

export const CAREERS_PRINCIPLES: readonly CareerPrinciple[] = [
  {
    index: '01',
    title: 'Depth over velocity',
    body: 'We prefer fewer, sharper ideas examined to their structural roots over high-volume shipping cycles. Every artifact should remain legible a year after it was written.',
  },
  {
    index: '02',
    title: 'Small teams, complete ownership',
    body: 'Researchers, systems engineers, and designers sit inside the same working loop. The person who frames a question stays close to the architecture that answers it.',
  },
  {
    index: '03',
    title: 'Inspectable work in the open',
    body: 'Our systems exist to make reasoning verifiable rather than theatrical. Internally, we hold ourselves to the same standard: written memos, reproducible evaluations, and honest failure logs.',
  },
  {
    index: '04',
    title: 'Craft as a research discipline',
    body: 'Interface clarity is not a coat of polish applied after modeling finishes. How a person navigates state, uncertainty, and memory directly determines what intelligence can accomplish.',
  },
] as const;

export const CAREERS_BENEFITS: readonly CareerBenefit[] = [
  {
    title: 'Compensation & equity',
    description:
      'Competitive base salary paired with meaningful long-term equity ownership reviewed transparently as the company grows.',
  },
  {
    title: 'Health & family care',
    description:
      'Comprehensive medical, dental, and vision coverage for you and your dependents, plus generous parental and family leave.',
  },
  {
    title: 'Research & learning support',
    description:
      'Annual stipend for papers, conferences, books, courses, and independent technical study aligned with your craft.',
  },
  {
    title: 'Equipment & workspace',
    description:
      'High-spec compute hardware, studio-grade peripherals, and ergonomic desk setup whether you work from a hub or home.',
  },
  {
    title: 'Focused schedules & rest',
    description:
      'Low-meeting operating norms with protected deep-work blocks and flexible paid time off that teams actively take.',
  },
  {
    title: 'Hubs & remote rhythm',
    description:
      'Quiet studios in San Francisco and London alongside thoughtful remote roles with regular in-person working weeks.',
  },
] as const;

export const CAREERS_CULTURE_CARDS: readonly CultureStackCard[] = [
  {
    id: 'mission-aligned',
    title: 'Mission-aligned',
    body: 'Our mission gives the work a shared purpose across teams. It guides the choices we make, from the research we pursue to how we consider the long-term impact of our work on people and society.',
    surfaceColor: '#FFD43B',
  },
  {
    id: 'bold-ambition',
    title: 'Bold ambition',
    body: 'There’s no blueprint for much of what we do. We take on difficult problems with imagination, rigor, and responsibility, with a willingness to challenge assumptions and explore new approaches as we go.',
    surfaceColor: '#CFA8FF',
  },
  {
    id: 'inspectable-rigor',
    title: 'Inspectable rigor',
    body: 'We build systems that make reasoning verifiable rather than theatrical. Written memos, reproducible evaluations, and honest failure analyses keep our work durable long after launch.',
    surfaceColor: '#A5D8FF',
  },
  {
    id: 'craft-as-research',
    title: 'Craft as research',
    body: 'Interface clarity is never an afterthought applied once modeling ends. Researchers, systems engineers, and designers sit inside the same working loop from first hypothesis to shipped product.',
    surfaceColor: '#9BE7BE',
  },
] as const;

export const CAREERS_BENEFIT_CATEGORIES: readonly BenefitCategoryCard[] = [
  {
    id: 'employees',
    title: 'For employees',
    charmKey: 'amber',
    items: [
      {
        icon: 'stethoscope',
        label: 'Competitive health and well-being benefits tailored to your location',
      },
      {
        icon: 'brain',
        label: 'Mental healthcare support and confidential counseling',
      },
      {
        icon: 'heart-pulse',
        label: 'Annual lifestyle and home studio spending allowance',
      },
      {
        icon: 'circle-dollar',
        label: 'Company-sponsored retirement plan and long-term equity',
      },
      {
        icon: 'plane',
        label: 'Global business travel coverage for you and accompanying dependents',
      },
    ],
  },
  {
    id: 'life-family',
    title: 'Life & family',
    charmKey: 'coral',
    items: [
      {
        icon: 'check',
        label: '24 weeks paid parental leave, including adoption',
      },
      {
        icon: 'check',
        label: 'Flexible work-from-home transition following parental leave',
      },
      {
        icon: 'check',
        label: 'Comprehensive life and disability coverage',
      },
      {
        icon: 'check',
        label: 'Fertility treatment and family planning support',
      },
      {
        icon: 'check',
        label: 'Backup childcare, eldercare, and family assistance',
      },
      {
        icon: 'check',
        label: 'Generous paid time off to rest and recharge',
      },
    ],
  },
  {
    id: 'culture-dev',
    title: 'Culture & development',
    charmKey: 'emerald',
    items: [
      {
        icon: 'book-open',
        label: 'Annual learning, papers, and development stipend',
      },
      {
        icon: 'briefcase',
        label: 'Research conference and technical travel budget',
      },
      {
        icon: 'users',
        label: 'Cross-disciplinary reading groups and guilds',
      },
      {
        icon: 'party-popper',
        label: 'Team gatherings and seasonal studio working weeks',
      },
      {
        icon: 'utensils',
        label: 'Daily breakfast, lunch, and dinner at our primary hubs',
      },
      {
        icon: 'message-circle',
        label: 'Dedicated coaching sessions for you and your craft',
      },
    ],
  },
] as const;

/**
 * Concise placeholder role templates.
 * Replace entries in this array when publishing finalized openings.
 */
export const CAREER_ROLES: readonly CareerRole[] = [
  {
    id: 'research-scientist-structured-reasoning',
    title: 'Research Scientist, Structured Reasoning',
    team: 'Research',
    location: 'San Francisco',
    workModel: 'Hybrid',
    employmentType: 'Full-time',
    summary:
      'Design training objectives and formal verification benchmarks for long-horizon collaborative reasoning.',
    teamContext:
      'The Reasoning group studies how models maintain coherent assumptions, surface uncertainty, and revise plans across multi-turn human collaboration.',
    responsibilities: [
      'Formulate and run experiments improving multi-step state consistency and grounded revision.',
      'Build reproducible evaluation suites measuring factual precision and calibration under ambiguity.',
      'Collaborate directly with systems engineers to translate research prototypes into Thylas.',
    ],
    qualifications: [
      'Track record of original work in machine learning, formal reasoning, or language model post-training.',
      'Fluency in Python and modern distributed training or evaluation workflows.',
      'Clear written communication and comfort critiquing experimental assumptions rigorously.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'research-engineer-verification-evals',
    title: 'Research Engineer, Verification & Evals',
    team: 'Research',
    location: 'London',
    workModel: 'Hybrid',
    employmentType: 'Full-time',
    summary:
      'Build high-signal evaluation harnesses that test agent reliability before capabilities reach production.',
    teamContext:
      'Verification & Evals creates the empirical backbone behind every model and workflow release at CHORD AI, turning qualitative failure modes into crisp tests.',
    responsibilities: [
      'Architect deterministic and rubric-based evaluation pipelines across multi-agent dialogue tasks.',
      'Partner with researchers to diagnose regression patterns and inspect trajectory traces.',
      'Maintain lightweight internal tooling for comparing model versions side by side.',
    ],
    qualifications: [
      'Strong software engineering fundamentals in Python or TypeScript alongside ML evaluation experience.',
      'Careful statistical intuition for isolating signal from noisy benchmark runs.',
      'Experience designing developer-friendly test infrastructure or data pipelines.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'staff-systems-engineer-agent-runtime',
    title: 'Staff Systems Engineer, Agent Runtime',
    team: 'Engineering',
    location: 'San Francisco',
    workModel: 'Hybrid',
    employmentType: 'Full-time',
    summary:
      'Lead the low-latency orchestration layer that coordinates persistent agent sessions and tool execution.',
    teamContext:
      'Runtime Engineering builds the durable execution engine powering Thylas workspaces, ensuring concurrent human and agent actions remain predictable and inspectable.',
    responsibilities: [
      'Design fault-tolerant state machines for long-running multi-agent sessions and resumable timelines.',
      'Optimize streaming throughput, checkpoint latency, and isolation boundaries across tool sandboxes.',
      'Establish architectural standards and mentor engineers across core platform services.',
    ],
    qualifications: [
      'Deep experience building distributed backend systems, runtimes, or event-sourced architectures.',
      'Proficiency in Rust, Go, or TypeScript with disciplined production observability habits.',
      'Proven ability to simplify complex concurrency models into reliable primitives.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'senior-frontend-engineer-workspace-systems',
    title: 'Senior Frontend Engineer, Workspace Systems',
    team: 'Engineering',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Full-time',
    summary:
      'Craft fast, keyboard-first collaborative interfaces for inspecting structured dialogue and live artifacts.',
    teamContext:
      'Workspace Systems turns complex reasoning graphs and parallel agent streams into calm, editorial-grade web software that feels instantaneous.',
    responsibilities: [
      'Implement resilient client state synchronization for multi-pane workspaces and live timelines.',
      'Raise the bar on typographic fidelity, accessibility, and 60fps interaction responsiveness.',
      'Work hand-in-hand with designers to prototype and refine novel human-AI interaction patterns.',
    ],
    qualifications: [
      'Extensive production experience with React, TypeScript, and modern browser rendering performance.',
      'High visual sensitivity and deep care for keyboard navigation, focus management, and semantic HTML.',
      'Portfolio of intricate interactive web applications shipped with small engineering teams.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'distributed-systems-engineer-context-storage',
    title: 'Distributed Systems Engineer, Context Storage',
    team: 'Engineering',
    location: 'London',
    workModel: 'Hybrid',
    employmentType: 'Full-time',
    summary:
      'Engineer versioned memory and retrieval infrastructure for durable team and agent knowledge.',
    teamContext:
      'Context Storage ensures teams never lose the provenance behind a decision, indexing documents, citations, and session snapshots with strict access isolation.',
    responsibilities: [
      'Build versioned storage primitives supporting fast branching, diffing, and scoped context retrieval.',
      'Design end-to-end encryption, tenant isolation, and audit logging across workspace boundaries.',
      'Tune indexing and query latency across hybrid structured and semantic search workloads.',
    ],
    qualifications: [
      'Strong background in databases, search engines, or storage systems engineering.',
      'Familiarity with security-first multi-tenant architecture and data integrity guarantees.',
      'Pragmatic debugging skills under real production scale and latency budgets.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'staff-product-designer-thylas',
    title: 'Staff Product Designer, Thylas',
    team: 'Product & Design',
    location: 'San Francisco',
    workModel: 'Hybrid',
    employmentType: 'Full-time',
    summary:
      'Shape the visual language and interaction grammar of structured AI collaboration across desktop and web.',
    teamContext:
      'Design at CHORD AI sits directly beside research and engineering. We favor quiet typographic precision over decorative chrome.',
    responsibilities: [
      'Define end-to-end workflows for multi-party dialogue, artifact versioning, and verification states.',
      'Evolve our typographic system, spatial rhythm, and reusable component architecture.',
      'Prototype directly with engineers in code and conduct direct sessions with early research teams.',
    ],
    qualifications: [
      'Demonstrated craft across complex productivity, developer, or editorial software products.',
      'Strong command of typography, layout systems, and interaction prototyping.',
      'Ability to synthesize ambiguous technical concepts into serene, obvious interfaces.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'product-manager-developer-platform',
    title: 'Product Manager, Developer Platform',
    team: 'Product & Design',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Full-time',
    summary:
      'Guide our APIs, SDKs, and schema standards for teams embedding verifiable reasoning into custom tools.',
    teamContext:
      'Developer Platform bridges CHORD AI’s core research runtime with external engineering teams building reliable agent workflows in production.',
    responsibilities: [
      'Define roadmap priorities across API ergonomics, documentation, and developer onboarding.',
      'Work directly with design partners to identify friction points and validate interface contracts.',
      'Author crisp technical specifications that align research, runtime, and documentation teams.',
    ],
    qualifications: [
      'Experience owning developer-facing APIs, SDKs, or infrastructure products from zero to adoption.',
      'Technical fluency to read API specs, inspect logs, and reason through systems trade-offs.',
      'Clear, unhurried writing style grounded in concrete user evidence.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'research-operations-lead',
    title: 'Research Operations Lead',
    team: 'Operations',
    location: 'San Francisco',
    workModel: 'On-site',
    employmentType: 'Full-time',
    summary:
      'Coordinate compute allocation, external academic partnerships, and calm day-to-day studio operations.',
    teamContext:
      'Operations keeps CHORD AI’s research and engineering groups focused on deep work by running lean, high-trust systems behind the scenes.',
    responsibilities: [
      'Manage compute vendor relationships, evaluation partner logistics, and internal planning cadence.',
      'Coordinate hiring loops, studio gatherings, and onboarding with warmth and precision.',
      'Build lightweight operational playbooks that scale without introducing bureaucracy.',
    ],
    qualifications: [
      'Proven leadership in research operations, technical program management, or early-stage ops.',
      'High discretion, crisp organization, and comfort working closely with technical leadership.',
      'Bias for simple, dependable processes over heavy administrative overhead.',
    ],
    isPlaceholder: true,
  },
] as const;

export function filterCareerRoles(
  roles: readonly CareerRole[],
  filters: RoleFilterState
): CareerRole[] {
  const normalizedTokens = filters.query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return roles.filter((role) => {
    if (filters.team !== 'All' && role.team !== filters.team) {
      return false;
    }

    if (filters.location !== 'All' && role.location !== filters.location) {
      return false;
    }

    if (normalizedTokens.length === 0) {
      return true;
    }

    const haystack = [
      role.title,
      role.team,
      role.location,
      role.workModel,
      role.summary,
      role.teamContext,
    ]
      .join(' ')
      .toLowerCase();

    return normalizedTokens.every((token) => haystack.includes(token));
  });
}

export function groupCareerRolesByTeam(
  roles: readonly CareerRole[]
): RoleTeamGroup[] {
  return CANONICAL_TEAM_ORDER.map((team) => ({
    team,
    roles: roles.filter((role) => role.team === team),
  })).filter((group) => group.roles.length > 0);
}

export function countActiveFilters(filters: RoleFilterState): number {
  let count = 0;
  if (filters.query.trim().length > 0) count += 1;
  if (filters.team !== 'All') count += 1;
  if (filters.location !== 'All') count += 1;
  return count;
}

export function formatTabularCount(count: number): string {
  return String(Math.max(0, count)).padStart(2, '0');
}

export function formatRoleLocationMeta(
  role: Pick<CareerRole, 'location' | 'workModel' | 'employmentType'>
): string {
  if (role.location === role.workModel) {
    return `${role.location} · ${role.employmentType}`;
  }
  return `${role.location} · ${role.workModel}`;
}

export function formatRoleDirectoryCountLabel(
  filteredCount: number,
  totalCount: number,
  activeFilters: number
): string {
  const unit = filteredCount === 1 ? 'role' : 'roles';
  if (activeFilters > 0) {
    return `${filteredCount} of ${totalCount} ${unit}`;
  }
  return `${filteredCount} ${unit}`;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.hostname.includes('.') &&
      !parsed.hostname.startsWith('.') &&
      !parsed.hostname.endsWith('.')
    );
  } catch {
    return false;
  }
}

export function validateApplicationInput(
  input: ApplicationFormInput
): ApplicationValidationResult {
  const errors: ApplicationFieldErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter an email address where we can reach you.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., alex@domain.com).';
  }

  if (input.portfolioUrl.trim().length > 0 && !isValidOptionalUrl(input.portfolioUrl)) {
    errors.portfolioUrl =
      'Please enter a valid link (e.g., https://github.com/username).';
  }

  if (input.note.trim().length < 15) {
    errors.note =
      'Please share a short note (at least 15 characters) about your work and interest.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildApplicationReference(
  roleKey: string,
  submissionNumber: number
): string {
  let hash = 0;
  for (let i = 0; i < roleKey.length; i += 1) {
    hash = (hash * 31 + roleKey.charCodeAt(i)) % 900;
  }
  const suffix = String(100 + hash).padStart(3, '0');
  const seq = String(Math.max(1, submissionNumber)).padStart(2, '0');
  return `CHRD-${seq}${suffix}`;
}
