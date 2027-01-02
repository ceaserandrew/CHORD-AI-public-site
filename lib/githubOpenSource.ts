export const GITHUB_ORG_LOGIN = 'CHORD-ai-org';
export const GITHUB_ORG_NAME = 'CHORD AI';
export const GITHUB_ORG_URL = 'https://github.com/CHORD-ai-org';
export const GITHUB_API_ORG_URL = 'https://api.github.com/orgs/CHORD-ai-org';
export const GITHUB_API_REPOS_URL =
  'https://api.github.com/orgs/CHORD-ai-org/repos?type=public&sort=updated&per_page=50';

export type OpenSourceTrackId =
  | 'all'
  | 'workspaces-agents'
  | 'context-infrastructure'
  | 'skills-tooling'
  | 'research-ecosystem';

export type ConcreteOpenSourceTrackId = Exclude<OpenSourceTrackId, 'all'>;

export type RepositorySortKey = 'updated' | 'stars' | 'name';

export type GitHubDataSource = 'live' | 'curated-fallback';

export interface GitHubOrganizationSnapshot {
  login: string;
  name: string;
  tagline: string;
  description: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  createdAt: string;
  totalStars: number;
  primaryLanguages: readonly string[];
}

export interface OpenSourceRepository {
  id: number;
  name: string;
  fullName: string;
  description: string;
  isCuratedDescription: boolean;
  htmlUrl: string;
  homepage: string | null;
  cloneUrl: string;
  language: string | null;
  license: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  topics: readonly string[];
  defaultBranch: string;
  pushedAt: string;
  archived: boolean;
  track: ConcreteOpenSourceTrackId;
  featured: boolean;
}

export interface GitHubHubPayload {
  source: GitHubDataSource;
  syncedAt: string;
  fallbackNote?: string;
  organization: GitHubOrganizationSnapshot;
  repositories: readonly OpenSourceRepository[];
}

