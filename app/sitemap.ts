import type { MetadataRoute } from 'next';
import { getSitemapUrls } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return getSitemapUrls().map((entry) => ({
    url: entry.url,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
