import type { Metadata } from 'next';
import { CAREER_ROLES, CAREERS_RECIPIENT_EMAIL } from './careersData';
import {
  LIVE_ROUTES,
  isRouteInPlanning,
  normalizePathname,
} from './navigation';

export const SITE_NAME = 'CHORD AI' as const;
export const DEFAULT_SITE_URL = 'https://chord.ai' as const;
export const GITHUB_ORG_URL = 'https://github.com/CHORD-ai-org' as const;

export const ROOT_SEO_TITLE =
  'CHORD AI — Frontier AI Research, Thylas & GSC' as const;
export const ROOT_SEO_DESCRIPTION =
  'CHORD AI advances frontier AI research, Thylas structured workspaces, and Global Shared Context (GSC) memory protocols for human–agent collaboration.' as const;

/**
 * Traditional search engines and generative AI retrieval crawlers explicitly
 * welcomed to index live CHORD AI documentation and product pages.
 */
export const AI_CRAWLER_USER_AGENTS: readonly string[] = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-Web',
  'Google-Extended',
  'Applebot-Extended',
  'Anthropic-ai',
] as const;

export interface SitemapEntrySpec {
  path: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

/**
 * Canonical indexable routes included in /sitemap.xml.
 * Redirect aliases (e.g. /business -> /enterprise) and In Planning routes are excluded.
 */
export const SITEMAP_ENTRIES: readonly SitemapEntrySpec[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/products/thylas', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/products/thylas/download', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/products/gsc', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/research', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/research/areas', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/research/areas/agent-frameworks', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/research/areas/llms-world-models', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/research/areas/hci-innovation', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/research/areas/meta-cognition', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/research/reports', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/research/safety', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/developers/open-source', changeFrequency: 'daily', priority: 0.85 },
  { path: '/enterprise', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/company/careers', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/narrative', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/company/careers/apply', changeFrequency: 'monthly', priority: 0.6 },
] as const;

const PLACEHOLDER_URL_VALUES = new Set([
  'my_app_url',
  'your_app_url',
  'changeme',
  'placeholder',
  'undefined',
  'null',
]);

/**
 * Resolves the canonical site origin from APP_URL with a deterministic fallback
 * to https://chord.ai. Safely ignores empty strings, non-HTTP(S) schemes, and
 * template placeholders such as "MY_APP_URL".
 */
export function resolveSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl ?? process.env.APP_URL ?? '').trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }

  if (PLACEHOLDER_URL_VALUES.has(candidate.toLowerCase())) {
    return DEFAULT_SITE_URL;
  }

  if (!/^https?:\/\//i.test(candidate)) {
    return DEFAULT_SITE_URL;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return DEFAULT_SITE_URL;
    }

    const host = parsed.hostname.toLowerCase();
    const isLocalhost = host === 'localhost' || host === '127.0.0.1';
    if (!isLocalhost && !host.includes('.')) {
      return DEFAULT_SITE_URL;
    }

    return parsed.origin.replace(/\/+$/, '');
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getCanonicalUrl(pathname: string, rawBaseUrl?: string): string {
  const origin = resolveSiteUrl(rawBaseUrl);
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? origin : `${origin}${normalized}`;
}

