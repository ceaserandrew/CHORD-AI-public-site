import type { MetadataRoute } from 'next';
import {
  AI_CRAWLER_USER_AGENTS,
  getCanonicalUrl,
  resolveSiteUrl,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const origin = resolveSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      ...AI_CRAWLER_USER_AGENTS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: getCanonicalUrl('/sitemap.xml', origin),
    host: origin,
  };
}
