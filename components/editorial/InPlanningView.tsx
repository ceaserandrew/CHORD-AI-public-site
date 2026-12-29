import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';

export interface InPlanningViewProps {
  sectionLabel: string;
  title: string;
  description?: string;
}

const LIVE_FLAGSHIP_LINKS = [
  {
    label: 'Home',
    href: '/',
    meta: 'Discover the Patterns & Manifesto',
  },
  {
    label: 'Thylas',
    href: '/products/thylas',
    meta: 'AI Dialogue System',
  },
  {
    label: 'GSC',
    href: '/products/gsc',
    meta: 'Persistent Context Infrastructure',
  },
  {
    label: 'Business',
    href: '/enterprise',
    meta: 'Enterprise & Workflow Deployment',
  },
  {
    label: 'Careers',
    href: '/company/careers',
    meta: 'Founder Team Open Roles',
  },
  {
    label: 'Narrative',
    href: '/narrative',
    meta: 'Interactive 3D Onboarding',
  },
] as const;

export function InPlanningView({
  sectionLabel,
  title,
  description,
}: InPlanningViewProps) {
  return (
    <section
      aria-labelledby="in-planning-heading"
      data-testid="in-planning-view"
      className="bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <PageContainer>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-ink-muted">
            <span>{sectionLabel}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>In Planning</span>
          </p>

          <h1
            id="in-planning-heading"
            className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]"
          >
            {title}
          </h1>

          <p className="mt-6 max-w-[60ch] font-sans text-base leading-[1.72] text-ink-secondary sm:text-[1.0625rem]">
            This surface is currently in active planning as CHORD AI Lab and
            CHORD AI Group converge our initial research and core systems.
            {description ? ` ${description}` : ''}
          </p>
        </div>

        <div className="mt-14 border-t border-border-hairline pt-10 sm:mt-16 sm:pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-sans text-sm font-medium text-ink">
              Available now
            </h2>
            <p className="font-sans text-xs text-ink-muted">
              Explore live CHORD AI surfaces
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-border-hairline sm:grid-cols-2 lg:grid-cols-3">
            {LIVE_FLAGSHIP_LINKS.map((item) => (
              <li
                key={item.href}
                className="border-b border-border-hairline"
              >
                <Link
                  href={item.href}
                  className="group flex min-h-[68px] items-center justify-between gap-4 py-4 transition-colors duration-150"
                >
                  <div className="min-w-0">
                    <span className="block font-sans text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-accent">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate font-sans text-xs text-ink-muted">
                      {item.meta}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
