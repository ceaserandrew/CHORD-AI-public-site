import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NARRATIVE_ROUTE, TOPBAR_SECTIONS } from '@/lib/navigation';
import { PageContainer } from '@/components/layout/PageContainer';

const RESEARCH_SECTION = TOPBAR_SECTIONS.find((s) => s.id === 'research')!;
const DEVELOPERS_SECTION = TOPBAR_SECTIONS.find((s) => s.id === 'developers')!;
const ENTERPRISE_SECTION = TOPBAR_SECTIONS.find((s) => s.id === 'enterprise')!;

const PRODUCT_PILLARS = [
  {
    index: '01',
    name: 'Thylas',
    subtitle: 'AI Dialogue System',
    href: '/products/thylas',
    summary:
      'A structured agent work system where humans and AI coworkers share context, verify state, and turn ambiguity into durable artifacts.',
  },
  {
    index: '02',
    name: 'GSC',
    subtitle: 'Persistent Context Infrastructure',
    href: '/products/gsc',
    summary:
      'Global Shared Context carries memory persistently, structurally, and addressably across sessions without flooding the prompt.',
  },
  {
    index: '03',
    name: 'WAM',
    subtitle: 'Agent Framework & Orchestration',
    href: '/products/wam',
    summary:
      'Orchestrates long-horizon, open-ended tasks—navigating unfamiliar workspaces, adapting plans from real feedback, and keeping every step observable.',
  },
  {
    index: '04',
    name: 'CHORD Ecosystem',
    subtitle: 'Product Ecosystem & Technical Architecture',
    href: '/products/ecosystem',
    summary:
      'From specialized compute operators and small models to orchestration and shared workspaces, unified by one repeating architectural grammar.',
  },
] as const;

/**
 * Calm, high-whitespace editorial homepage overview (OpenAI / Claude.ai discipline)
 * reached naturally when scrolling down past the Act 01 "Discover the Patterns." Hero.
 */
export function HomeEditorialSections() {
  return (
    <div id="overview" className="bg-canvas text-ink">
      {/* 1. Opening Editorial Thesis */}
      <section className="py-20 sm:py-28">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs text-ink-muted">CHORD AI · Overview</p>
              <h2 className="mt-4 font-serif text-[clamp(2.15rem,4vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.022em] text-ink [text-wrap:balance]">
                Universal patterns bridging computation, cognition, and
                human-agent systems.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-[0.9375rem] leading-[1.7] text-ink-secondary">
                CHORD AI builds foundational research, persistent context
                infrastructure, and agent orchestration systems designed for
                real, compounding work between humans and models.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <Link
                  href="/research"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>Read Research Overview</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 2. Products & Core Architecture */}
      <section className="border-t border-border-hairline py-20 sm:py-24">
        <PageContainer>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-xs text-ink-muted">Products</p>
              <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.25rem]">
                Systems built to work together.
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap shrink-0"
            >
              <span>All Products</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-border-hairline pt-10 md:grid-cols-2">
            {PRODUCT_PILLARS.map((pillar) => (
              <Link
                key={pillar.name}
                href={pillar.href}
                className="group flex flex-col justify-between border-b border-border-hairline pb-9 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {pillar.index}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-[1.75rem]">
                    {pillar.name}
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                    {pillar.summary}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                  <span>Explore {pillar.name}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* 3. Research & Developers Asymmetric Split */}
      <section className="border-t border-border-hairline py-20 sm:py-24">
        <PageContainer>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            {/* Research Column */}
            <div className="lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-ink-muted">Research</p>
                  <h2 className="mt-2 font-serif text-2xl font-normal text-ink sm:text-3xl">
                    Repeatable structure beneath the frontier.
                  </h2>
                </div>
              </div>
              <p className="mt-4 max-w-[56ch] text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                We distill complex frontier problems into reusable operators,
                rigorous interaction paradigms, and reliable systems across
                domains.
              </p>

              <ul className="mt-8 divide-y divide-border-hairline border-y border-border-hairline">
                {RESEARCH_SECTION.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-6 py-4 transition-colors"
                    >
                      <div>
                        <span className="text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {item.positioning}
                        </p>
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

            {/* Developers Column */}
            <div className="lg:col-span-6">
              <div>
                <p className="text-xs text-ink-muted">Developers</p>
                <h2 className="mt-2 font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Built for engineers and independent teams.
                </h2>
              </div>
              <p className="mt-4 max-w-[56ch] text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                Explore technical documentation, API interfaces, open-source
                work, and quickstart paths into the CHORD stack.
              </p>

              <ul className="mt-8 divide-y divide-border-hairline border-y border-border-hairline">
                {DEVELOPERS_SECTION.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-6 py-4 transition-colors"
                    >
                      <div>
                        <span className="text-[0.9375rem] font-medium text-ink transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {item.positioning}
                        </p>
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
          </div>
        </PageContainer>
      </section>

      {/* 4. Enterprise & Deployment Overview */}
      <section className="border-t border-border-hairline bg-surface-subtle/55 py-20 sm:py-24">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs text-ink-muted">Enterprise</p>
              <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink [text-wrap:balance]">
                Durable agent infrastructure for organizations.
              </h2>
              <p className="mt-4 max-w-[46ch] text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                Bring persistent context, verifiable agent workspaces, and
                custom deployments to complex operational environments.
              </p>
              <div className="mt-7">
                <Link
                  href="/enterprise/contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
                >
                  <span>Contact Sales</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-border-hairline border-y border-border-hairline">
                {ENTERPRISE_SECTION.items.map((item, idx) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base font-medium text-ink transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                      </div>
                      <span className="text-sm text-ink-secondary sm:text-right">
                        {item.positioning}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 5. Quiet Narrative Onboarding Invitation */}
      <section className="border-t border-border-hairline py-20 sm:py-24">
        <PageContainer>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs text-ink-muted">Interactive Onboarding</p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.25rem] [text-wrap:balance]">
                Step through twelve visual worlds behind CHORD AI.
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                Explore the full narrative onboarding—from glazed mosaic tiles
                and natural fractals to Thylas, GSC, WAM, and the ideas shaping
                our work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                href={NARRATIVE_ROUTE}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
              >
                <span>Enter the Narrative</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/company/about"
                className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
              >
                About CHORD AI
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
