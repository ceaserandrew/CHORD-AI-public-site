import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'Developers',
  description:
    'Technical documentation, API reference, open-source projects, quickstart guides, and developer community at CHORD AI.',
};

const DEVELOPER_ROUTES = [
  {
    index: '01',
    title: 'Documentation',
    href: '/developers/docs',
    scope:
      'Conceptual guides, system architecture references, and operational patterns for building with the CHORD stack.',
  },
  {
    index: '02',
    title: 'API Reference',
    href: '/developers/api',
    scope:
      'Structured API interface documentation, schemas, and programmatic endpoints for persistent context and agent workflows.',
  },
  {
    index: '03',
    title: 'GitHub & Open Source',
    href: '/developers/open-source',
    scope:
      'Open-source repositories, reference implementations, and reusable operators published by CHORD AI.',
  },
  {
    index: '04',
    title: 'Quickstart',
    href: '/developers/quickstart',
    scope:
      'Step-by-step onboarding guides to integrate GSC memory primitives and WAM orchestration into existing environments.',
  },
  {
    index: '05',
    title: 'Community',
    href: '/developers/community',
    scope:
      'Forums, working groups, and discussions for researchers and engineers building alongside CHORD AI.',
  },
] as const;

export default function DevelopersPage() {
  return (
    <>
      <SectionNavigationHeader
        sectionId="developers"
        currentHref="/developers"
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-ink-muted">
              Developers · Technical Resources
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Build on persistent context and orchestrated operators.
            </h1>
            <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              Access technical documentation, API specifications, open-source
              tracks, quickstart guides, and community channels across Thylas,
              GSC, and WAM.
            </p>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <ResonanceMotif variant="lattice" tone="editorial" />
          </div>
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="border-b border-border-hairline">
          {DEVELOPER_ROUTES.map((item) => (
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
                <h2 className="font-serif text-xl font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-2xl">
                  {item.title}
                </h2>
                <p className="max-w-[62ch] text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
                  {item.scope}
                </p>
              </div>
              <div className="flex items-center sm:col-span-2 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors group-hover:text-accent whitespace-nowrap">
                  <span>Open</span>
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
              Interested in early developer access?
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Reach out to share what you are building or explore our core
              product architecture.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/products"
              className="text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              Explore Products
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
