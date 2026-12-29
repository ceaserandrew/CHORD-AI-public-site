import { TOPBAR_SECTIONS, normalizePathname } from './navigation';

export type ShowcaseImageKey =
  | 'horizon-grid'
  | 'desk-hands'
  | 'story-field-sensor'
  | 'story-lab-scientist'
  | 'story-park-duo'
  | 'research-split-world';

export type ShowcaseSvgPreset =
  | 'azure-listening'
  | 'scientific-mesh'
  | 'solar-horizon'
  | 'graphite-lattice';

export type ShowcaseGradientPreset =
  | 'violet-apricot'
  | 'deep-teal'
  | 'turquoise-silk'
  | 'periwinkle-mist'
  | 'lavender-cobalt'
  | 'coral-orchid';

export interface ShowcaseImageOverlay {
  variant: 'top-left-brand' | 'top-bottom-editorial' | 'center-caption';
  topText?: string;
  bottomText?: string;
  centerText?: string;
}

export type ShowcaseVisual =
  | {
      kind: 'image';
      imageKey: ShowcaseImageKey;
      alt: string;
      objectPosition?: string;
      overlay?: ShowcaseImageOverlay;
    }
  | {
      kind: 'svg';
      preset: ShowcaseSvgPreset;
      ariaLabel: string;
    }
  | {
      kind: 'gradient';
      preset: ShowcaseGradientPreset;
      ariaLabel: string;
    };

export interface HomeShowcaseEntry {
  id: string;
  title: string;
  category: string;
  date: string;
  href: string;
  visual: ShowcaseVisual;
}

export interface HomeShowcaseSectionHeader {
  title: string;
  actionLabel: string;
  actionHref: string;
}

export interface FounderManifestoData {
  author: string;
  date: string;
  paragraphs: readonly string[];
  closing: string;
}

export interface RelatedProductItem {
  id: string;
  name: string;
  href: string | null;
  status: 'live' | 'in-planning';
  subtitle: string;
}

export interface HomeShowcaseCatalog {
  featuredLead: HomeShowcaseEntry;
  featuredSecondary: readonly [HomeShowcaseEntry, HomeShowcaseEntry];
  latestNewsHeader: HomeShowcaseSectionHeader;
  latestNews: readonly HomeShowcaseEntry[];
  storiesHeader: HomeShowcaseSectionHeader;
  stories: readonly HomeShowcaseEntry[];
  latestResearchHeader: HomeShowcaseSectionHeader;
  latestResearch: readonly HomeShowcaseEntry[];
}

export const FOUNDER_MANIFESTO: FounderManifestoData = {
  author: 'ceaserzhao',
  date: '02026.12.28',
  paragraphs: [
    'CHORD AI is an organization dedicated to expanding the boundaries of AI applications and innovating human–computer interaction, composed of the non-profit CHORD AI Lab and the commercial CHORD AI Group.',
    'Our current research focuses on agent frameworks, the internal mechanisms of LLMs and world models, human–computer interaction innovation, and meta-cognition frameworks.',
    'We operate with a distinctive organizational architecture, culture, and methodology.',
  ],
  closing: 'Just dive into Patterns, and let it Happen.',
};

export const HOMEPAGE_RELATED_PRODUCTS: readonly RelatedProductItem[] = [
  {
    id: 'thylas',
    name: 'Thylas',
    href: '/products/thylas',
    status: 'live',
    subtitle: 'AI Dialogue System',
  },
  {
    id: 'gsc',
    name: 'GSC',
    href: '/products/gsc',
    status: 'live',
    subtitle: 'Persistent Context Infrastructure',
  },
  {
    id: 'rym',
    name: 'Rym',
    href: null,
    status: 'in-planning',
    subtitle: 'In Planning',
  },
  {
    id: 'wam',
    name: 'WAM',
    href: '/products/wam',
    status: 'in-planning',
    subtitle: 'In Planning',
  },
] as const;

/**
 * Pure-English placeholder editorial catalog powering the four-band homepage gallery
 * beneath the Act 01 3D Mosaic Hero. Every entry links to an existing canonical route.
 */
