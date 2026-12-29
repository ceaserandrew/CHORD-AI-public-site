/**
 * CHORD AI Careers — Founder Team Catalog, Filtering, Validation & Email Payload Engine
 *
 * All five founding positions belong to the Founder Team under an equity-pool
 * allocation model (pre-salary stage). Submissions route to zhaoceaser@gmail.com.
 */

export const CAREERS_RECIPIENT_EMAIL = 'zhaoceaser@gmail.com' as const;

export type CareerTeam = 'Founder Team';

export type CareerLocation = 'Remote' | 'Chengdu';

export type CareerWorkModel = 'Remote' | 'On-site';

export type CareerEmploymentType = 'Equity Pool · Pre-Salary';

export interface CareerRole {
  id: string;
  title: string;
  team: CareerTeam;
  location: CareerLocation;
  workModel: CareerWorkModel;
  employmentType: CareerEmploymentType;
  summary: string;
  teamContext: string;
  responsibilities: readonly string[];
  qualifications: readonly string[];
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
  id: 'equity' | 'rhythm' | 'craft';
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

export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_RESUME_EXTENSIONS = [
  '.pdf',
  '.doc',
  '.docx',
  '.txt',
  '.md',
] as const;

export interface ResumeFileMeta {
  name: string;
  size: number;
  type: string;
}

export interface ApplicationFormInput {
  fullName: string;
  email: string;
  personalWebsite: string;
  githubUrl: string;
  otherProfiles: string;
  experience: string;
  personalPortrait: string;
  resumeFile?: ResumeFileMeta | null;
}

export interface ApplicationFieldErrors {
  fullName?: string;
  email?: string;
  personalWebsite?: string;
  githubUrl?: string;
  otherProfiles?: string;
  experience?: string;
  personalPortrait?: string;
  resumeFile?: string;
}

export interface ApplicationValidationResult {
  valid: boolean;
  errors: ApplicationFieldErrors;
}

export interface ApplicationEmailPayload {
  recipient: string;
  subject: string;
  text: string;
  replyTo: string;
}

export const FOUNDER_TEAM_STAGE_NOTICE = {
  eyebrow: 'Founder Team · Equity Pool Allocation (Pre-Salary Stage)',
  body: 'All five open positions below belong to the CHORD AI Founder Team. At this founding stage there is no cash salary yet — contributors participate directly in the founding equity pool and help define our architecture, culture, and long-term direction.',
} as const;

export const INITIAL_ROLE_FILTERS: RoleFilterState = {
  query: '',
  team: 'All',
  location: 'All',
};

export const CAREER_TEAM_OPTIONS: readonly ('All' | CareerTeam)[] = [
  'All',
  'Founder Team',
] as const;

export const CAREER_LOCATION_OPTIONS: readonly ('All' | CareerLocation)[] = [
  'All',
  'Remote',
  'Chengdu',
] as const;

const CANONICAL_TEAM_ORDER: readonly CareerTeam[] = ['Founder Team'];

export const CAREERS_PRINCIPLES: readonly CareerPrinciple[] = [
  {
    index: '01',
    title: 'Depth over velocity',
    body: 'We prefer fewer, sharper ideas examined to their structural roots over high-volume shipping cycles. Every artifact should remain legible a year after it was written.',
  },
  {
    index: '02',
    title: 'Small teams, complete ownership',
    body: 'Researchers, systems engineers, and artists sit inside the same working loop. The person who frames a question stays close to the architecture that answers it.',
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
    title: 'Founding equity pool',
    description:
      'Pre-salary stage with direct allocation from the CHORD AI founding equity pool, structured transparently around long-term ownership.',
  },
  {
    title: 'Dual Lab & Group horizon',
    description:
      'Work across the non-profit CHORD AI Lab and commercial CHORD AI Group, bridging fundamental inquiry with durable products.',
  },
  {
    title: 'Remote & Chengdu studio',
    description:
      'Four remote-first founding roles paired with an in-person convergence role working directly alongside Ceaser in Chengdu.',
  },
  {
    title: 'Direct architectural authorship',
    description:
      'Shape our infrastructure, visual identity, agent protocols, and meta-cognitive frameworks from first principles rather than inheriting legacy layers.',
  },
] as const;

export const CAREERS_CULTURE_CARDS: readonly CultureStackCard[] = [
  {
    id: 'mission-aligned',
    title: 'Mission-aligned',
    body: 'Our mission gives the work a shared purpose across CHORD AI Lab and CHORD AI Group. It guides the choices we make, from the research we pursue to how we shape human–computer interaction.',
    surfaceColor: '#FFD43B',
  },
  {
    id: 'bold-ambition',
    title: 'Bold ambition',
    body: 'There is no blueprint for much of what we do. We take on difficult questions in agent frameworks, LLMs, world models, and meta-cognition with imagination and structural rigor.',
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
    body: 'Interface clarity and narrative craft are never afterthoughts applied once modeling ends. Researchers, systems architects, and artists sit inside the same working loop.',
    surfaceColor: '#9BE7BE',
  },
] as const;

export const CAREERS_BENEFIT_CATEGORIES: readonly BenefitCategoryCard[] = [
  {
    id: 'equity',
    title: 'Founding equity & alignment',
    charmKey: 'amber',
    items: [
      {
        icon: 'circle-dollar',
        label: 'Pre-salary stage compensated directly through the founding equity pool',
      },
      {
        icon: 'briefcase',
        label: 'Clear milestone review as CHORD AI Group commercializes and scales',
      },
      {
        icon: 'check',
        label: 'Founding-member seat across both CHORD AI Lab and CHORD AI Group',
      },
      {
        icon: 'users',
        label: 'Direct collaboration with Ceaser and the core founding circle',
      },
    ],
  },
  {
    id: 'rhythm',
    title: 'Working rhythm',
    charmKey: 'coral',
    items: [
      {
        icon: 'check',
        label: 'Remote-first collaboration across timezones for four founding roles',
      },
      {
        icon: 'check',
        label: 'In-person Chengdu studio partnership for organizational convergence work',
      },
      {
        icon: 'check',
        label: 'Low-meeting operating norms with protected deep-work blocks',
      },
      {
        icon: 'check',
        label: 'Written-first design memos, specs, and transparent decision trails',
      },
    ],
  },
  {
    id: 'craft',
    title: 'Inquiry & authorship',
    charmKey: 'emerald',
    items: [
      {
        icon: 'book-open',
        label: 'Open research scope spanning agents, LLMs, world models, and HCI',
      },
      {
        icon: 'brain',
        label: 'Room to pursue foundational meta-cognition and convergence questions',
      },
      {
        icon: 'message-circle',
        label: 'Unfiltered critique loops between research, systems, and visual craft',
      },
      {
        icon: 'party-popper',
        label: 'Co-authoring flagship releases including Thylas, GSC, Rym, and WAM',
      },
    ],
  },
] as const;

/**
 * CHORD AI Founder Team Openings (5 roles: 4 Remote, 1 Chengdu).
 * Pre-salary stage with founding equity pool allocation.
 */
export const CAREER_ROLES: readonly CareerRole[] = [
  {
    id: 'cloud-deployment-specialist',
    title: 'Cloud Deployment Specialist',
    team: 'Founder Team',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Equity Pool · Pre-Salary',
    summary:
      'Architect and operate our cloud deployment backbone—beginning with agile third-party cloud platforms and evolving into our own self-built deployment infrastructure.',
    teamContext:
      'As a founding infrastructure partner in the Founder Team, you own how CHORD AI ships, scales, and isolates Thylas, GSC, and upcoming systems from early managed cloud stacks to custom in-house infrastructure.',
    responsibilities: [
      'Design and maintain reliable early-stage deployments using third-party cloud providers, edge networks, and managed databases.',
      'Plan and execute the staged transition from third-party hosting to a resilient self-built deployment and compute architecture.',
      'Establish reproducible CI/CD pipelines, secrets hygiene, observability, and cost-disciplined runtime isolation across products.',
    ],
    qualifications: [
      'Hands-on production experience with modern cloud platforms, container orchestration, Linux networking, and infrastructure-as-code.',
      'Pragmatic judgment on when to leverage managed services today versus building owned infrastructure for long-term control.',
      'High autonomy and clear written communication in a lean, remote founding environment.',
    ],
  },
  {
    id: 'visual-narrative-artist',
    title: 'Visual & Narrative Artist',
    team: 'Founder Team',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Equity Pool · Pre-Salary',
    summary:
      'Shape CHORD AI’s visual voice and narrative artifacts—crafting posters, editorial narrative documents, branding decks, and visual worlds across Lab and Group.',
    teamContext:
      'At CHORD AI, art and narrative are primary instruments of inquiry. Working inside the Founder Team, you translate abstract ideas in AI and human–computer interaction into unforgettable visual artifacts.',
    responsibilities: [
      'Create release posters, editorial narrative documents, and cohesive branding decks for CHORD AI Lab and CHORD AI Group.',
      'Evolve a distinct, timeless aesthetic language uniting typography, illustration, spatial composition, and motion direction.',
      'Collaborate directly with researchers and founders to distill complex technical breakthroughs into resonant visual stories.',
    ],
    qualifications: [
      'A distinctive portfolio demonstrating editorial art direction, poster design, narrative publications, or brand decks.',
      'Strong sensitivity to typography, pacing, negative space, and conceptual storytelling over generic SaaS templates.',
      'Curiosity about intelligence, computing history, and new forms of human–machine expression.',
    ],
  },
  {
    id: 'agent-collaboration-researcher',
    title: 'Agent Collaboration Researcher',
    team: 'Founder Team',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Equity Pool · Pre-Salary',
    summary:
      'Investigate multi-agent coordination, shared memory protocols, and human–agent collaboration primitives powering CHORD AI’s agent frameworks.',
    teamContext:
      'Within the Founder Team, this research track anchors how multiple agents and humans reason together across Thylas, GSC, and future collaborative runtimes without collapsing into opaque chaos.',
    responsibilities: [
      'Formulate and test architectures for multi-agent role allocation, conflict resolution, and persistent shared context.',
      'Design reproducible evaluations measuring collaboration quality, grounding fidelity, and failure recovery across long horizons.',
      'Publish internal research memos and co-design runtime primitives directly alongside systems builders.',
    ],
    qualifications: [
      'Demonstrated independent research or engineering depth in multi-agent systems, LLM orchestration, or distributed cognition.',
      'Comfort prototyping experiments rapidly in Python or TypeScript and critiquing failure traces honestly.',
      'Clear analytical writing and excitement for building foundational frameworks from first principles.',
    ],
  },
  {
    id: 'meta-cognition-framework-researcher',
    title: 'Meta-Cognition Framework Researcher',
    team: 'Founder Team',
    location: 'Remote',
    workModel: 'Remote',
    employmentType: 'Equity Pool · Pre-Salary',
    summary:
      'Explore and formalize meta-cognitive frameworks—studying how models and agents monitor uncertainty, reflect on reasoning traces, and adapt strategies over time.',
    teamContext:
      'Meta-cognition sits at the core of CHORD AI Lab’s inquiry into the internal mechanisms of LLMs and world models. You will push beyond surface prompting toward principled self-monitoring architectures.',
    responsibilities: [
      'Develop conceptual and empirical frameworks for model self-reflection, calibration, epistemic uncertainty, and strategy switching.',
      'Investigate internal mechanisms of LLMs and world models to ground meta-cognitive loops in measurable structural signals.',
      'Translate theoretical insights into inspectable protocols and interactive prototypes with the rest of the Founder Team.',
    ],
    qualifications: [
      'Strong foundation in machine learning research, cognitive science, formal reasoning, or mechanistic interpretability.',
      'Track record of original technical writing, open-source research experiments, or formal framework design.',
      'Patience for deep open-ended questions combined with discipline to turn ideas into testable artifacts.',
    ],
  },
  {
    id: 'convergence-researcher',
    title: 'Convergence Researcher',
    team: 'Founder Team',
    location: 'Chengdu',
    workModel: 'On-site',
    employmentType: 'Equity Pool · Pre-Salary',
    summary:
      'Work side-by-side with Ceaser in Chengdu to lead convergence design across CHORD AI’s products, protocols, and internal systems.',
    teamContext:
      'As CHORD AI develops Thylas, GSC, Rym, WAM, and foundational research tracks in parallel, convergence keeps the whole organization coherent. This in-person Chengdu role partners directly with Ceaser on systemic synthesis.',
    responsibilities: [
      'Partner directly with Ceaser in Chengdu to align product architectures, interaction grammars, and conceptual models across the organization.',
      'Identify structural overlaps and hidden tensions between research outputs and shipping systems, distilling them into unified primitives.',
      'Co-author organizational methodology documents, architecture convergence specs, and cross-product design reviews.',
    ],
    qualifications: [
      'Rare blend of systems thinking, product sensibility, and conceptual clarity across AI research and human–computer interaction.',
      'Ability to synthesize sprawling technical and creative threads into clean, durable structures in close daily collaboration.',
      'Based in or willing to work on-site in Chengdu alongside Ceaser as part of the core Founder Team.',
    ],
  },
] as const;

export function isAllowedCareerRoleId(roleId: string): boolean {
  if (roleId === 'general-interest') {
    return true;
  }
  return CAREER_ROLES.some((role) => role.id === roleId);
}

export function resolveCareerRoleTitle(roleId: string): string | null {
  if (roleId === 'general-interest') {
    return 'Founder Team — General Interest';
  }
  const match = CAREER_ROLES.find((role) => role.id === roleId);
  return match ? match.title : null;
}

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
      role.employmentType,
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
    return `${role.location} · Equity Pool`;
  }
  return `${role.location} · ${role.workModel} · Equity Pool`;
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
const EXPLICIT_SCHEME_PATTERN = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

