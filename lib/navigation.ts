export type VisualIntensity = 'very-high' | 'moderate' | 'low-to-moderate' | 'low';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description: string;
  intensity: VisualIntensity;
  zone: 'middle' | 'right';
}

export interface IntroActSpec {
  index: number;
  code: string;
  title: string;
  world: string;
  referenceSlogan: string;
  tone: 'light' | 'dark';
}

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'research',
    label: 'Research',
    href: '/research',
    description: 'Research directions, foundational questions, projects, and explorations.',
    intensity: 'moderate',
    zone: 'middle',
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    description: 'Systems, capabilities, design principles, and product experiences.',
    intensity: 'low-to-moderate',
    zone: 'middle',
  },
  {
    id: 'organization',
    label: 'Organization',
    href: '/organization',
    description: 'Multi-threaded, interconnected organizational philosophy and structure.',
    intensity: 'moderate',
    zone: 'middle',
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
    description: 'Vision, foundational principles, long-term ambitions, and story.',
    intensity: 'low-to-moderate',
    zone: 'middle',
  },
  {
    id: 'collaborate',
    label: 'Collaborate',
    href: '/collaborate',
    description: 'Entry point for researchers, engineers, independent groups, and institutions.',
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
    title: 'Ceramic Tessellation',
    world: 'Glazed ceramic floor tiles',
    referenceSlogan: 'Discover the Patterns.',
    tone: 'light',
  },
  {
    index: 1,
    code: '02',
    title: 'Acoustic Cymatics',
    world: 'Harmonic standing-wave nodal patterns',
    referenceSlogan: 'Listen to the Hidden Order.',
    tone: 'light',
  },
  {
    index: 2,
    code: '03',
    title: 'Botanical Morphogenesis',
    world: 'Dense botanical structures and phyllotaxis',
    referenceSlogan: 'Look Beyond the Surface.',
    tone: 'dark',
  },
  {
    index: 3,
    code: '04',
    title: 'Organic Branching',
    world: 'Three-dimensional vascular and mycelial networks',
    referenceSlogan: 'Every System Begins as a Living Branch.',
    tone: 'dark',
  },
  {
    index: 4,
    code: '05',
    title: 'Geometric Tessellations',
    world: 'Aperiodic Girih and Penrose tilings',
    referenceSlogan: 'Beyond Interfaces. Into Interactions.',
    tone: 'dark',
  },
  {
    index: 5,
    code: '06',
    title: 'Architectural Vaults',
    world: 'Folded manifold spaces and acoustic halls',
    referenceSlogan: 'Structure Shapes Thought.',
    tone: 'dark',
  },
  {
    index: 6,
    code: '07',
    title: 'Knowledge Networks',
    world: 'Scientific cartography and citation lattices',
    referenceSlogan: 'Connect What Has Never Been Connected.',
    tone: 'dark',
  },
  {
    index: 7,
    code: '08',
    title: 'Interconnected Agents',
    world: 'Autonomous clusters linked by resonant chords',
    referenceSlogan: 'Independent Minds. Interconnected Missions.',
    tone: 'dark',
  },
  {
    index: 8,
    code: '09',
    title: 'Organizational Emergence',
    world: 'Phase-locked harmonic torus of collaborating minds',
    referenceSlogan: 'Intelligence Is Becoming Organizational.',
    tone: 'dark',
  },
  {
    index: 9,
    code: '10',
    title: 'Organic Silicon',
    world: 'Photolithographic wafers with branching bus traces',
    referenceSlogan: "Don't Just Use the Machine. Redesign It.",
    tone: 'dark',
  },
  {
    index: 10,
    code: '11',
    title: 'Prism Convergence',
    world: 'Optical refraction reducing complexity to pure arcs',
    referenceSlogan: 'Ideas Deserve to Become Reality.',
    tone: 'dark',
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

export function isRouteActive(currentPathname: string, targetHref: string): boolean {
  const current = normalizePathname(currentPathname);
  const target = normalizePathname(targetHref);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(`${target}/`);
}

export function getNavItemByPathname(pathname: string): NavItem | undefined {
  return MAIN_NAV_ITEMS.find((item) => isRouteActive(pathname, item.href));
}
