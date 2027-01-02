export type VisualIntensity = 'very-high' | 'moderate' | 'low-to-moderate' | 'low';

export type TopbarSectionId =
  | 'research'
  | 'products'
  | 'developers'
  | 'enterprise'
  | 'company';

export interface NavItem {
  id: TopbarSectionId;
  label: string;
  href: string;
  description: string;
  intensity: VisualIntensity;
  zone: 'middle' | 'right';
}

export interface TopbarSubItem {
  id: string;
  label: string;
  href: string;
  positioning: string;
  external?: boolean;
}

export interface TopbarSection {
  id: TopbarSectionId;
  label: string;
  href: string;
  exploreHeading: string;
  contextHeading: string;
  matchPaths: readonly string[];
  items: readonly TopbarSubItem[];
}

export interface DirectorySearchResult {
  id: string;
  sectionLabel: string;
  label: string;
  href: string;
  positioning: string;
  external?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent: boolean;
}

export interface SectionSubNavItem {
  id: string;
  label: string;
  href: string;
  isActive: boolean;
}

export interface LegacyRedirectSpec {
  source: string;
  destination: string;
  permanent: true;
}

export interface IntroActSpec {
  index: number;
  code: string;
  title: string;
  world: string;
  referenceSlogan: string;
  tone: 'light' | 'dark';
}

export const NARRATIVE_ROUTE = '/narrative';

/**
 * Canonical set of live, fully built routes across CHORD AI.
 * Every other internal route is automatically gated as "In Planning"
 * in navigation menus, footers, search, showcase cards, and direct URL views.
 */
export const LIVE_ROUTES: readonly string[] = [
  '/',
  '/narrative',
  '/research',
  '/research/areas',
  '/research/areas/agent-frameworks',
  '/research/areas/llms-world-models',
  '/research/areas/hci-innovation',
  '/research/areas/meta-cognition',
  '/research/reports',
  '/research/safety',
  '/products/thylas',
  '/products/thylas/download',
  '/products/gsc',
  '/developers/open-source',
  '/enterprise',
  '/business',
  '/company/careers',
  '/company/careers/apply',
] as const;

/**
 * Permanent HTTP 308 redirects preserving legacy bookmarks and design-doc aliases.
 */
export const LEGACY_ROUTE_REDIRECTS: readonly LegacyRedirectSpec[] = [
  { source: '/about', destination: '/company/about', permanent: true },
  { source: '/organization', destination: '/company/mission', permanent: true },
  { source: '/collaborate', destination: '/company/contact', permanent: true },
  { source: '/intro', destination: '/narrative', permanent: true },
  { source: '/journey', destination: '/narrative', permanent: true },
] as const;

/**
 * Pure-English 5-section Topbar Navigation Structure with 23 canonical nested routes.
 * Single source of truth for Topbar, Mega-Menu, Mobile Drawer, Footer, Search, Breadcrumbs, and Sub-Nav.
 */
