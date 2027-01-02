import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildPageMetadata, buildResearchSubpageGraph } from '@/lib/seo';
import {
  getAllResearchAreaSlugs,
  getPublicationsByArea,
  getRelatedDirectoryCardsForArea,
  getResearchAreaBySlug,
  mapPublicationToRow,
} from '@/lib/researchPortal';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchEmblemHeader } from '@/components/research/ResearchEmblemHeader';
import { ResearchPublicationList } from '@/components/research/ResearchPublicationList';
import { ResearchDirectoryGrid } from '@/components/research/ResearchDirectoryGrid';

interface AreaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllResearchAreaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: AreaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getResearchAreaBySlug(slug);
  if (!area) {
    return { title: 'Research Area Not Found', robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    title: `${area.shortLabel} — CHORD AI Research`,
    description: area.introParagraphs[0],
    pathname: `/research/areas/${area.slug}`,
    useDefaultOgImage: true,
  });
}

export default async function ResearchAreaDetailPage({ params }: AreaDetailPageProps) {
  const { slug } = await params;
  const area = getResearchAreaBySlug(slug);
  if (!area) {
    notFound();
  }

  const areaRows = getPublicationsByArea(area.slug).map(mapPublicationToRow);
  const relatedCards = getRelatedDirectoryCardsForArea(area.slug);
  const graph = buildResearchSubpageGraph({
    pathname: `/research/areas/${area.slug}`,
    name: `${area.title} — CHORD AI Lab`,
    description: area.introParagraphs[0],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Research', path: '/research' },
      { name: 'Research Areas', path: '/research/areas' },
      { name: area.shortLabel, path: `/research/areas/${area.slug}` },
    ],
  });

  return (
    <div
      data-testid={`research-area-detail-${area.slug}`}
      className="bg-white text-[#111315]"
    >
      <JsonLdScript id={`chord-research-area-${area.slug}-jsonld`} data={graph} />
      <ResearchSubHeader />
      <ResearchEmblemHeader
        icon={area.icon}
        metaNote={`Track ${area.index} · CHORD AI Lab`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Research', href: '/research' },
          { label: 'Research Areas', href: '/research/areas' },
          { label: area.shortLabel },
        ]}
        title={area.title}
        paragraphs={area.introParagraphs}
      />

      {/* Core Open Questions & Methodology (Asymmetric 3/9 Editorial Rhythm) */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="font-sans text-[clamp(1.65rem,2.6vw,2.15rem)] leading-[1.15] font-normal tracking-[-0.025em] text-[#111315]">
                Core questions
              </h2>
              <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
                {area.methodology}
              </p>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB] lg:col-span-9">
              {area.coreQuestions.map((question, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-5 py-5 sm:py-6"
                >
                  <span className="mt-1 shrink-0 font-mono text-[12px] text-[#71717A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="font-sans text-[16px] leading-[1.6] text-[#111315] sm:text-[17px]">
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ResearchPublicationList
        heading="Recent Publications"
        subcopy={`Forthcoming technical reports in the ${area.shortLabel} track.`}
        rows={areaRows}
        seeMoreHref="/research/reports"
        seeMoreLabel="See More"
        sectionTestId={`research-area-publications-${area.slug}`}
      />

      <ResearchDirectoryGrid
        heading="Related research areas"
        subcopy="Continue exploring neighboring CHORD AI Lab domains and independent systems."
        cards={relatedCards}
        actionHref="/research/areas"
        actionLabel="All research areas"
        sectionTestId={`research-area-related-${area.slug}`}
      />
    </div>
  );
}
