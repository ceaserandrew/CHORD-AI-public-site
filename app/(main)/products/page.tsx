import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Thylas, GSC, WAM, and the unified CHORD Ecosystem — systems built from research for real human-agent interaction.',
};

const PRODUCT_ROUTES = [
  {
    index: '01',
    title: 'Thylas — AI Dialogue System',
    href: '/products/thylas',
    scope:
      'Our structured agent work system where humans and AI coworkers share context, verify state, and turn ambiguity into durable artifacts.',
  },
  {
    index: '02',
    title: 'GSC — Persistent Context Infrastructure',
    href: '/products/gsc',
    scope:
      'Global Shared Context carries memory persistently, structurally, and addressably across sessions without flooding the prompt.',
  },
  {
    index: '03',
    title: 'WAM — Agent Framework & Orchestration',
    href: '/products/wam',
    scope:
      'Orchestrates long-horizon, open-ended tasks—navigating unfamiliar workspaces, adapting plans from real feedback, and keeping every step observable.',
  },
  {
    index: '04',
    title: 'CHORD Ecosystem',
    href: '/products/ecosystem',
    scope:
      'Unified product ecosystem and technical architecture spanning specialized compute operators, small models, orchestration, and shared workspaces.',
  },
] as const;

export default function ProductsPage() {
  return (
    <>
      <SectionNavigationHeader sectionId="products" currentHref="/products" />

      <Section spacing="default">
        <p className="text-xs text-ink-muted">
          Products · Systems &amp; Interfaces
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
          Systems built from research, designed for real interaction.
        </h1>
        <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
          Every layer of the CHORD AI product suite follows one coherent
          structural grammar—from persistent shared context and adaptive agent
          orchestration to calm, verifiable workspaces.
        </p>
      </Section>

      <Section divider spacing="default">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
            Product Directory
          </h2>
          <p className="text-xs text-ink-muted">
            Select any system to open its dedicated specification page
          </p>
        </div>

        <div className="border-b border-border-hairline">
          {PRODUCT_ROUTES.map((item) => (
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
                  <span>Explore</span>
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
          <p className="text-sm text-ink-secondary">
            Looking to evaluate CHORD systems inside an enterprise environment?
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/research"
              className="text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              Research Overview
            </Link>
            <Link
              href="/enterprise/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              <span>Contact Sales</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
