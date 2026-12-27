import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

export const metadata: Metadata = {
  title: 'Enterprise',
  description:
    'Enterprise AI solutions, agent infrastructure, private custom deployment, strategic partnerships, and commercial inquiries at CHORD AI.',
};

const ENTERPRISE_ROUTES = [
  {
    index: '01',
    title: 'Solutions',
    href: '/enterprise/solutions',
    scope:
      'Enterprise AI solutions turning complex, long-horizon workflows into observable human-agent collaboration.',
  },
  {
    index: '02',
    title: 'Agent Infrastructure',
    href: '/enterprise/infrastructure',
    scope:
      'Enterprise-grade persistent context (GSC) and task orchestration (WAM) designed for state verification and reliability.',
  },
  {
    index: '03',
    title: 'Custom Deployment',
    href: '/enterprise/deployment',
    scope:
      'Private, on-premise, and dedicated cloud deployments meeting strict security, data-residency, and governance requirements.',
  },
  {
    index: '04',
    title: 'Partners',
    href: '/enterprise/partners',
    scope:
      'Strategic, institutional, and technical partnerships advancing applied research and enterprise adoption.',
  },
  {
    index: '05',
    title: 'Contact Sales',
    href: '/enterprise/contact',
    scope:
      'Connect directly with our systems and enterprise team for architecture reviews and commercial inquiries.',
  },
] as const;

export default function EnterprisePage() {
  return (
    <>
      <SectionNavigationHeader
        sectionId="enterprise"
        currentHref="/enterprise"
      />

      <Section spacing="default">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-ink-muted">
              Enterprise · Infrastructure &amp; Deployment
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Verifiable agent systems built for real organizational scale.
            </h1>
            <p className="mt-6 max-w-[64ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              CHORD AI partners with organizations to deploy structured agent
              workspaces, persistent shared context, and private compute
              orchestration tailored to demanding operational workflows.
            </p>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <ResonanceMotif variant="constellation" tone="editorial" />
          </div>
        </div>
      </Section>

      <Section divider spacing="default">
        <div className="border-b border-border-hairline">
          {ENTERPRISE_ROUTES.map((item) => (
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
              Discuss an enterprise deployment or partnership.
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Connect directly with our team for architecture reviews and
              commercial inquiries.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <Link
              href="/enterprise/contact"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
            >
              <span>Contact Sales</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
