import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { ContentSlot } from '@/components/editorial/ContentSlot';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Products and systems built by CHORD AI — focusing on actual capabilities, design principles, and product experience.',
};

export default function ProductsPage() {
  return (
    <>
      <Section spacing="generous">
        <p className="text-xs text-ink-muted">
          Products · Systems &amp; Interfaces
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
          Systems built from research, designed for real interaction.
        </h1>
        <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
          CHORD AI&apos;s products and systems will be documented here with a
          focus on verified capabilities, concrete use cases, underlying design
          principles, and lived product experience. Each system with complete
          documentation will also receive its own dedicated detail route.
        </p>
      </Section>

      <Section divider spacing="default">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
            Product Index Structure
          </h2>
          <p className="text-xs text-ink-muted">
            Dedicated /products/[slug] routing ready
          </p>
        </div>

        <div className="border-b border-border-hairline">
          <ContentSlot
            index="01"
            title="Core Systems Showcase"
            scope="Overview of verified products developed by CHORD AI, separating shipped capabilities from exploratory prototypes."
          />
          <ContentSlot
            index="02"
            title="Capabilities & Use Cases"
            scope="Grounded workflows and practical contexts demonstrating how each system operates in real environments."
          />
          <ContentSlot
            index="03"
            title="Design Principles & Experience"
            scope="How interaction models move beyond conventional interfaces into coherent human-system collaboration."
          />
        </div>
      </Section>

      <Section divider spacing="compact">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-secondary">
            Product entries will be published once official CHORD AI product
            specifications are integrated in Phase 3.
          </p>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
          >
            <span>Explore Research</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
