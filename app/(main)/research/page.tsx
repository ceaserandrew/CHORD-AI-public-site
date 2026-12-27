import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'Research Overview',
  description:
    'Intellectual foundations, research directions, core technical areas, technical reports, and AI safety at CHORD AI.',
};

const RESEARCH_ROUTES = [
  {
    index: '01',
    title: 'Research Areas',
    href: '/research/areas',
    scope:
      'Core technical research domains spanning ontology, reusable cognitive operators, human-agent interaction, and compute architecture.',
  },
  {
    index: '02',
    title: 'Technical Reports',
    href: '/research/reports',
    scope:
      'Verified papers, whitepapers, and technical reports published directly from CHORD AI research threads.',
  },
  {
    index: '03',
    title: 'Safety & Reliability',
    href: '/research/safety',
    scope:
      'AI safety foundations, addressable memory boundaries, verifiable agent state, and system reliability standards.',
  },
] as const;

export default function ResearchPage() {
  return (
    <>
      <SectionNavigationHeader sectionId="research" currentHref="/research" />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-ink-muted">
              Research · Intellectual Foundations
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Investigating the structural foundations of intelligence.
            </h1>
            <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              CHORD AI investigates the repeatable patterns linking silicon
              operators, persistent context, and human-agent collaboration.
              Explore each dedicated research track below.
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
            Research Index
          </h2>
          <p className="text-xs text-ink-muted">
            Dedicated pages across core research tracks
          </p>
        </div>

        <div className="border-b border-border-hairline">
          {RESEARCH_ROUTES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group grid grid-cols-1 gap-4 border-t border-border-hairline py-8 transition-colors hover:border-border-strong sm:grid-cols-12 sm:gap-6 sm:py-9"
            >
              <div className="sm:col-span-2">
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {item.index}
                </span>
              </div>
              <div className="space-y-2.5 sm:col-span-8">
                <h3 className="font-serif text-xl font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-2xl">
                  {item.title}
                </h3>
                <p className="max-w-[62ch] text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
                  {item.scope}
                </p>
              </div>
              <div className="flex items-center sm:col-span-2 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors group-hover:text-accent whitespace-nowrap">
                  <span>Read</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section divider spacing="compact">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-ink">
              Interested in independent or joint inquiry?
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Explore our organizational philosophy or reach out directly to
              collaborate.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/company/mission"
              className="text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              Mission &amp; Vision
            </Link>
            <Link
              href="/company/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              <span>Contact</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
