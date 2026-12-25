import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { ContentSlot } from '@/components/editorial/ContentSlot';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'Organization',
  description:
    'CHORD AI organizational philosophy — a multi-threaded, interconnected architecture of research groups, projects, and collaborators.',
};

export default function OrganizationPage() {
  return (
    <>
      <Section spacing="generous">
        <p className="text-xs text-ink-muted">
          Organization · Multi-Threaded Structure
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
          An interconnected architecture for independent minds.
        </h1>
        <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
          Rather than a conventional corporate hierarchy, CHORD AI is conceived
          around a multi-threaded, interconnected organizational model where
          research groups, projects, and collaborators operate autonomously
          while sharing structural alignment.
        </p>
      </Section>

      <Section divider spacing="default">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <ResonanceMotif variant="constellation" tone="editorial" />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs text-ink-muted">
              Fig. 01 · Structural Topology Motif
            </p>
            <h2 className="font-serif text-2xl font-normal text-ink">
              Autonomous clusters, resonant connections
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Visual grammar shared with the opening Intro sequence: distinct
              working threads remain self-directed while exchanging discoveries
              across structural chords. Specific groups and governance models
              will reflect CHORD AI&apos;s official organizational documents.
            </p>
          </div>
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
            Organizational Blueprint
          </h2>
          <p className="text-xs text-ink-muted">
            Phase 1 Editorial Structure
          </p>
        </div>

        <div className="border-b border-border-hairline">
          <ContentSlot
            index="01"
            title="Organizational Philosophy"
            scope="Core principles governing autonomy, collective intelligence, and cross-disciplinary work."
          />
          <ContentSlot
            index="02"
            title="Research Groups & Project Threads"
            scope="How independent groups initiate, sustain, and interconnect parallel lines of inquiry."
          />
          <ContentSlot
            index="03"
            title="External & Institutional Collaboration Model"
            scope="How external researchers, engineers, and independent labs interface with CHORD AI."
          />
        </div>
      </Section>

      <Section divider spacing="compact">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-secondary">
            Explore CHORD AI&apos;s broader vision and foundational principles.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
          >
            <span>Read About CHORD</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
