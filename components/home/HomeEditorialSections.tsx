import Link from 'next/link';
import { HOME_SHOWCASE_DATA, type HomeShowcaseSectionHeader } from '@/lib/homeShowcase';
import { PageContainer } from '@/components/layout/PageContainer';
import { EditorialCoverVisual } from '@/components/home/EditorialCoverVisual';

function SectionHeader({ header }: { header: HomeShowcaseSectionHeader }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="font-sans text-[1.375rem] font-medium leading-[1.2] tracking-[-0.022em] text-[#0D0D0D] sm:text-[1.5rem]">
        {header.title}
      </h2>
      <Link
        href={header.actionHref}
        className="font-sans text-[13px] font-medium text-[#0D0D0D] transition-opacity duration-150 hover:opacity-65 whitespace-nowrap shrink-0"
      >
        {header.actionLabel}
      </Link>
    </div>
  );
}

function EditorialMeta({
  category,
  date,
  className = 'mt-2.5',
}: {
  category: string;
  date: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] leading-snug ${className}`}
    >
      <span className="font-medium text-[#0D0D0D]">{category}</span>
      <time className="tabular-nums text-[#6E6E73]">{date}</time>
    </div>
  );
}

/**
 * Four-band pure-white contemporary gallery showcase beneath the Act 01 3D Mosaic Hero:
 * 1. Asymmetric Featured Editorial Split (8:4)
 * 2. Latest News (2x3 horizontal square-thumbnail grid)
 * 3. Stories (3-column 4:5 editorial documentary portraits)
 * 4. Latest Research (4-column 1:1 square visual grid)
 */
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

  return (
    <div
      id="overview"
      className="relative z-20 bg-white font-sans text-[#0D0D0D] pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <PageContainer width="wide" className="space-y-20 sm:space-y-24 lg:space-y-28">
        {/* Band 1: Asymmetric Featured Split (8 cols left + 4 cols right) */}
        <section aria-label="Featured releases" data-testid="band-featured">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-7">
            <article className="lg:col-span-8">
              <Link href={featuredLead.href} className="group block">
                <EditorialCoverVisual
                  visual={featuredLead.visual}
                  sizes="(min-width: 1024px) 64vw, 100vw"
                  priority
                  className="aspect-[4/3] w-full rounded-xl ring-1 ring-black/[0.06]"
                />
                <h2 className="mt-5 font-sans text-[1.75rem] font-medium leading-[1.15] tracking-[-0.028em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[2.25rem] [text-wrap:balance]">
                  {featuredLead.title}
                </h2>
                <EditorialMeta
                  category={featuredLead.category}
                  date={featuredLead.date}
                  className="mt-3"
                />
              </Link>
            </article>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-7">
              {featuredSecondary.map((item, idx) => (
                <article key={item.id}>
                  <Link href={item.href} className="group block">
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
                    <h3 className="mt-3.5 font-sans text-[1rem] font-medium leading-[1.3] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]">
                      {item.title}
                    </h3>
                    <EditorialMeta
                      category={item.category}
                      date={item.date}
                      className="mt-2"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 2: Latest News (2 columns x 3 rows horizontal square thumbnails) */}
        <section aria-label={latestNewsHeader.title} data-testid="band-latest-news">
          <SectionHeader header={latestNewsHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2 lg:mt-8 lg:gap-x-14 lg:gap-y-7">
            {latestNews.map((item) => (
              <article key={item.id}>
                <Link
                  href={item.href}
                  className="group flex items-center gap-5 sm:gap-6"
                >
                  <EditorialCoverVisual
                    visual={item.visual}
                    sizes="144px"
                    className="h-[104px] w-[104px] shrink-0 rounded-lg sm:h-[132px] sm:w-[132px] lg:h-[144px] lg:w-[144px]"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]">
                      {item.title}
                    </h3>
                    <EditorialMeta
                      category={item.category}
                      date={item.date}
                      className="mt-2.5"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Band 3: Stories (3-column editorial documentary portraits) */}
        <section aria-label={storiesHeader.title} data-testid="band-stories">
          <SectionHeader header={storiesHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3 lg:mt-8 lg:gap-x-6">
            {stories.map((item) => (
              <article key={item.id}>
                <Link href={item.href} className="group block">
                  <EditorialCoverVisual
                    visual={item.visual}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 32vw, 100vw"
                    className="aspect-[4/5] w-full rounded-lg"
                  />
                  <h3 className="mt-4 font-sans text-[1rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]">
                    {item.title}
                  </h3>
                  <EditorialMeta
                    category={item.category}
                    date={item.date}
                    className="mt-2.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Band 4: Latest Research (4-column square visual grid) */}
        <section
          aria-label={latestResearchHeader.title}
          data-testid="band-latest-research"
        >
          <SectionHeader header={latestResearchHeader} />
          <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-x-5">
            {latestResearch.map((item) => (
              <article key={item.id}>
                <Link href={item.href} className="group block">
                  <EditorialCoverVisual
                    visual={item.visual}
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                    className="aspect-square w-full rounded-lg"
                  />
                  <h3 className="mt-4 font-sans text-[0.975rem] font-medium leading-[1.35] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.0625rem]">
                    {item.title}
                  </h3>
                  <EditorialMeta
                    category={item.category}
                    date={item.date}
                    className="mt-2.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
