import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  HOME_SHOWCASE_DATA,
  type HomeShowcaseSectionHeader,
} from '@/lib/homeShowcase';
import { isRouteInPlanning } from '@/lib/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { EditorialCoverVisual } from '@/components/home/EditorialCoverVisual';
import { HomeFounderManifesto } from '@/components/home/HomeFounderManifesto';

function SectionHeader({ header }: { header: HomeShowcaseSectionHeader }) {
  const inPlanning = isRouteInPlanning(header.actionHref);

  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="font-sans text-[1.375rem] font-medium leading-[1.2] tracking-[-0.022em] text-[#0D0D0D] sm:text-[1.5rem]">
        {header.title}
      </h2>
      {inPlanning ? (
        <span
          aria-disabled="true"
          className="cursor-default font-sans text-[13px] font-normal text-[#A1A1AA] whitespace-nowrap shrink-0 select-none"
        >
          In Planning
        </span>
      ) : (
        <Link
          href={header.actionHref}
          className="font-sans text-[13px] font-medium text-[#0D0D0D] transition-opacity duration-150 hover:opacity-65 whitespace-nowrap shrink-0"
        >
          {header.actionLabel}
        </Link>
      )}
    </div>
  );
}

function EditorialMeta({
  category,
  date,
  inPlanning = false,
  className = 'mt-2.5',
}: {
  category: string;
  date: string;
  inPlanning?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-[13px] leading-snug ${className}`}
    >
      <span
        className={
          inPlanning
            ? 'font-medium text-[#9A9AA2]'
            : 'font-medium text-[#0D0D0D]'
        }
      >
        {category}
      </span>
      <time
        className={
          inPlanning
            ? 'tabular-nums text-[#A1A1AA]'
            : 'tabular-nums text-[#6E6E73]'
        }
      >
        {date}
      </time>
      {inPlanning && (
        <>
          <span aria-hidden="true" className="text-[#C4C4CC]">
            ·
          </span>
          <span className="text-[#9A9AA2]">In Planning</span>
        </>
      )}
    </div>
  );
}

function CardSurfaceLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (isRouteInPlanning(href)) {
    return (
      <div
        aria-disabled="true"
        className={`${className} cursor-default select-none opacity-60 grayscale-[35%]`}
      >
        {children}
      </div>
    );
  }

  return (
    <Link href={href} className={`group ${className}`}>
      {children}
    </Link>
  );
}

export function HomeEditorialSections() {
  const {
    featuredLead,
    featuredSecondary,
    latestNewsHeader,
    latestNews,
    storiesHeader,
    stories,
    latestResearchHeader,
    latestResearch,
  } = HOME_SHOWCASE_DATA;

  const leadInPlanning = isRouteInPlanning(featuredLead.href);

  return (
    <div
      id="overview"
      className="relative z-20 bg-white font-sans text-[#0D0D0D] pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <PageContainer width="wide" className="space-y-20 sm:space-y-24 lg:space-y-28">
        {/* Band 0: Founder Manifesto & Related Products */}
        <HomeFounderManifesto />

        {/* Band 1: Asymmetric Featured Split (8 cols left + 4 cols right) */}
        <section aria-label="Featured releases" data-testid="band-featured">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-7">
            <article className="lg:col-span-8">
              <CardSurfaceLink href={featuredLead.href} className="block">
                <EditorialCoverVisual
                  visual={featuredLead.visual}
                  sizes="(min-width: 1024px) 64vw, 100vw"
                  priority
                  className="aspect-[4/3] w-full rounded-xl ring-1 ring-black/[0.06]"
                />
                <h2
                  className={
                    leadInPlanning
                      ? 'mt-5 font-sans text-[1.75rem] font-medium leading-[1.15] tracking-[-0.028em] text-[#7A7A85] sm:text-[2.25rem] [text-wrap:balance]'
                      : 'mt-5 font-sans text-[1.75rem] font-medium leading-[1.15] tracking-[-0.028em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[2.25rem] [text-wrap:balance]'
                  }
                >
                  {featuredLead.title}
                </h2>
                <EditorialMeta
                  category={featuredLead.category}
                  date={featuredLead.date}
                  inPlanning={leadInPlanning}
                  className="mt-3"
                />
              </CardSurfaceLink>
            </article>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-7">
              {featuredSecondary.map((item, idx) => {
                const inPlanning = isRouteInPlanning(item.href);
                return (
                  <article key={item.id}>
                    <CardSurfaceLink href={item.href} className="block">
                      <EditorialCoverVisual
                        visual={item.visual}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        priority={idx === 0}
                        className={
                          idx === 0
                            ? 'aspect-[16/10] w-full rounded-xl lg:aspect-[16/10.5]'
                            : 'aspect-[4/3] w-full rounded-xl lg:aspect-[16/12.5]'
                        }
                      />
                      <h3
                        className={
                          inPlanning
                            ? 'mt-3.5 font-sans text-[1rem] font-medium leading-[1.3] tracking-[-0.015em] text-[#7A7A85] sm:text-[1.0625rem]'
                            : 'mt-3.5 font-sans text-[1rem] font-medium leading-[1.3] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]'
                        }
                      >
                        {item.title}
                      </h3>
                      <EditorialMeta
                        category={item.category}
                        date={item.date}
                        inPlanning={inPlanning}
                        className="mt-2"
                      />
                    </CardSurfaceLink>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Band 2: Latest News (2 columns x 3 rows horizontal square thumbnails) */}
        <section aria-label={latestNewsHeader.title} data-testid="band-latest-news">
          <SectionHeader header={latestNewsHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2 lg:mt-8 lg:gap-x-14 lg:gap-y-7">
            {latestNews.map((item) => {
              const inPlanning = isRouteInPlanning(item.href);
              return (
                <article key={item.id}>
                  <CardSurfaceLink
                    href={item.href}
                    className="flex items-center gap-5 sm:gap-6"
                  >
                    <EditorialCoverVisual
                      visual={item.visual}
                      sizes="144px"
                      className="h-[104px] w-[104px] shrink-0 rounded-lg sm:h-[132px] sm:w-[132px] lg:h-[144px] lg:w-[144px]"
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        className={
                          inPlanning
                            ? 'font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#7A7A85] sm:text-[1.0625rem]'
                            : 'font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]'
                        }
                      >
                        {item.title}
                      </h3>
                      <EditorialMeta
                        category={item.category}
                        date={item.date}
                        inPlanning={inPlanning}
                        className="mt-2.5"
                      />
                    </div>
                  </CardSurfaceLink>
                </article>
              );
            })}
          </div>
        </section>

        {/* Band 3: Stories (3-column editorial documentary portraits) */}
        <section aria-label={storiesHeader.title} data-testid="band-stories">
          <SectionHeader header={storiesHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3 lg:mt-8 lg:gap-x-6">
            {stories.map((item) => {
              const inPlanning = isRouteInPlanning(item.href);
              return (
                <article key={item.id}>
                  <CardSurfaceLink href={item.href} className="block">
                    <EditorialCoverVisual
                      visual={item.visual}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 32vw, 100vw"
                      className="aspect-[4/5] w-full rounded-lg"
                    />
                    <h3
                      className={
                        inPlanning
                          ? 'mt-4 font-sans text-[1rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#7A7A85] sm:text-[1.0625rem]'
                          : 'mt-4 font-sans text-[1rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]'
                      }
                    >
                      {item.title}
                    </h3>
                    <EditorialMeta
                      category={item.category}
                      date={item.date}
                      inPlanning={inPlanning}
                      className="mt-2.5"
                    />
                  </CardSurfaceLink>
                </article>
              );
            })}
          </div>
        </section>

        {/* Band 4: Latest Research (4-column square visual grid) */}
        <section
          aria-label={latestResearchHeader.title}
          data-testid="band-latest-research"
        >
          <SectionHeader header={latestResearchHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-x-5">
            {latestResearch.map((item) => {
              const inPlanning = isRouteInPlanning(item.href);
              return (
                <article key={item.id}>
                  <CardSurfaceLink href={item.href} className="block">
                    <EditorialCoverVisual
                      visual={item.visual}
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                      className="aspect-square w-full rounded-lg"
                    />
                    <h3
                      className={
                        inPlanning
                          ? 'mt-4 font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#7A7A85] sm:text-[1.0625rem]'
                          : 'mt-4 font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]'
                      }
                    >
                      {item.title}
                    </h3>
                    <EditorialMeta
                      category={item.category}
                      date={item.date}
                      inPlanning={inPlanning}
                      className="mt-2.5"
                    />
                  </CardSurfaceLink>
                </article>
              );
            })}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
