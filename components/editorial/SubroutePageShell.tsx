import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getTopbarSectionById,
  isRouteInPlanning,
  resolveAdjacentPages,
} from '@/lib/navigation';
import type { SubrouteEntry } from '@/lib/routesCatalog';
import { Section } from '@/components/layout/Section';
import { SectionNavigationHeader } from '@/components/layout/SectionNavigationHeader';
import { CollaborateBriefForm } from '@/components/editorial/CollaborateBriefForm';
import { InPlanningView } from '@/components/editorial/InPlanningView';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

interface SubroutePageShellProps {
  entry: SubrouteEntry;
}

/**
 * Shared museum-editorial page architecture for all 22 dedicated nested sub-routes.
 * Pairs breadcrumb + sibling sub-navigation with structured thematic chapters,
 * context-aware interactive inquiry forms, related pathways, and prev/next navigation.
 */
export function SubroutePageShell({ entry }: SubroutePageShellProps) {
  const section = getTopbarSectionById(entry.sectionId);

  if (isRouteInPlanning(entry.href)) {
    return (
      <InPlanningView
        sectionLabel={section.label}
        title={entry.seoTitle}
        description={entry.lead}
      />
    );
  }

  const { prev, next } = resolveAdjacentPages(entry.sectionId, entry.href);
  const isContactPage =
    entry.variant === 'contact-enterprise' ||
    entry.variant === 'contact-company';

  return (
    <>
      <SectionNavigationHeader
        sectionId={entry.sectionId}
        currentHref={entry.href}
      />

      {isContactPage ? (
        <Section spacing="default">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs text-ink-muted">{entry.kicker}</p>
              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
                {entry.headline}
              </h1>
              <p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-ink-secondary">
                {entry.lead}
              </p>

              <div className="mt-10 space-y-6 border-t border-border-hairline pt-7">
                {entry.chapters.map((chapter) => (
                  <div key={chapter.index} className="space-y-1.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {chapter.index}
                      </span>
                      <h2 className="font-sans text-sm font-medium text-ink">
                        {chapter.title}
                      </h2>
                    </div>
                    <p className="pl-7 text-sm leading-relaxed text-ink-secondary">
                      {chapter.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-border-hairline lg:pl-12">
              <CollaborateBriefForm
                context={
                  entry.variant === 'contact-enterprise'
                    ? 'enterprise'
                    : 'company'
                }
              />
            </div>
          </div>
        </Section>
      ) : (
        <>
          <Section spacing="default">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className={entry.motif ? 'lg:col-span-8' : 'lg:col-span-9'}>
                <p className="text-xs text-ink-muted">{entry.kicker}</p>
                <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.3vw,3.55rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
                  {entry.headline}
                </h1>
                <p className="mt-6 max-w-[66ch] text-base leading-[1.72] text-ink-secondary sm:text-[1.0625rem]">
                  {entry.lead}
                </p>
              </div>
              {entry.motif && (
                <div className="lg:col-span-4 lg:pb-1">
                  <ResonanceMotif variant={entry.motif} tone="editorial" />
                </div>
              )}
            </div>
          </Section>

          <Section divider spacing="default">
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                {entry.chaptersHeading}
              </h2>
              <p className="text-xs text-ink-muted">{entry.chaptersMeta}</p>
            </div>

            <div className="border-b border-border-hairline">
              {entry.chapters.map((chapter) => (
                <article
                  key={chapter.index}
                  className="grid grid-cols-1 gap-4 border-t border-border-hairline py-8 sm:grid-cols-12 sm:gap-6 sm:py-9"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {chapter.index}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-xl font-normal tracking-[-0.015em] text-ink sm:text-2xl">
                      {chapter.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="max-w-[60ch] text-sm leading-[1.7] text-ink-secondary sm:text-[0.9375rem]">
                      {chapter.scope}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Section>
        </>
      )}

      {entry.relatedLinks.length > 0 && (
        <Section divider spacing="compact">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs text-ink-muted">Continue Exploring</p>
              <h2 className="mt-2 font-serif text-2xl font-normal text-ink">
                Related pathways
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {entry.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex flex-col justify-between border-t border-border-hairline pt-5 transition-colors hover:border-border-strong"
                >
                  <div>
                    <h3 className="font-sans text-base font-medium text-ink transition-colors group-hover:text-accent">
                      {link.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {link.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors group-hover:text-accent">
                    <span>Open page</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section divider spacing="compact">
        <div
          data-testid="sibling-pager"
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            {prev ? (
              <Link
                href={prev.href}
                className="group inline-flex items-center gap-2.5 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-xs text-ink-muted">Previous</span>
                  <span className="font-medium text-ink group-hover:text-accent">
                    {prev.label}
                  </span>
                </span>
              </Link>
            ) : (
              <Link
                href={section.href}
                className="group inline-flex items-center gap-2.5 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-xs text-ink-muted">Section</span>
                  <span className="font-medium text-ink group-hover:text-accent">
                    {section.label} Overview
                  </span>
                </span>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {next ? (
              <Link
                href={next.href}
                className="group inline-flex items-center gap-2.5 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span>
                  <span className="block text-xs text-ink-muted">Next</span>
                  <span className="font-medium text-ink group-hover:text-accent">
                    {next.label}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                href={section.href}
                className="group inline-flex items-center gap-2.5 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span>
                  <span className="block text-xs text-ink-muted">Back to</span>
                  <span className="font-medium text-ink group-hover:text-accent">
                    {section.label} Overview
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
