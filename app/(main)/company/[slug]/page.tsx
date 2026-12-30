import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSectionSlugs, getSubrouteEntry } from '@/lib/routesCatalog';
import { buildPageMetadata } from '@/lib/seo';
import { SubroutePageShell } from '@/components/editorial/SubroutePageShell';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getSectionSlugs('company')
    .filter((slug) => slug !== 'careers')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getSubrouteEntry('company', slug);
  if (!entry) {
    return { title: 'Not Found', robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: entry.seoTitle,
    description: entry.seoDescription,
    pathname: entry.href,
    useDefaultOgImage: true,
  });
}

export default async function CompanySubroutePage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getSubrouteEntry('company', slug);
  if (!entry) {
    notFound();
  }
  return <SubroutePageShell entry={entry} />;
}
