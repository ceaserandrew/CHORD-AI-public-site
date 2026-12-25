import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { ContentSlot } from '@/components/editorial/ContentSlot';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Intellectual foundations, research directions, core questions, and technical explorations at CHORD AI.',
};

export default function ResearchPage() {
  return (
    <>
      <Section spacing="generous">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-ink-muted">
              Research · Intellectual Foundations
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Investigating the structural foundations of intelligence.
            </h1>
            <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              This section presents CHORD AI&apos;s research directions, open
              questions, active projects, publications, and exploratory
              inquiries. Categories and published artifacts will be populated
              directly from CHORD AI&apos;s official research materials.
            </p>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <ResonanceMotif variant="lattice" tone="editorial" />
          </div>
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
            Research Architecture
          </h2>
          <p className="text-xs text-ink-muted">
            Phase 1 Editorial Structure · Zero fabricated publications
          </p>
        </div>

        <div className="border-b border-border-hairline">
          <ContentSlot
            index="01"
            title="Research Directions & Taxonomy"
            scope="Primary thematic tracks and intellectual categories derived directly from CHORD AI's supplied research documents."
          />
          <ContentSlot
            index="02"
            title="Open Research Questions"
            scope="Core theoretical and engineering inquiries clearly distinguishing active lines of work from long-horizon explorations."
          />
          <ContentSlot
            index="03"
            title="Projects, Papers & Technical Notes"
            scope="Verified publications, working papers, and technical explorations without speculative capability claims."
          />
        </div>
      </Section>

      <Section divider spacing="compact">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-ink">
              Interested in independent or joint inquiry?
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Explore how research groups operate across CHORD AI or reach out
              to collaborate.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/organization"
              className="text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              Read Organization
            </Link>
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              <span>Collaborate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
