import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { ContentSlot } from '@/components/editorial/ContentSlot';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'About CHORD',
  description:
    'The vision, foundational principles, long-term ambitions, and organizational story of CHORD AI.',
};

export default function AboutPage() {
  return (
    <>
      <Section spacing="generous" width="editorial">
        <p className="text-xs text-ink-muted">
          About CHORD · Vision &amp; Principles
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
          Inviting people into a newer world—and building the substance to reach
          it.
        </h1>
        <p className="mt-7 text-base leading-[1.8] text-ink-secondary sm:text-[1.0625rem]">
          This page is structured as an editorial and philosophical statement of
          CHORD AI&apos;s vision, foundational principles, long-term ambitions,
          and organizational story. All historical facts, leadership notes, and
          foundational essays will be authored strictly from CHORD AI&apos;s
          official documents.
        </p>

        <div className="mt-12">
          <ResonanceMotif variant="arc" tone="editorial" />
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
            Editorial Chapters
          </h2>
          <p className="text-xs text-ink-muted">
            Structured for long-form institutional prose
          </p>
        </div>

        <div className="border-b border-border-hairline">
          <ContentSlot
            index="01"
            title="Long-Term Vision"
            scope="CHORD AI's perspective on where intelligence, computation, and human systems are converging."
          />
          <ContentSlot
            index="02"
            title="Foundational Principles"
            scope="The intellectual commitments and ethical standards guiding research and system design."
          />
          <ContentSlot
            index="03"
            title="Organizational Story"
            scope="Verified origins and trajectory—strictly grounded in provided company records."
          />
        </div>
      </Section>

      <Section divider spacing="compact">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/?replay=1"
            className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay Intro Experience</span>
          </Link>
          <Link
            href="/collaborate"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap"
          >
            <span>Collaborate with CHORD AI</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
