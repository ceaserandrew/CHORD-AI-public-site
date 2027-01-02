import type { Metadata } from 'next';
import { buildPageMetadata, buildResearchSubpageGraph } from '@/lib/seo';
import { RESEARCH_AREA_DIRECTORY_CARDS } from '@/lib/researchPortal';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchEmblemHeader } from '@/components/research/ResearchEmblemHeader';
import { ResearchReportsArchiveClient } from '@/components/research/ResearchReportsArchiveClient';
import { ResearchDirectoryGrid } from '@/components/research/ResearchDirectoryGrid';

export const metadata: Metadata = buildPageMetadata({
  title: 'Technical Reports — CHORD AI Lab',
  description:
    'Browse, filter, and preview CHORD AI Lab’s forthcoming 02026 technical reports (CHORD-TR-01 through CHORD-TR-06) with structured citation exports.',
  pathname: '/research/reports',
  useDefaultOgImage: true,
});

export default function ResearchReportsPage() {
  const graph = buildResearchSubpageGraph({
    pathname: '/research/reports',
    name: 'CHORD AI Lab — Technical Reports',
    description:
      'Filterable archive of forthcoming technical reports and monographs from CHORD AI Lab.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Research', path: '/research' },
      { name: 'Technical Reports', path: '/research/reports' },
    ],
  });

  const areaCards = RESEARCH_AREA_DIRECTORY_CARDS.filter(
    (card) => card.id !== 'technical-reports'
  );

  return (
    <div data-testid="research-reports-page" className="bg-white text-[#111315]">
      <JsonLdScript id="chord-research-reports-jsonld" data={graph} />
      <ResearchSubHeader />
      <ResearchEmblemHeader
        icon="book-open"
        metaNote="CHORD-TR-01–06 · 02026"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Research', href: '/research' },
          { label: 'Technical Reports' },
        ]}
        title="Technical reports"
        paragraphs={[
          'CHORD AI Lab publishes working papers, system architecture reports, and empirical evaluations across our four core tracks. Every report entry below reflects its honest publication status within our forthcoming 02026 series.',
          'Filter by research domain or search by keyword and accession code to inspect full abstracts, planned verification scope, connected systems, and ready-to-copy BibTeX citation records.',
        ]}
      />
      <ResearchReportsArchiveClient />
      <ResearchDirectoryGrid
        heading="Explore research domains"
        subcopy="Inspect the underlying hypotheses and open questions behind each report series."
        cards={areaCards}
        actionHref="/research/areas"
        actionLabel="All research areas"
        sectionTestId="research-reports-domains"
      />
    </div>
  );
}