export const TOPBAR_SECTIONS: readonly TopbarSection[] = [
  {
    id: 'research',
    label: 'Research',
    href: '/research',
    exploreHeading: 'Explore Research',
    contextHeading: 'Focus Areas',
    matchPaths: ['/research'],
    items: [
      {
        id: 'research-overview',
        label: 'Research Overview',
        href: '/research',
        positioning: 'Overall research philosophy and direction',
      },
      {
        id: 'research-areas',
        label: 'Research Areas',
        href: '/research/areas',
        positioning: 'Core technical research domains',
      },
      {
        id: 'technical-reports',
        label: 'Technical Reports',
        href: '/research/reports',
        positioning: 'Papers, whitepapers, and technical reports',
      },
      {
        id: 'safety-reliability',
        label: 'Safety & Reliability',
        href: '/research/safety',
        positioning: 'AI safety and system reliability',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    exploreHeading: 'Explore Products',
    contextHeading: 'Core Architecture',
    matchPaths: ['/products'],
    items: [
      {
        id: 'thylas',
        label: 'Thylas',
        href: '/products/thylas',
        positioning: 'AI Dialogue System',
      },
      {
        id: 'gsc',
        label: 'GSC',
        href: '/products/gsc',
        positioning: 'Persistent Context Infrastructure',
      },
      {
        id: 'wam',
        label: 'WAM',
        href: '/products/wam',
        positioning: 'Agent Framework & Orchestration',
      },
      {
        id: 'chord-ecosystem',
        label: 'CHORD Ecosystem',
        href: '/products/ecosystem',
        positioning: 'Product ecosystem and technical architecture',
      },
    ],
  },
  {
    id: 'developers',
    label: 'Developers',
    href: '/developers',
    exploreHeading: 'Explore Developers',
    contextHeading: 'Build with CHORD',
    matchPaths: ['/developers'],
    items: [
      {
        id: 'documentation',
        label: 'Documentation',
        href: '/developers/docs',
        positioning: 'Technical documentation',
      },
      {
        id: 'api-reference',
        label: 'API Reference',
        href: '/developers/api',
        positioning: 'API interface specifications',
      },
      {
        id: 'github',
        label: 'GitHub',
        href: '/developers/open-source',
        positioning: 'Open-source projects',
      },
      {
        id: 'quickstart',
        label: 'Quickstart',
        href: '/developers/quickstart',
        positioning: 'Integration and onboarding guides',
      },
      {
        id: 'community',
        label: 'Community',
        href: '/developers/community',
        positioning: 'Developer community',
      },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise',
    href: '/enterprise',
    exploreHeading: 'Explore Enterprise',
    contextHeading: 'Deployment & Partnerships',
    matchPaths: ['/enterprise'],
    items: [
      {
        id: 'solutions',
        label: 'Solutions',
        href: '/enterprise/solutions',
        positioning: 'Enterprise AI solutions',
      },
      {
        id: 'agent-infrastructure',
        label: 'Agent Infrastructure',
        href: '/enterprise/infrastructure',
        positioning: 'Enterprise agent infrastructure',
      },
      {
        id: 'custom-deployment',
        label: 'Custom Deployment',
        href: '/enterprise/deployment',
        positioning: 'Private and custom deployment',
      },
      {
        id: 'partners',
        label: 'Partners',
        href: '/enterprise/partners',
        positioning: 'Strategic and technical partnerships',
      },
      {
        id: 'contact-sales',
        label: 'Contact Sales',
        href: '/enterprise/contact',
        positioning: 'Commercial inquiries',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company',
    exploreHeading: 'Explore Company',
    contextHeading: 'Organization',
    matchPaths: ['/company'],
    items: [
      {
        id: 'about',
        label: 'About',
        href: '/company/about',
        positioning: 'Company overview',
      },
      {
        id: 'mission-vision',
        label: 'Mission & Vision',
        href: '/company/mission',
        positioning: 'Long-term goals and philosophy',
      },
      {
        id: 'news',
        label: 'News',
        href: '/company/news',
        positioning: 'Company and product updates',
      },
      {
        id: 'careers',
        label: 'Careers',
        href: '/company/careers',
        positioning: 'Join the team',
      },
      {
        id: 'contact',
        label: 'Contact',
        href: '/company/contact',
        positioning: 'Get in touch',
      },
    ],
  },
] as const;

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'research',
    label: 'Research',
    href: '/research',
    description: 'Research overview, core technical areas, technical reports, and safety.',
    intensity: 'moderate',
    zone: 'middle',
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    description: 'Thylas, GSC, WAM, and the broader CHORD Ecosystem.',
    intensity: 'low-to-moderate',
    zone: 'middle',
  },
  {
    id: 'developers',
    label: 'Developers',
    href: '/developers',
    description: 'Documentation, API reference, open-source work, quickstart, and community.',
    intensity: 'low-to-moderate',
    zone: 'middle',
  },
  {
    id: 'enterprise',
    label: 'Enterprise',
    href: '/enterprise',
    description: 'Enterprise AI solutions, agent infrastructure, custom deployment, and partners.',
    intensity: 'low-to-moderate',
    zone: 'middle',
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company',
    description: 'About CHORD AI, mission and vision, news, careers, and contact.',
    intensity: 'low',
    zone: 'right',
  },
] as const;

export const MIDDLE_NAV_ITEMS: readonly NavItem[] = MAIN_NAV_ITEMS.filter(
  (item) => item.zone === 'middle'
);

export const PRIMARY_NAV_ACTION: NavItem = MAIN_NAV_ITEMS.find(
  (item) => item.zone === 'right'
)!;

export const INTRO_ACTS_MANIFEST: readonly IntroActSpec[] = [
  {
    index: 0,
    code: '01',
    title: 'Glazed Mosaic Tiles',
    world: 'Vivid polished 3D diagonal ceramic mosaic tiles',
    referenceSlogan: 'Discover the Patterns.',
    tone: 'light',
  },
  {
    index: 1,
    code: '02',
    title: 'Tiled Passage',
    world: 'Sunlit repeating mosaic geometry and floating tile planes',
    referenceSlogan: 'Listen to the Hidden Order.',
    tone: 'light',
  },
  {
    index: 2,
    code: '03',
    title: 'Flower Garden',
    world: 'Multi-layered hand-drawn wildflowers occluding typography in 3D depth',
    referenceSlogan: 'Look Beyond the Surface.',
    tone: 'light',
  },
  {
    index: 3,
    code: '04',
    title: 'Fern Fractals',
    world: 'Self-similar coiled hand-drawn fern fronds and forest canopy',
    referenceSlogan: 'Patterns Within Patterns.',
    tone: 'light',
  },
  {
    index: 4,
    code: '05',
    title: 'Branching Canopy',
    world: 'Layered sunlit branches and crown-shyness sky channels',
    referenceSlogan: 'Every Branch Finds Its Light.',
    tone: 'light',
  },
  {
    index: 5,
    code: '06',
    title: 'Leaf Venation & Dew',
    world: 'Intricate branching leaf veins accented with glossy 3D dewdrops',
    referenceSlogan: 'Follow the Living Veins.',
    tone: 'light',
  },
  {
    index: 6,
    code: '07',
    title: 'Natural Spirals',
    world: 'Fibonacci sunflower whorls, Romanesco pagodas, and nautilus shells',
    referenceSlogan: 'Spirals of Growth.',
    tone: 'light',
  },
  {
    index: 7,
    code: '08',
    title: 'Hexagonal Columns',
    world: 'Polished 3D hexagonal columns interwoven with hand-drawn honeycombs',
    referenceSlogan: 'Structure Shapes Thought.',
    tone: 'light',
  },
  {
    index: 8,
    code: '09',
    title: 'River Deltas',
    world: 'Aerial hand-drawn branching river deltas and coiled landscape fractals',
    referenceSlogan: 'Waters Carve the Map.',
    tone: 'light',
  },
  {
    index: 9,
    code: '10',
    title: 'Water Ripples',
    world: 'Concentric sunlit water ripples crystallizing back into mosaic tiles',
    referenceSlogan: 'Order in Every Ripple.',
    tone: 'light',
  },
  {
    index: 10,
    code: '11',
    title: 'Clearing Daylight',
    world: 'Layered illustrations parting gently into open archival daylight',
    referenceSlogan: 'Ideas Deserve to Become Reality.',
    tone: 'light',
  },
  {
    index: 11,
    code: '12',
    title: 'Editorial Portal',
    world: 'Minimal archival plane opening into CHORD AI',
    referenceSlogan: 'Just Dive into IT.',
    tone: 'light',
  },
] as const;

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

const LIVE_ROUTE_SET = new Set<string>(
  LIVE_ROUTES.map((route) => normalizePathname(route))
);

/**
 * Returns true if an internal route has not yet been built and should render
 * as disabled muted "In Planning" in chrome or show the InPlanningView directly.
 */
export function isRouteInPlanning(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return true;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) {
    return false;
  }
  return !LIVE_ROUTE_SET.has(normalizePathname(trimmed));
}

export function isRouteActive(currentPathname: string, targetHref: string): boolean {
  const current = normalizePathname(currentPathname);
  const target = normalizePathname(targetHref);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(`${target}/`);
}

export function isExactRouteActive(
  currentPathname: string,
  targetHref: string
): boolean {
  return normalizePathname(currentPathname) === normalizePathname(targetHref);
}

export function isTopbarSectionActive(
  currentPathname: string,
  section: TopbarSection
): boolean {
  return section.matchPaths.some((path) => isRouteActive(currentPathname, path));
}

export function getTopbarSectionById(
  sectionId: TopbarSectionId
): TopbarSection {
  return TOPBAR_SECTIONS.find((section) => section.id === sectionId)!;
}

export function getTopbarSectionByPathname(
  pathname: string
): TopbarSection | undefined {
  return TOPBAR_SECTIONS.find((section) =>
    isTopbarSectionActive(pathname, section)
  );
}

export function getNavItemByPathname(pathname: string): NavItem | undefined {
  const section = getTopbarSectionByPathname(pathname);
  if (!section) return undefined;
  return MAIN_NAV_ITEMS.find((item) => item.id === section.id);
}

/**
 * Resolves the editorial breadcrumb trail for any canonical section or nested sub-route.
 */
export function resolveBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const normalized = normalizePathname(pathname);
  const section = getTopbarSectionByPathname(normalized);
  if (!section) {
    return [{ label: 'Home', href: '/', isCurrent: normalized === '/' }];
  }

  const crumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/', isCurrent: false },
  ];

  const matchedSub = section.items.find(
    (item) => normalizePathname(item.href) === normalized
  );

  if (normalized === normalizePathname(section.href)) {
    crumbs.push({
      label: section.label,
      href: section.href,
      isCurrent: true,
    });
    return crumbs;
  }

  crumbs.push({
    label: section.label,
    href: section.href,
    isCurrent: false,
  });

  if (matchedSub) {
    crumbs.push({
      label: matchedSub.label,
      href: matchedSub.href,
      isCurrent: true,
    });
  }

  return crumbs;
}

