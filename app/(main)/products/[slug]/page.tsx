import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Section } from '@/components/layout/Section';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  return (
    <Section spacing="generous" width="editorial">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Products</span>
      </Link>

      <p className="mt-10 font-mono text-xs text-ink-muted">
        /products/{slug}
      </p>
      <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink">
        Product documentation pending
      </h1>
      <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-ink-secondary">
        Dedicated product detail routes are active in the application
        architecture. Verified capabilities, architecture, and design principles
        for this entry will be populated once CHORD AI&apos;s official product
        materials are supplied.
      </p>
    </Section>
  );
}
