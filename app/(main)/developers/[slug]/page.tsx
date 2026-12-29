import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSectionSlugs, getSubrouteEntry } from '@/lib/routesCatalog';
import { SubroutePageShell } from '@/components/editorial/SubroutePageShell';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getSectionSlugs('developers')
    .filter((slug) => slug !== 'open-source')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getSubrouteEntry('developers', slug);
  if (!entry) {
    return { title: 'Not Found' };
  }
  return {
    title: entry.seoTitle,
    description: entry.seoDescription,
  };
}

export default async function DevelopersSubroutePage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getSubrouteEntry('developers', slug);
  if (!entry) {
    notFound();
  }
  return <SubroutePageShell entry={entry} />;
}