export const HOME_SHOWCASE_DATA: HomeShowcaseCatalog = {
  featuredLead: {
    id: 'featured-chord-horizon',
    title: 'Introducing CHORD Horizon',
    category: 'Release',
    date: 'Dec 21, 2026',
    href: '/products/ecosystem',
    visual: {
      kind: 'image',
      imageKey: 'horizon-grid',
      alt: 'Scientific coordinate lattice with concentric emerald interference geometry and fluid wave sculpture on crisp white',
      overlay: {
        variant: 'top-left-brand',
        topText: 'CHORD Horizon',
      },
    },
  },
  featuredSecondary: [
    {
      id: 'featured-thylas-live',
      title: 'Meet Thylas Live',
      category: 'Product',
      date: 'Dec 14, 2026',
      href: '/products/thylas',
      visual: {
        kind: 'svg',
        preset: 'azure-listening',
        ariaLabel: 'Frosted acoustic waveform emblem floating on a luminous sky-blue surface',
      },
    },
    {
      id: 'featured-live-context',
      title: 'Introducing full-duplex visual context in Thylas Voice',
      category: 'Product',
      date: 'Dec 10, 2026',
      href: '/products/gsc',
      visual: {
        kind: 'image',
        imageKey: 'desk-hands',
        alt: 'Overhead documentary view of hands holding a handheld device displaying live ambient context on a walnut table',
        overlay: {
          variant: 'top-bottom-editorial',
          topText: 'Live context in',
          bottomText: 'Thylas Voice',
        },
      },
    },
  ],
  latestNewsHeader: {
    title: 'Latest news',
    actionLabel: 'View more',
    actionHref: '/company/news',
  },
  latestNews: [
    {
      id: 'news-sonnet-machine',
      title: 'A sonnet written for another reasoning system',
      category: 'Safety',
      date: 'Dec 23, 2026',
      href: '/research/safety',
      visual: {
        kind: 'gradient',
        preset: 'violet-apricot',
        ariaLabel: 'Soft luminous violet and warm apricot atmospheric gradient plate',
      },
    },
    {
      id: 'news-enterprise-finance',
      title: 'CHORD Enterprise for Financial Services',
      category: 'Product',
      date: 'Dec 22, 2026',
      href: '/enterprise/solutions',
      visual: {
        kind: 'gradient',
        preset: 'deep-teal',
        ariaLabel: 'Deep ocean teal and cerulean atmospheric gradient plate',
      },
    },
    {
      id: 'news-safety-proofs',
      title: 'Recent advances in verifiable safety case methodology',
      category: 'Safety',
      date: 'Dec 22, 2026',
      href: '/research/safety',
      visual: {
        kind: 'gradient',
        preset: 'turquoise-silk',
        ariaLabel: 'Luminous turquoise folded light atmospheric gradient plate',
      },
    },
    {
      id: 'news-rym-physics',
      title: 'Rym helps physicists make progress on decades-old operator problems',
      category: 'Science',
      date: 'Dec 21, 2026',
      href: '/research/areas',
      visual: {
        kind: 'svg',
        preset: 'scientific-mesh',
        ariaLabel: 'Multi-quadrant emerald scientific coordinate grid with harmonic waveforms and parametric surface mesh',
      },
    },
    {
      id: 'news-wam-cyber',
      title: 'Introducing WAM 2.0 Autonomous Orchestration',
      category: 'Product',
      date: 'Dec 21, 2026',
      href: '/products/wam',
      visual: {
        kind: 'svg',
        preset: 'solar-horizon',
        ariaLabel: 'Luminous golden solar flare rising over a dark obsidian horizon arc',
      },
    },
    {
      id: 'news-adoption-gap',
      title: 'As agent adoption accelerates, the architecture gap widens across enterprises',
      category: 'Company',
      date: 'Dec 15, 2026',
      href: '/company/news',
      visual: {
        kind: 'gradient',
        preset: 'periwinkle-mist',
        ariaLabel: 'Soft periwinkle and cobalt atmospheric gradient plate',
      },
    },
  ],
  storiesHeader: {
    title: 'Stories',
    actionLabel: 'View all',
    actionHref: '/enterprise/solutions',
  },
  stories: [
    {
      id: 'story-wildfire-detection',
      title: 'Using WAM for early wildfire detection in remote watersheds',
      category: 'WAM',
      date: 'Sep 14, 2026',
      href: '/enterprise/solutions',
      visual: {
        kind: 'image',
        imageKey: 'story-field-sensor',
        alt: 'Field engineer carrying a solar-powered environmental optical sensor along sunlit mountain ridges',
        objectPosition: 'center 22%',
      },
    },
    {
      id: 'story-antibiotic-discovery',
      title: 'Accelerating novel antibiotic discovery with persistent context',
      category: 'GSC',
      date: 'Sep 9, 2026',
      href: '/research/areas',
      visual: {
        kind: 'image',
        imageKey: 'story-lab-scientist',
        alt: 'Close-up editorial portrait of a computational biologist thinking inside a sunlit research laboratory',
        objectPosition: 'center 20%',
      },
    },
    {
      id: 'story-accessibility-navigation',
      title: 'Supporting independent spatial navigation for blind communities',
      category: 'Thylas',
      date: 'Sep 9, 2026',
      href: '/products/thylas',
      visual: {
        kind: 'image',
        imageKey: 'story-park-duo',
        alt: 'Two people walking together beneath sunlit urban park trees reviewing handheld spatial guidance',
        objectPosition: 'center 25%',
      },
    },
  ],
  latestResearchHeader: {
    title: 'Latest research',
    actionLabel: 'View all',
    actionHref: '/research/reports',
  },
  latestResearch: [
    {
      id: 'research-animating-worlds',
      title: 'Bringing structured worlds into motion',
      category: 'Research',
      date: 'Dec 23, 2026',
      href: '/research/reports',
      visual: {
        kind: 'image',
        imageKey: 'research-split-world',
        alt: 'Split-frame visual study contrasting a monochrome wireframe structure on black sand with sunlit turquoise ocean waves',
        overlay: {
          variant: 'center-caption',
          centerText: 'Animating worlds in Horizon',
        },
      },
    },
    {
      id: 'research-spatial-simulation',
      title: 'A new foundation for interactive spatial simulation',
      category: 'Publication',
      date: 'Dec 21, 2026',
      href: '/research/areas',
      visual: {
        kind: 'svg',
        preset: 'graphite-lattice',
        ariaLabel: 'Matte graphite scientific plate with a floating wireframe geometric lattice',
      },
    },
    {
      id: 'research-molecular-scaffolds',
      title: 'Reconstructing molecular architectures with reusable operators',
      category: 'Research',
      date: 'Dec 10, 2026',
      href: '/research/reports',
      visual: {
        kind: 'gradient',
        preset: 'lavender-cobalt',
        ariaLabel: 'Soft luminous lavender and cobalt atmospheric gradient plate',
      },
    },
    {
      id: 'research-operator-bench',
      title: 'OperatorBench: Evaluating AI across long-horizon medicinal chemistry',
      category: 'Research',
      date: 'Nov 20, 2026',
      href: '/research/reports',
      visual: {
        kind: 'gradient',
        preset: 'coral-orchid',
        ariaLabel: 'Soft luminous warm coral and violet orchid atmospheric gradient plate',
      },
    },
  ],
};