export interface OpenSourceTrackMeta {
  id: OpenSourceTrackId;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface EcosystemLayerSpec {
  id: string;
  index: string;
  name: string;
  symbol: string;
  role: string;
  summary: string;
  trackId: ConcreteOpenSourceTrackId;
  repoNames: readonly string[];
  siteHref: string;
  siteLabel: string;
}

export interface ForthcomingTrackSpec {
  id: string;
  index: string;
  title: string;
  trackLabel: string;
  status: 'Forthcoming';
  scope: string;
  expectedArtifacts: string;
}

export interface ContributionPathwaySpec {
  index: string;
  title: string;
  summary: string;
  actionLabel: string;
  href: string;
  external: boolean;
}

export const GITHUB_PAGE_MANIFESTO = {
  eyebrow: 'Developers · Open Source & GitHub',
  accessionCode: 'ORG · CHORD-ai-org',
  headline: 'Open foundations built in the light.',
  lead: 'CHORD-ai-org is our independent research and engineering organization on GitHub—publishing persistent context infrastructure, agent workspaces, reusable skills, and foundational documentation in the open.',
  secondaryNote:
    'Every repository listed below links directly to our live GitHub organization. Public tracks are synced from GitHub and paired with their architectural role across the CHORD stack.',
} as const;

export const OPEN_SOURCE_TRACKS: readonly OpenSourceTrackMeta[] = [
  {
    id: 'all',
    label: 'All Repositories',
    shortLabel: 'All',
    summary: 'Complete public index under CHORD-ai-org.',
  },
  {
    id: 'workspaces-agents',
    label: 'Workspaces & Agents',
    shortLabel: 'Workspaces',
    summary: 'Human–agent dialogue environments and collaborative workspaces.',
  },
  {
    id: 'context-infrastructure',
    label: 'Context & GSC',
    shortLabel: 'Context',
    summary: 'Global Shared Context core, MCP bridges, and browser extensions.',
  },
  {
    id: 'skills-tooling',
    label: 'Skills & Community',
    shortLabel: 'Skills',
    summary: 'Composable agent skills and open developer forum tooling.',
  },
  {
    id: 'research-ecosystem',
    label: 'Research & Brand',
    shortLabel: 'Research',
    summary: 'Rym architecture notes, living character systems, and org documentation.',
  },
] as const;

export const TRACK_LABEL_BY_ID: Record<ConcreteOpenSourceTrackId, string> = {
  'workspaces-agents': 'Workspaces & Agents',
  'context-infrastructure': 'Context & GSC',
  'skills-tooling': 'Skills & Community',
  'research-ecosystem': 'Research & Brand',
};

/**
 * Editorial context descriptions used only when a public repository on GitHub
 * does not yet specify a `description` field.
 */
export const CURATED_DESCRIPTION_BY_REPO: Record<string, string> = {
  'Purpose-Space':
    'Exploratory workspace modeling evolving purpose, alignment, and shared cognitive state across sessions.',
  'Rym-Docs':
    'Technical documentation and architectural notes for Rym compact language models and self-state systems.',
  'chord-ai-org.github.io':
    'Public organization web presence and static documentation portal for CHORD-ai-org.',
  '.github':
    'Organization profile README, shared community health files, and repository governance conventions.',
  'CHORD-info':
    'Canonical organizational briefs, ecosystem references, and foundational CHORD AI background materials.',
  'gsc-site':
    'Web documentation and interactive showcase surface for Global Shared Context (GSC).',
};

const FEATURED_REPO_NAMES = new Set<string>([
  'Thylas',
  'GSC',
  'chord-ai-skills',
  'GSC-Browser-Extension',
  'GSC-MCP-for-Codex',
  'Huabu',
  'KNOCK',
  'Rym-Docs',
]);

export const ECOSYSTEM_LAYERS: readonly EcosystemLayerSpec[] = [
  {
    id: 'thylas',
    index: '01',
    name: 'Thylas & Huabu',
    symbol: 'τ',
    role: 'Human–Agent Workspaces',
    summary:
      'Unified dialogue and thinking environments where humans and agents organize resources, verify reasoning, and build durable artifacts together.',
    trackId: 'workspaces-agents',
    repoNames: ['Thylas', 'Huabu', 'Purpose-Space'],
    siteHref: '/products/thylas',
    siteLabel: 'Explore Thylas',
  },
  {
    id: 'gsc',
    index: '02',
    name: 'Global Shared Context',
    symbol: 'σ',
    role: 'Persistent Context Infrastructure',
    summary:
      'Addressable, structured memory shared across sessions, browsers, and coding agents—including native MCP integration for Codex.',
    trackId: 'context-infrastructure',
    repoNames: ['GSC', 'GSC-Browser-Extension', 'GSC-MCP-for-Codex', 'gsc-site'],
    siteHref: '/products/gsc',
    siteLabel: 'Explore GSC',
  },
  {
    id: 'skills-wam',
    index: '03',
    name: 'Skills & Developer Commons',
    symbol: 'ω',
    role: 'Composable Agent Capabilities',
    summary:
      'Reusable high-leverage skills for complex multi-step tasks paired with KNOCK, our open forum for builder dialogue and long-horizon agent design.',
    trackId: 'skills-tooling',
    repoNames: ['chord-ai-skills', 'KNOCK'],
    siteHref: '/products/wam',
    siteLabel: 'WAM Overview',
  },
  {
    id: 'rym-research',
    index: '04',
    name: 'Rym & Living Grammar',
    symbol: 'γ',
    role: 'Compact Models & Research Notes',
    summary:
      'Architectural documentation for compact self-state models, CHORD’s character universe, and open institutional records maintained by CHORD AI Lab.',
    trackId: 'research-ecosystem',
    repoNames: ['Rym-Docs', 'CHORD-Character-Universe', '.github'],
    siteHref: '/research',
    siteLabel: 'Research Overview',
  },
] as const;

export const FORTHCOMING_OPEN_SOURCE_TRACKS: readonly ForthcomingTrackSpec[] = [
  {
    id: 'wam-orchestration',
    index: '01',
    title: 'WAM Core Orchestration Runtime',
    trackLabel: 'Agent Frameworks',
    status: 'Forthcoming',
    scope:
      'Observable long-horizon task graphs, feedback-driven plan revision, and multi-agent coordination primitives designed to connect natively with GSC.',
    expectedArtifacts: 'TypeScript / Python runtime · Reference task suites',
  },
  {
    id: 'gsc-evaluation',
    index: '02',
    title: 'Shared Context Evaluation Harness',
    trackLabel: 'Benchmarks & Reliability',
    status: 'Forthcoming',
    scope:
      'Reproducible cross-session memory evaluations measuring context accuracy, provenance fidelity, and recovery in unfamiliar workspaces.',
    expectedArtifacts: 'Open benchmark specs · Verification harness',
  },
  {
    id: 'rym-operators',
    index: '03',
    title: 'Rym Self-State & Compact Model Prototypes',
    trackLabel: 'Foundational Research',
    status: 'Forthcoming',
    scope:
      'Experimental implementations accompanying Rym-Docs on specialized small models, internal state monitoring, and compute-efficient operators.',
    expectedArtifacts: 'Model prototypes · Accompanying technical notes',
  },
] as const;

export const CONTRIBUTION_PATHWAYS: readonly ContributionPathwaySpec[] = [
  {
    index: '01',
    title: 'Inspect Repositories & Open Issues',
    summary:
      'Browse active codebases across Thylas, GSC, and chord-ai-skills. File reproducible issue reports, propose architectural refinements, or discuss edge cases directly on GitHub.',
    actionLabel: 'Browse CHORD-ai-org',
    href: GITHUB_ORG_URL,
    external: true,
  },
  {
    index: '02',
    title: 'Contribute Skills, MCP Bridges & Extensions',
    summary:
      'Co-author reusable agent skills in chord-ai-skills, extend GSC across editors and browsers, or contribute community workflows through KNOCK.',
    actionLabel: 'Open chord-ai-skills',
    href: `${GITHUB_ORG_URL}/chord-ai-skills`,
    external: true,
  },
  {
    index: '03',
    title: 'Collaborate with CHORD AI Lab & Founding Team',
    summary:
      'Working on foundational agent frameworks, internal LLM mechanisms, or human–computer interaction? Explore our open research agenda or reach out to join our founding team.',
    actionLabel: 'Explore Open Roles',
    href: '/company/careers',
    external: false,
  },
] as const;

export interface ConnectedDeveloperCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
}

