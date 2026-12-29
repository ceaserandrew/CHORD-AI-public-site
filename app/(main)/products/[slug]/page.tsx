import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSectionSlugs, getSubrouteEntry } from '@/lib/routesCatalog';
import { SubroutePageShell } from '@/components/editorial/SubroutePageShell';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getSectionSlugs('products')
    .filter((slug) => slug !== 'thylas' && slug !== 'gsc')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getSubrouteEntry('products', slug);
  if (!entry) {
    return { title: 'Not Found' };
  }
  return {
    title: entry.seoTitle,
    description: entry.seoDescription,
  };
}

export default async function ProductsSubroutePage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getSubrouteEntry('products', slug);
  if (!entry) {
    notFound();
  }
  return <SubroutePageShell entry={entry} />;
}