/**
 * Generates the horizontal sibling sub-navigation rail for a given top-level section.
 * Uses exact matching so the section root never falsely highlights while viewing a nested slug.
 */
export function resolveSectionSubNav(
  sectionId: TopbarSectionId,
  currentPathname: string
): SectionSubNavItem[] {
  const section = getTopbarSectionById(sectionId);
  const normalized = normalizePathname(currentPathname);
  const hasRootItem = section.items.some(
    (item) => normalizePathname(item.href) === normalizePathname(section.href)
  );

  const items: SectionSubNavItem[] = [];

  if (!hasRootItem) {
    items.push({
      id: `${section.id}-overview`,
      label: 'Overview',
      href: section.href,
      isActive: normalized === normalizePathname(section.href),
    });
  }

  for (const item of section.items) {
    items.push({
      id: item.id,
      label: item.label,
      href: item.href,
      isActive: normalized === normalizePathname(item.href),
    });
  }

  return items;
}

/**
 * Computes previous and next sibling pages within a top-level section for sequential reading.
 */
export function resolveAdjacentPages(
  sectionId: TopbarSectionId,
  currentPathname: string
): { prev: TopbarSubItem | null; next: TopbarSubItem | null } {
  const section = getTopbarSectionById(sectionId);
  const normalized = normalizePathname(currentPathname);
  const idx = section.items.findIndex(
    (item) => normalizePathname(item.href) === normalized
  );

  if (idx === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: idx > 0 ? section.items[idx - 1] : null,
    next: idx < section.items.length - 1 ? section.items[idx + 1] : null,
  };
}

const ALL_DIRECTORY_RESULTS: readonly DirectorySearchResult[] = [
  ...TOPBAR_SECTIONS.flatMap((section) =>
    section.items.map((item) => ({
      id: item.id,
      sectionLabel: section.label,
      label: item.label,
      href: item.href,
      positioning: item.positioning,
      external: item.external,
    }))
  ),
  {
    id: 'enter-narrative',
    sectionLabel: 'Narrative',
    label: 'Enter the Narrative',
    href: NARRATIVE_ROUTE,
    positioning: 'Twelve-scene interactive 3D brand onboarding experience',
  },
];

export function searchSiteDirectory(rawQuery: string): DirectorySearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'research-overview')!,
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'thylas')!,
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'gsc')!,
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'github')!,
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'careers')!,
      ALL_DIRECTORY_RESULTS.find((r) => r.id === 'enter-narrative')!,
    ];
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  return ALL_DIRECTORY_RESULTS.filter((entry) => {
    const haystack =
      `${entry.sectionLabel} ${entry.label} ${entry.positioning} ${entry.href.replace(/[/-]/g, ' ')}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}
