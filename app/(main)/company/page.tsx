import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';
import { NARRATIVE_ROUTE } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Company',
  description:
    'About CHORD AI, mission and vision, news, careers, and contact channels.',
};

const COMPANY_ROUTES = [
  {
    index: '01',
    title: 'About',
    href: '/company/about',
    scope:
      'CHORD AI’s institutional overview, intellectual commitments, and organizational story.',
  },
  {
    index: '02',
    title: 'Mission & Vision',
    href: '/company/mission',
    scope:
      'Long-term goals, philosophy, and our flat, multi-threaded organizational architecture.',
  },
  {
    index: '03',
    title: 'News',
    href: '/company/news',
    scope:
      'Official company announcements, research milestones, and product updates published directly from CHORD AI.',
  },
  {
    index: '04',
    title: 'Careers',
    href: '/company/careers',
    scope:
      'Open opportunities for researchers, systems engineers, and designers drawn to long-horizon, high-autonomy work.',
  },
  {
    index: '05',
    title: 'Contact',
    href: '/company/contact',
    scope:
      'Direct entry point for research collaborators, independent groups, and general inquiries.',
  },
] as const;

export default function CompanyPage() {
  return (
    <>
      <SectionNavigationHeader sectionId="company" currentHref="/company" />

      <Section spacing="default">
        <div className="max-w-3xl">
          <p className="text-xs text-ink-muted">Company · Organization</p>
          <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
            Flat, multi-threaded teams building enduring AI systems.
          </h1>
          <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
            Learn who we are, how independent research and engineering threads
            converge across CHORD AI, and how to work alongside us.
          </p>
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="border-b border-border-hairline">
          {COMPANY_ROUTES.map((item) => (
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
              Step into the visual story behind CHORD AI.
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Explore our twelve-scene interactive 3D narrative onboarding.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/company/about"
              className="text-sm text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              About CHORD AI
            </Link>
            <Link
              href={NARRATIVE_ROUTE}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              <span>Enter the Narrative</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
