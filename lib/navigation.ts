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