export function sanitizeSingleLineHeader(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > 400) return false;

  // Explicitly block non-http(s) URI schemes such as javascript:, data:, vbscript:, file:
  if (
    EXPLICIT_SCHEME_PATTERN.test(trimmed) &&
    !/^https?:\/\//i.test(trimmed)
  ) {
    return false;
  }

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

const UNSAFE_SCHEME_IN_TEXT = /\b(javascript|data|vbscript|file):/i;

export function sanitizeResumeFilename(rawName: string): string {
  const base = rawName.split(/[/\\]/).pop() ?? '';
  const cleaned = base
    .replace(/[\r\n\t\0<>:"|?*]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 'resume.pdf';
  return cleaned.slice(0, 120);
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateResumeFileMeta(
  file: ResumeFileMeta | null | undefined
): string | null {
  if (!file) return null;

  const cleanName = sanitizeResumeFilename(file.name).toLowerCase();
  const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) =>
    cleanName.endsWith(ext)
  );
  if (!hasAllowedExt) {
    return 'Please upload a PDF, DOC, DOCX, TXT, or Markdown file.';
  }

  if (file.size <= 0) {
    return 'The selected file appears to be empty.';
  }

  if (file.size > RESUME_MAX_BYTES) {
    return 'Resume file must be 5 MB or smaller.';
  }

  return null;
}

export function validateApplicationInput(
  input: ApplicationFormInput
): ApplicationValidationResult {
  const errors: ApplicationFieldErrors = {};

  const fullName = input.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your name.';
  } else if (fullName.length > 120) {
    errors.fullName = 'Name must be 120 characters or fewer.';
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter an email address where we can reach you.';
  } else if (email.length > 180 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., alex@domain.com).';
  }

  const personalWebsite = input.personalWebsite.trim();
  if (personalWebsite.length > 0 && !isValidOptionalUrl(personalWebsite)) {
    errors.personalWebsite =
      'Please enter a valid http(s) link (e.g., https://yourdomain.com).';
  }

  const githubUrl = input.githubUrl.trim();
  if (githubUrl.length > 0 && !isValidOptionalUrl(githubUrl)) {
    errors.githubUrl =
      'Please enter a valid http(s) link (e.g., https://github.com/username).';
  }

  const otherProfiles = input.otherProfiles.trim();
  if (otherProfiles.length > 600) {
    errors.otherProfiles = 'Other profiles must be 600 characters or fewer.';
  } else if (UNSAFE_SCHEME_IN_TEXT.test(otherProfiles)) {
    errors.otherProfiles = 'Please use standard profile links or handles only.';
  }

  const experience = input.experience.trim();
  if (experience.length < 15) {
    errors.experience =
      'Please share a brief overview of your experience (at least 15 characters).';
  } else if (experience.length > 3000) {
    errors.experience = 'Please keep your experience under 3,000 characters.';
  }

  const personalPortrait = input.personalPortrait.trim();
  if (personalPortrait.length < 15) {
    errors.personalPortrait =
      'Please share how you see your own personal portrait (at least 15 characters).';
  } else if (personalPortrait.length > 3000) {
    errors.personalPortrait =
      'Please keep your personal portrait under 3,000 characters.';
  }

  const resumeError = validateResumeFileMeta(input.resumeFile);
  if (resumeError) {
    errors.resumeFile = resumeError;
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

export function buildApplicationEmailPayload(params: {
  roleTitle: string;
  referenceCode: string;
  input: ApplicationFormInput;
  submittedAt: string;
}): ApplicationEmailPayload {
  const safeRole = sanitizeSingleLineHeader(params.roleTitle);
  const safeName = sanitizeSingleLineHeader(params.input.fullName);
  const safeEmail = sanitizeSingleLineHeader(params.input.email);
  const safeWebsite = sanitizeSingleLineHeader(
    params.input.personalWebsite || 'Not provided'
  );
  const safeGithub = sanitizeSingleLineHeader(
    params.input.githubUrl || 'Not provided'
  );
  const safeOtherProfiles = params.input.otherProfiles.trim() || 'Not provided';
  const cleanExperience = params.input.experience.trim();
  const cleanPortrait = params.input.personalPortrait.trim();
  const resumeSummary = params.input.resumeFile
    ? `${sanitizeResumeFilename(params.input.resumeFile.name)} (${formatFileSize(params.input.resumeFile.size)})`
    : 'Not uploaded';

  const subject = `[CHORD AI Founder Team] ${safeRole} — ${safeName} (${params.referenceCode})`;
  const text = [
    'CHORD AI — Founder Team Application',
    '====================================',
    `Reference: ${params.referenceCode}`,
    `Role: ${safeRole}`,
    'Team: Founder Team (Equity Pool · Pre-Salary Stage)',
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Personal Website: ${safeWebsite}`,
    `GitHub: ${safeGithub}`,
    `Other Profiles: ${safeOtherProfiles}`,
    `Resume: ${resumeSummary}`,
    `Submitted At: ${params.submittedAt}`,
    '',
    '1. Brief Experience:',
    '--------------------',
    cleanExperience,
    '',
    '2. Personal Portrait:',
    '---------------------',
    cleanPortrait,
  ].join('\n');

  return {
    recipient: CAREERS_RECIPIENT_EMAIL,
    subject,
    text,
    replyTo: safeEmail,
  };
}

export function buildApplicationMailtoHref(
  payload: Pick<ApplicationEmailPayload, 'recipient' | 'subject' | 'text'>
): string {
  const subjectParam = encodeURIComponent(payload.subject);
  const bodyParam = encodeURIComponent(payload.text);
  return `mailto:${payload.recipient}?subject=${subjectParam}&body=${bodyParam}`;
}