export function getAllHomeShowcaseItems(): readonly HomeShowcaseEntry[] {
  return [
    HOME_SHOWCASE_DATA.featuredLead,
    ...HOME_SHOWCASE_DATA.featuredSecondary,
    ...HOME_SHOWCASE_DATA.latestNews,
    ...HOME_SHOWCASE_DATA.stories,
    ...HOME_SHOWCASE_DATA.latestResearch,
  ];
}

export function getAllHomeShowcaseHrefs(): readonly string[] {
  return [
    ...getAllHomeShowcaseItems().map((item) => item.href),
    HOME_SHOWCASE_DATA.latestNewsHeader.actionHref,
    HOME_SHOWCASE_DATA.storiesHeader.actionHref,
    HOME_SHOWCASE_DATA.latestResearchHeader.actionHref,
  ];
}

const VALID_CANONICAL_ROUTES = new Set<string>([
  ...TOPBAR_SECTIONS.map((section) => normalizePathname(section.href)),
  ...TOPBAR_SECTIONS.flatMap((section) =>
    section.items.map((item) => normalizePathname(item.href))
  ),
]);

export function isValidCanonicalHomeHref(href: string): boolean {
  if (!href.startsWith('/') || href.includes('#')) {
    return false;
  }
  return VALID_CANONICAL_ROUTES.has(normalizePathname(href));
}
