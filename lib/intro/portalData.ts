import { isRouteInPlanning } from '@/lib/navigation';

export interface PortalLiveDestination {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  href: string;
}

export interface PortalUpcomingSurface {
  id: string;
  label: string;
  href: string;
}

export const PORTAL_COPY = {
  eyebrow: '12 · CHORD AI · Editorial Portal',
  lead: 'CHORD AI Lab and CHORD AI Group — expanding the boundaries of AI applications and innovating human–computer interaction.',
  primaryCtaLabel: 'Enter CHORD AI Home',
  replayCtaLabel: 'Replay from Act 01',
  coda: 'Just dive into Patterns, and let it Happen.',
  signatureAuthor: 'ceaserzhao',
  signatureDate: '02026.12.28',
} as const;

export const PORTAL_LIVE_DESTINATIONS: readonly PortalLiveDestination[] = [
  {
    id: 'research',
    index: '01',
    category: 'CHORD AI Lab',
    title: 'Research Overview',
    description:
      'Foundational inquiry across agent frameworks, internal LLM & world-model mechanisms, HCI, and meta-cognition.',
    href: '/research',
  },
  {
    id: 'thylas',
    index: '02',
    category: 'Product',
    title: 'Thylas',
    description:
      'Structured AI dialogue workspace where humans and agents reason across verifiable artifacts.',
    href: '/products/thylas',
  },
  {
    id: 'gsc',
    index: '03',
    category: 'Infrastructure',
    title: 'GSC',
    description:
      'Global Shared Context — persistent, addressable memory veins shared across agents and sessions.',
    href: '/products/gsc',
  },
  {
    id: 'business',
    index: '04',
    category: 'Commercial',
    title: 'CHORD for Business',
    description:
      'Frontier intelligence built for every workflow across enterprise teams and private deployments.',
    href: '/enterprise',
  },
  {
    id: 'careers',
    index: '05',
    category: 'Founder Team',
    title: 'Careers',
    description:
      'Five founding roles across Remote and Chengdu under our founding equity-pool stage.',
    href: '/company/careers',
  },
  {
    id: 'github',
    index: '06',
    category: 'Open Source',
    title: 'GitHub',
    description:
      'Live public index of CHORD-ai-org repositories across Thylas, GSC, reusable agent skills, and Rym.',
    href: '/developers/open-source',
  },
] as const;

export const PORTAL_UPCOMING_SURFACES: readonly PortalUpcomingSurface[] = [
  { id: 'rym', label: 'Rym', href: '/products/rym' },
  { id: 'wam', label: 'WAM', href: '/products/wam' },
  { id: 'reports', label: 'Technical Reports', href: '/research/reports' },
  { id: 'developers', label: 'Developers', href: '/developers' },
  { id: 'company', label: 'Company', href: '/company' },
] as const;

/**
 * Pure helper verifying portal destination route classification against the
 * canonical In Planning route registry so live links never point to stub pages.
 */
export function getVerifiedPortalRoutes(): {
  live: PortalLiveDestination[];
  upcoming: PortalUpcomingSurface[];
} {
  return {
    live: PORTAL_LIVE_DESTINATIONS.filter(
      (item) => !isRouteInPlanning(item.href)
    ),
    upcoming: PORTAL_UPCOMING_SURFACES.filter((item) =>
      isRouteInPlanning(item.href)
    ),
  };
}