export const CONNECTED_DEVELOPER_CARDS: readonly ConnectedDeveloperCard[] = [
  {
    id: 'thylas',
    title: 'Thylas Workspace',
    subtitle: 'Independent desktop and web environment for organizing resources and operating agents.',
    href: '/products/thylas',
  },
  {
    id: 'gsc',
    title: 'Global Shared Context',
    subtitle: 'Independent addressable memory layer connecting editors, browsers, and MCP workflows.',
    href: '/products/gsc',
  },
  {
    id: 'wam',
    title: 'WAM Orchestration',
    subtitle: 'Observable long-horizon task graphs and adaptive multi-agent planning runtime.',
    href: '/products/wam',
  },
  {
    id: 'research',
    title: 'CHORD AI Research',
    subtitle: 'Explore our four core research pillars, technical monographs, and safety frameworks.',
    href: '/research',
  },
  {
    id: 'skills-repo',
    title: 'Contribute Agent Skills',
    subtitle: 'Co-author reusable high-leverage skills and submit pull requests in chord-ai-skills.',
    href: `${GITHUB_ORG_URL}/chord-ai-skills`,
    external: true,
  },
  {
    id: 'careers',
    title: 'Build with the Founding Team',
    subtitle: 'Join engineers and researchers working on agent frameworks, shared context, and HCI.',
    href: '/company/careers',
  },
] as const;

export const GITHUB_EDITORIAL_QUOTE = {
  id: 'github-open-source-manifesto',
  leadText: 'Foundational intelligence infrastructure should be inspectable in the open.',
  continuationText:
    'By publishing workspaces, persistent context primitives, and reusable agent skills under CHORD-ai-org, we invite builders and researchers to verify every assumption directly in code.',
  authorName: 'CHORD AI Engineering & Research',
  authorRole: 'Open Source Maintainers · @CHORD-ai-org',
  monogram: 'CA',
} as const;

const SAFE_REPO_SLUG_RE = /^[A-Za-z0-9._-]+$/;

/**
 * Validates an external URL strictly allowing https:// URLs (and optional host allowlist).
 * Blocks javascript:, data:, http:, and malformed inputs.
 */