export function getSitemapUrls(
  rawBaseUrl?: string
): Array<{
  url: string;
  changeFrequency: SitemapEntrySpec['changeFrequency'];
  priority: number;
}> {
  const liveSet = new Set(LIVE_ROUTES.map((route) => normalizePathname(route)));

  return SITEMAP_ENTRIES.filter((entry) =>
    liveSet.has(normalizePathname(entry.path))
  ).map((entry) => ({
    url: getCanonicalUrl(entry.path, rawBaseUrl),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}

const ROUTES_WITH_CUSTOM_OG_IMAGE = new Set<string>([
  '/',
  '/products/thylas',
  '/products/gsc',
  '/research',
  '/developers/open-source',
  '/enterprise',
  '/company/careers',
]);

export interface PageMetadataOptions {
  title: string;
  description: string;
  pathname: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  keywords?: string[];
  absoluteTitle?: boolean;
  useDefaultOgImage?: boolean;
}

/**
 * Builds consistent Next.js page Metadata with canonical alternates,
 * OpenGraph/Twitter tags, automatic /opengraph-image fallback, and automatic
 * noindex protection for In Planning routes.
 */
export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const normalizedPath = normalizePathname(options.pathname);
  const shouldNoIndex = Boolean(options.noIndex) || isRouteInPlanning(normalizedPath);
  const socialTitle =
    options.ogTitle ??
    (options.title.includes(SITE_NAME)
      ? options.title
      : `${options.title} — ${SITE_NAME}`);
  const socialDescription = options.ogDescription ?? options.description;
  const shouldAttachDefaultOg =
    options.useDefaultOgImage ?? !ROUTES_WITH_CUSTOM_OG_IMAGE.has(normalizedPath);

  return {
    title: options.absoluteTitle ? { absolute: options.title } : options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: normalizedPath,
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: normalizedPath,
      siteName: SITE_NAME,
      type: options.ogType ?? 'website',
      locale: 'en_US',
      ...(shouldAttachDefaultOg
        ? {
            images: [
              {
                url: '/opengraph-image',
                width: 1200,
                height: 630,
                alt: socialTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      ...(shouldAttachDefaultOg ? { images: ['/opengraph-image'] } : {}),
    },
  };
}

/**
 * Serializes JSON-LD safely for inline <script type="application/ld+json"> tags,
 * escaping "<" and Unicode line separators to prevent script breakout XSS.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbNode {
  name: string;
  path: string;
}

export function buildOrganizationId(rawBaseUrl?: string): string {
  return `${resolveSiteUrl(rawBaseUrl)}/#organization`;
}

export function buildWebsiteId(rawBaseUrl?: string): string {
  return `${resolveSiteUrl(rawBaseUrl)}/#website`;
}

export function buildRootEntityGraph(rawBaseUrl?: string): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const orgId = buildOrganizationId(origin);
  const websiteId = buildWebsiteId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_NAME,
        url: origin,
        description: ROOT_SEO_DESCRIPTION,
        email: CAREERS_RECIPIENT_EMAIL,
        sameAs: [GITHUB_ORG_URL],
        subOrganization: [
          {
            '@type': 'Organization',
            name: 'CHORD AI Lab',
            description:
              'Non-profit research laboratory studying agent frameworks, internal mechanisms of LLMs and world models, human–computer interaction, and meta-cognition.',
          },
          {
            '@type': 'Organization',
            name: 'CHORD AI Group',
            description:
              'Commercial product and infrastructure group building independent AI systems including Thylas and Global Shared Context (GSC).',
          },
        ],
        knowsAbout: [
          'Artificial Intelligence Research',
          'Multi-Agent Systems',
          'Structured AI Workspaces',
          'Global Shared Context (GSC)',
          'Versioned Agent Memory Protocols',
          'World Models',
          'Meta-Cognition Frameworks',
          'Human–Computer Interaction',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: origin,
        name: SITE_NAME,
        description: ROOT_SEO_DESCRIPTION,
        inLanguage: 'en',
        publisher: {
          '@id': orgId,
        },
      },
    ],
  };
}

export function buildBreadcrumbNode(
  items: readonly BreadcrumbNode[],
  pagePath: string,
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const canonical = getCanonicalUrl(pagePath, origin);

  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path, origin),
    })),
  };
}

export function buildFaqNode(
  faqs: readonly FaqItem[],
  pagePath: string,
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const canonical = getCanonicalUrl(pagePath, origin);

  return {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildHomePageGraph(
  faqs: readonly FaqItem[],
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${origin}/#webpage`,
        url: origin,
        name: ROOT_SEO_TITLE,
        description: ROOT_SEO_DESCRIPTION,
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': buildOrganizationId(origin) },
        inLanguage: 'en',
      },
      buildFaqNode(faqs, '/', origin),
    ],
  };
}

export function buildThylasPageGraph(
  faqs: readonly FaqItem[],
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/products/thylas', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: 'Thylas',
        url: pageUrl,
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Web, macOS, Windows, Linux',
        description:
          'Thylas is CHORD AI’s standalone structured AI workspace for long-horizon research, spatial evidence whiteboards, unattended background processes, durable artifacts, and review-gated AI coworkers.',
        creator: { '@id': orgId },
        publisher: { '@id': orgId },
        featureList: [
          'Structured long-horizon research workspaces',
          'Spatial evidence whiteboards with claim-to-source edges',
          'Unattended background process execution and trace logs',
          'Review-gated AI coworkers with scoped workspace grants',
          'Durable notes, artifacts, and native GitHub and workspace connectors',
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/PreOrder',
        },
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Thylas', path: '/products/thylas' },
        ],
        '/products/thylas',
        origin
      ),
      buildFaqNode(faqs, '/products/thylas', origin),
    ],
  };
}

export function buildThylasDownloadPageGraph(
  faqs: readonly FaqItem[],
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/products/thylas/download', origin);
  const productUrl = getCanonicalUrl('/products/thylas', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#desktop-app`,
        name: 'Thylas for Desktop',
        url: pageUrl,
        downloadUrl: pageUrl,
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'macOS (Apple Silicon & Intel), Windows 10/11',
        softwareVersion: '0.9.2',
        description:
          'Native desktop application for Thylas on macOS and Windows with direct local folder access, system tray integration, and per-task local or cloud compute selection.',
        creator: { '@id': orgId },
        publisher: { '@id': orgId },
        isRelatedTo: { '@id': `${productUrl}#software` },
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Thylas', path: '/products/thylas' },
          { name: 'Download', path: '/products/thylas/download' },
        ],
        '/products/thylas/download',
        origin
      ),
      buildFaqNode(faqs, '/products/thylas/download', origin),
    ],
  };
}

export function buildGscPageGraph(
  faqs: readonly FaqItem[],
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/products/gsc', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${pageUrl}#protocol`,
        name: 'Global Shared Context (GSC)',
        alternateName: 'GSC',
        url: pageUrl,
        codeRepository: GITHUB_ORG_URL,
        programmingLanguage: ['TypeScript', 'Python'],
        description:
          'Global Shared Context (GSC) is CHORD AI’s standalone addressable, versioned shared-context memory protocol featuring gsc:// URIs, append-only lineage, optimistic branch concurrency, and typed SDKs for humans and agents.',
        author: { '@id': orgId },
        publisher: { '@id': orgId },
        keywords: [
          'Global Shared Context',
          'GSC',
          'AI memory protocol',
          'versioned context',
          'multi-agent shared memory',
          'gsc:// URI',
        ],
      },
      {
        '@type': 'TechArticle',
        '@id': `${pageUrl}#article`,
        headline:
          'Global Shared Context (GSC) — Addressable, Versioned Memory Protocol',
        description:
          'Architecture overview of Global Shared Context (GSC), an independent shared-context protocol that replaces stateless chat amnesia with addressable gsc:// memory graphs and optimistic concurrency.',
        url: pageUrl,
        author: { '@id': orgId },
        publisher: { '@id': orgId },
        about: { '@id': `${pageUrl}#protocol` },
        inLanguage: 'en',
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'GSC', path: '/products/gsc' },
        ],
        '/products/gsc',
        origin
      ),
      buildFaqNode(faqs, '/products/gsc', origin),
    ],
  };
}

export function buildResearchPageGraph(
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/research', origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'CHORD AI Lab — Research Overview',
        description:
          'Foundational research from CHORD AI Lab across agent frameworks, internal mechanisms of LLMs and world models, human–computer interaction, and meta-cognition.',
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': buildOrganizationId(origin) },
        inLanguage: 'en',
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Research', path: '/research' },
        ],
        '/research',
        origin
      ),
    ],
  };
}

export function buildResearchSubpageGraph(
  options: {
    pathname: string;
    name: string;
    description: string;
    breadcrumbs: readonly BreadcrumbNode[];
  },
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl(options.pathname, origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: options.name,
        description: options.description,
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': buildOrganizationId(origin) },
        inLanguage: 'en',
      },
      buildBreadcrumbNode(options.breadcrumbs, options.pathname, origin),
    ],
  };
}

export function buildOpenSourcePageGraph(
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/developers/open-source', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'CHORD AI Open Source & GitHub Repositories',
        description:
          'Live public catalog of CHORD-ai-org open-source repositories spanning Global Shared Context (GSC), Thylas, reusable agent skills, and Rym research documentation.',
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': orgId },
        inLanguage: 'en',
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${pageUrl}#github-org`,
        name: 'CHORD-ai-org Open Source Repositories',
        codeRepository: GITHUB_ORG_URL,
        url: GITHUB_ORG_URL,
        author: { '@id': orgId },
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Open Source', path: '/developers/open-source' },
        ],
        '/developers/open-source',
        origin
      ),
    ],
  };
}

export function buildEnterprisePageGraph(
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/enterprise', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'CHORD AI for Enterprise & Business',
        description:
          'Enterprise AI deployment and strategic partnerships across CHORD AI workspaces, persistent context protocols, and governed agent infrastructure.',
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': orgId },
        inLanguage: 'en',
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'CHORD AI Enterprise Deployment & Partnerships',
        provider: { '@id': orgId },
        serviceType: 'Enterprise AI Infrastructure & Custom Deployment',
        areaServed: 'Worldwide',
        url: pageUrl,
      },
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Enterprise', path: '/enterprise' },
        ],
        '/enterprise',
        origin
      ),
    ],
  };
}

export function buildCareersPageGraph(
  rawBaseUrl?: string
): Record<string, unknown> {
  const origin = resolveSiteUrl(rawBaseUrl);
  const pageUrl = getCanonicalUrl('/company/careers', origin);
  const applyUrl = getCanonicalUrl('/company/careers/apply', origin);
  const orgId = buildOrganizationId(origin);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'CHORD AI Founder Team Careers',
        description:
          'Open Founder Team roles at CHORD AI across Remote and Chengdu locations in our pre-salary founding equity pool stage.',
        isPartOf: { '@id': buildWebsiteId(origin) },
        about: { '@id': orgId },
        inLanguage: 'en',
      },
      ...CAREER_ROLES.map((role) => ({
        '@type': 'JobPosting',
        '@id': `${pageUrl}#role-${role.id}`,
        title: role.title,
        description: `${role.summary} ${role.teamContext} Compensation stage: Founder Team equity pool allocation (pre-salary stage).`,
        employmentType: 'OTHER',
        hiringOrganization: {
          '@type': 'Organization',
          '@id': orgId,
          name: SITE_NAME,
          sameAs: origin,
        },
        url: `${applyUrl}?role=${encodeURIComponent(role.id)}`,
        ...(role.workModel === 'Remote'
          ? {
              jobLocationType: 'TELECOMMUTE',
              applicantLocationRequirements: {
                '@type': 'Country',
                name: 'Worldwide',
              },
            }
          : {
              jobLocation: {
                '@type': 'Place',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: role.location,
                  addressCountry: 'CN',
                },
              },
            }),
      })),
      buildBreadcrumbNode(
        [
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/company/careers' },
        ],
        '/company/careers',
        origin
      ),
    ],
  };
}