export function sanitizeExternalUrl(
  rawUrl: string | null | undefined,
  allowedHosts?: readonly string[]
): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (allowedHosts && allowedHosts.length > 0) {
      const host = parsed.hostname.toLowerCase();
      const matched = allowedHosts.some(
        (allowed) => host === allowed.toLowerCase()
      );
      if (!matched) {
        return null;
      }
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Constructs a safe HTTPS git clone command for a repository under CHORD-ai-org.
 */
export function buildGitCloneCommand(repoName: string): string {
  const trimmed = repoName.trim();
  if (!trimmed || !SAFE_REPO_SLUG_RE.test(trimmed)) {
    return `git clone ${GITHUB_ORG_URL}.git`;
  }
  return `git clone ${GITHUB_ORG_URL}/${trimmed}.git`;
}

/**
 * Deterministic classifier assigning any CHORD-ai-org repository to its ecosystem track.
 */
export function classifyRepositoryTrack(repo: {
  name: string;
  description?: string | null;
  topics?: readonly string[];
}): ConcreteOpenSourceTrackId {
  const nameLower = repo.name.toLowerCase();
  const text = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase();

  if (
    nameLower.includes('gsc') ||
    text.includes('global shared context') ||
    text.includes('mcp')
  ) {
    return 'context-infrastructure';
  }

  if (
    nameLower.includes('thylas') ||
    nameLower.includes('huabu') ||
    nameLower.includes('purpose-space') ||
    nameLower.includes('wam')
  ) {
    return 'workspaces-agents';
  }

  if (
    nameLower.includes('skill') ||
    nameLower.includes('knock') ||
    text.includes('forum')
  ) {
    return 'skills-tooling';
  }

  return 'research-ecosystem';
}

function collectPrimaryLanguages(
  repos: readonly OpenSourceRepository[]
): string[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 4)
    .map(([lang]) => lang);
}

export const CURATED_REPOSITORIES: readonly OpenSourceRepository[] = [
  {
    id: 1,
    name: 'Thylas',
    fullName: 'CHORD-ai-org/Thylas',
    description:
      'A unified environment to organize resources, operate agents, and build with CHORD.',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/Thylas`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/Thylas.git`,
    language: 'TypeScript',
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-29T09:46:30Z',
    archived: false,
    track: 'workspaces-agents',
    featured: true,
  },
  {
    id: 2,
    name: 'GSC',
    fullName: 'CHORD-ai-org/GSC',
    description: 'Global Shared Context for Thylas, WAM and more!',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/GSC`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/GSC.git`,
    language: 'TypeScript',
    license: 'GPL-3.0',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-15T10:37:15Z',
    archived: false,
    track: 'context-infrastructure',
    featured: true,
  },
  {
    id: 3,
    name: 'GSC-Browser-Extension',
    fullName: 'CHORD-ai-org/GSC-Browser-Extension',
    description: 'Browser Extension For GSC!!',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/GSC-Browser-Extension`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/GSC-Browser-Extension.git`,
    language: 'TypeScript',
    license: 'MIT',
    stars: 0,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-13T08:37:59Z',
    archived: false,
    track: 'context-infrastructure',
    featured: true,
  },
  {
    id: 4,
    name: 'Purpose-Space',
    fullName: 'CHORD-ai-org/Purpose-Space',
    description: CURATED_DESCRIPTION_BY_REPO['Purpose-Space'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/Purpose-Space`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/Purpose-Space.git`,
    language: null,
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-12T23:48:16Z',
    archived: false,
    track: 'workspaces-agents',
    featured: false,
  },
  {
    id: 5,
    name: 'gsc-site',
    fullName: 'CHORD-ai-org/gsc-site',
    description: CURATED_DESCRIPTION_BY_REPO['gsc-site'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/gsc-site`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/gsc-site.git`,
    language: 'CSS',
    license: null,
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-12T10:55:20Z',
    archived: false,
    track: 'context-infrastructure',
    featured: false,
  },
  {
    id: 6,
    name: 'chord-ai-org.github.io',
    fullName: 'CHORD-ai-org/chord-ai-org.github.io',
    description: CURATED_DESCRIPTION_BY_REPO['chord-ai-org.github.io'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/chord-ai-org.github.io`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/chord-ai-org.github.io.git`,
    language: 'Astro',
    license: 'GPL-3.0',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-12-09T13:51:52Z',
    archived: false,
    track: 'research-ecosystem',
    featured: false,
  },
  {
    id: 7,
    name: 'GSC-MCP-for-Codex',
    fullName: 'CHORD-ai-org/GSC-MCP-for-Codex',
    description: 'GSC MCP for Codex',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/GSC-MCP-for-Codex`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/GSC-MCP-for-Codex.git`,
    language: 'TypeScript',
    license: null,
    stars: 0,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-28T11:25:40Z',
    archived: false,
    track: 'context-infrastructure',
    featured: true,
  },
  {
    id: 8,
    name: '.github',
    fullName: 'CHORD-ai-org/.github',
    description: CURATED_DESCRIPTION_BY_REPO['.github'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/.github`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/.github.git`,
    language: null,
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-25T08:26:40Z',
    archived: false,
    track: 'research-ecosystem',
    featured: false,
  },
  {
    id: 9,
    name: 'CHORD-Character-Universe',
    fullName: 'CHORD-ai-org/CHORD-Character-Universe',
    description: 'An Alphabet of Living Forms.',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/CHORD-Character-Universe`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/CHORD-Character-Universe.git`,
    language: null,
    license: 'MIT',
    stars: 0,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-25T08:20:06Z',
    archived: false,
    track: 'research-ecosystem',
    featured: false,
  },
  {
    id: 10,
    name: 'chord-ai-skills',
    fullName: 'CHORD-ai-org/chord-ai-skills',
    description:
      'The skills best suited for handling complex tasks in the world',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/chord-ai-skills`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/chord-ai-skills.git`,
    language: 'Python',
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-25T08:13:50Z',
    archived: false,
    track: 'skills-tooling',
    featured: true,
  },
  {
    id: 11,
    name: 'KNOCK',
    fullName: 'CHORD-ai-org/KNOCK',
    description: 'our developer forum',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/KNOCK`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/KNOCK.git`,
    language: null,
    license: 'MIT',
    stars: 2,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-24T12:48:39Z',
    archived: false,
    track: 'skills-tooling',
    featured: true,
  },
  {
    id: 12,
    name: 'Huabu',
    fullName: 'CHORD-ai-org/Huabu',
    description: 'Huabu, where you and your agents think together.',
    isCuratedDescription: false,
    htmlUrl: `${GITHUB_ORG_URL}/Huabu`,
    homepage: 'https://microsoft.github.io/Huabu/',
    cloneUrl: `${GITHUB_ORG_URL}/Huabu.git`,
    language: null,
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-21T09:43:38Z',
    archived: false,
    track: 'workspaces-agents',
    featured: true,
  },
  {
    id: 13,
    name: 'Rym-Docs',
    fullName: 'CHORD-ai-org/Rym-Docs',
    description: CURATED_DESCRIPTION_BY_REPO['Rym-Docs'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/Rym-Docs`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/Rym-Docs.git`,
    language: null,
    license: 'MIT',
    stars: 1,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-05T11:37:06Z',
    archived: false,
    track: 'research-ecosystem',
    featured: true,
  },
  {
    id: 14,
    name: 'CHORD-info',
    fullName: 'CHORD-ai-org/CHORD-info',
    description: CURATED_DESCRIPTION_BY_REPO['CHORD-info'],
    isCuratedDescription: true,
    htmlUrl: `${GITHUB_ORG_URL}/CHORD-info`,
    homepage: null,
    cloneUrl: `${GITHUB_ORG_URL}/CHORD-info.git`,
    language: null,
    license: null,
    stars: 0,
    forks: 0,
    openIssues: 0,
    topics: [],
    defaultBranch: 'main',
    pushedAt: '2026-11-05T11:27:24Z',
    archived: false,
    track: 'research-ecosystem',
    featured: false,
  },
] as const;

export function getCuratedFallbackPayload(
  syncedAtIso = '2026-12-29T00:00:00Z',
  fallbackNote = 'Showing verified CHORD-ai-org snapshot while live GitHub sync is unavailable.'
): GitHubHubPayload {
  const totalStars = CURATED_REPOSITORIES.reduce(
    (sum, repo) => sum + repo.stars,
    0
  );

  return {
    source: 'curated-fallback',
    syncedAt: syncedAtIso,
    fallbackNote,
    organization: {
      login: GITHUB_ORG_LOGIN,
      name: GITHUB_ORG_NAME,
      tagline: 'Foundations of intelligent systems, shared context, and human–agent collaboration.',
      description:
        'Independent research and engineering organization building Thylas, Global Shared Context (GSC), WAM, Rym, and reusable agent skills in the open.',
      htmlUrl: GITHUB_ORG_URL,
      publicRepos: CURATED_REPOSITORIES.length,
      followers: 1,
      createdAt: '2026-11-05T11:23:37Z',
      totalStars,
      primaryLanguages: collectPrimaryLanguages(CURATED_REPOSITORIES),
    },
    repositories: [...CURATED_REPOSITORIES],
  };
}

interface RawGitHubOrg {
  login?: unknown;
  name?: unknown;
  description?: unknown;
  html_url?: unknown;
  public_repos?: unknown;
  followers?: unknown;
  created_at?: unknown;
}

interface RawGitHubRepo {
  id?: unknown;
  name?: unknown;
  full_name?: unknown;
  private?: unknown;
  disabled?: unknown;
  archived?: unknown;
  description?: unknown;
  html_url?: unknown;
  homepage?: unknown;
  clone_url?: unknown;
  language?: unknown;
  license?: { spdx_id?: unknown; name?: unknown } | null;
  stargazers_count?: unknown;
  forks_count?: unknown;
  open_issues_count?: unknown;
  topics?: unknown;
  default_branch?: unknown;
  pushed_at?: unknown;
  updated_at?: unknown;
}

/**
 * Normalizes and sanitizes raw GitHub REST API org + repos payloads.
 * Returns null if the upstream payload is invalid so callers can fall back safely.
 */
export function normalizeGitHubPayload(
  rawOrg: unknown,
  rawRepos: unknown,
  syncedAtIso: string
): GitHubHubPayload | null {
  if (
    !rawOrg ||
    typeof rawOrg !== 'object' ||
    !Array.isArray(rawRepos)
  ) {
    return null;
  }

  const orgObj = rawOrg as RawGitHubOrg;
  if (
    typeof orgObj.login !== 'string' ||
    orgObj.login.toLowerCase() !== GITHUB_ORG_LOGIN.toLowerCase()
  ) {
    return null;
  }

  const repositories: OpenSourceRepository[] = [];

  for (const item of rawRepos) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as RawGitHubRepo;

    if (raw.private === true || raw.disabled === true) continue;
    if (typeof raw.name !== 'string' || !SAFE_REPO_SLUG_RE.test(raw.name)) {
      continue;
    }

    const safeHtmlUrl =
      sanitizeExternalUrl(
        typeof raw.html_url === 'string' ? raw.html_url : null,
        ['github.com']
      ) ?? `${GITHUB_ORG_URL}/${raw.name}`;

    const safeCloneUrl =
      sanitizeExternalUrl(
        typeof raw.clone_url === 'string' ? raw.clone_url : null,
        ['github.com']
      ) ?? `${GITHUB_ORG_URL}/${raw.name}.git`;

    const safeHomepage = sanitizeExternalUrl(
      typeof raw.homepage === 'string' ? raw.homepage : null
    );

    const rawDesc =
      typeof raw.description === 'string' ? raw.description.trim() : '';
    const curatedDesc = CURATED_DESCRIPTION_BY_REPO[raw.name] ?? '';
    const useCuratedDesc =
      !rawDesc || rawDesc.toLowerCase() === raw.name.toLowerCase();
    const description =
      useCuratedDesc && curatedDesc
        ? curatedDesc
        : rawDesc || `Public repository maintained under ${GITHUB_ORG_LOGIN}.`;

    const topics = Array.isArray(raw.topics)
      ? raw.topics
          .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          .slice(0, 8)
      : [];

    const licenseSpdx =
      raw.license &&
      typeof raw.license === 'object' &&
      typeof raw.license.spdx_id === 'string' &&
      raw.license.spdx_id !== 'NOASSERTION'
        ? raw.license.spdx_id
        : null;

    const pushedAt =
      typeof raw.pushed_at === 'string' && raw.pushed_at.length > 0
        ? raw.pushed_at
        : typeof raw.updated_at === 'string'
          ? raw.updated_at
          : syncedAtIso;

    const repo: OpenSourceRepository = {
      id: typeof raw.id === 'number' ? raw.id : repositories.length + 1,
      name: raw.name,
      fullName:
        typeof raw.full_name === 'string' && raw.full_name.includes('/')
          ? raw.full_name
          : `${GITHUB_ORG_LOGIN}/${raw.name}`,
      description,
      isCuratedDescription: useCuratedDesc && Boolean(curatedDesc),
      htmlUrl: safeHtmlUrl,
      homepage: safeHomepage,
      cloneUrl: safeCloneUrl,
      language:
        typeof raw.language === 'string' && raw.language.trim().length > 0
          ? raw.language.trim()
          : null,
      license: licenseSpdx,
      stars:
        typeof raw.stargazers_count === 'number' && raw.stargazers_count >= 0
          ? raw.stargazers_count
          : 0,
      forks:
        typeof raw.forks_count === 'number' && raw.forks_count >= 0
          ? raw.forks_count
          : 0,
      openIssues:
        typeof raw.open_issues_count === 'number' && raw.open_issues_count >= 0
          ? raw.open_issues_count
          : 0,
      topics,
      defaultBranch:
        typeof raw.default_branch === 'string' && raw.default_branch.trim()
          ? raw.default_branch.trim()
          : 'main',
      pushedAt,
      archived: raw.archived === true,
      track: classifyRepositoryTrack({
        name: raw.name,
        description,
        topics,
      }),
      featured: FEATURED_REPO_NAMES.has(raw.name),
    };

    repositories.push(repo);
  }

  repositories.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

  const totalStars = repositories.reduce((sum, repo) => sum + repo.stars, 0);
  const orgDescription =
    typeof orgObj.description === 'string' && orgObj.description.trim().length > 0
      ? orgObj.description.trim()
      : 'Independent research and engineering organization building Thylas, Global Shared Context (GSC), WAM, Rym, and reusable agent skills in the open.';

  return {
    source: 'live',
    syncedAt: syncedAtIso,
    organization: {
      login: orgObj.login,
      name:
        typeof orgObj.name === 'string' && orgObj.name.trim().length > 0
          ? orgObj.name.trim()
          : GITHUB_ORG_NAME,
      tagline:
        'Foundations of intelligent systems, shared context, and human–agent collaboration.',
      description: orgDescription,
      htmlUrl:
        sanitizeExternalUrl(
          typeof orgObj.html_url === 'string' ? orgObj.html_url : null,
          ['github.com']
        ) ?? GITHUB_ORG_URL,
      publicRepos:
        typeof orgObj.public_repos === 'number' && orgObj.public_repos >= 0
          ? orgObj.public_repos
          : repositories.length,
      followers:
        typeof orgObj.followers === 'number' && orgObj.followers >= 0
          ? orgObj.followers
          : 0,
      createdAt:
        typeof orgObj.created_at === 'string' && orgObj.created_at.length > 0
          ? orgObj.created_at
          : '2026-11-05T11:23:37Z',
      totalStars,
      primaryLanguages: collectPrimaryLanguages(repositories),
    },
    repositories,
  };
}

export function filterAndSortRepositories(
  repos: readonly OpenSourceRepository[],
  options: {
    track: OpenSourceTrackId;
    query: string;
    sortBy: RepositorySortKey;
  }
): OpenSourceRepository[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  const tokens = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

  const filtered = repos.filter((repo) => {
    if (options.track !== 'all' && repo.track !== options.track) {
      return false;
    }

    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      repo.name,
      repo.fullName,
      repo.description,
      repo.language ?? '',
      repo.license ?? '',
      TRACK_LABEL_BY_ID[repo.track],
      ...repo.topics,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'stars') {
      if (b.stars !== a.stars) return b.stars - a.stars;
      return b.pushedAt.localeCompare(a.pushedAt);
    }
    if (options.sortBy === 'name') {
      return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
    }
    return b.pushedAt.localeCompare(a.pushedAt);
  });
}

export function computeTrackCounts(
  repos: readonly OpenSourceRepository[]
): Record<OpenSourceTrackId, number> {
  const counts: Record<OpenSourceTrackId, number> = {
    all: repos.length,
    'workspaces-agents': 0,
    'context-infrastructure': 0,
    'skills-tooling': 0,
    'research-ecosystem': 0,
  };

  for (const repo of repos) {
    counts[repo.track] += 1;
  }

  return counts;
}

const UTC_MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/**
 * Deterministic UTC archival date formatter (e.g. "Dec 29, 2026") to keep SSR and client hydration identical.
 */
export function formatArchivalDate(isoString: string | null | undefined): string {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  const month = UTC_MONTH_SHORT[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}
