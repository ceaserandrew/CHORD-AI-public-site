import type { Metadata } from 'next';
import { buildPageMetadata, buildResearchPageGraph } from '@/lib/seo';
import {
  RESEARCH_AREA_DIRECTORY_CARDS,
  RESEARCH_OVERVIEW_QUOTE,
  RESEARCH_PUBLICATIONS,
  mapPublicationToRow,
} from '@/lib/researchPortal';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchLandingHeroAndStage } from '@/components/research/ResearchLandingHeroAndStage';
import { ResearchPublicationList } from '@/components/research/ResearchPublicationList';
import { ResearchDirectoryGrid } from '@/components/research/ResearchDirectoryGrid';
import { ResearchEditorialQuoteCard } from '@/components/research/ResearchEditorialQuoteCard';

export const metadata: Metadata = buildPageMetadata({
  title: 'Research Overview & Lab Tracks',
  description:
    'Explore CHORD AI Lab’s foundational research across agent frameworks, internal mechanisms of LLMs and world models, HCI, and meta-cognition.',
  pathname: '/research',
  keywords: [
    'CHORD AI Lab',
    'AI research',
    'agent frameworks',
    'world models',
    'meta-cognition',
    'human-computer interaction',
  ],
});

export default function ResearchPage() {
  const researchGraph = buildResearchPageGraph();
  const recentRows = RESEARCH_PUBLICATIONS.slice(0, 4).map(mapPublicationToRow);

  return (
    <div data-testid="research-overview-page" className="bg-white text-[#111315]">
      <JsonLdScript id="chord-research-jsonld" data={researchGraph} />
      <ResearchSubHeader />
      <ResearchLandingHeroAndStage />
      <ResearchPublicationList
        heading="Recent Publications"
        subcopy="Forthcoming technical reports and working papers from CHORD AI Lab’s 02026 research series."
        rows={recentRows}
        seeMoreHref="/research/reports"
        seeMoreLabel="See More"
        sectionTestId="research-overview-publications"
      />
      <ResearchDirectoryGrid
        heading="Some of our research areas"
        subcopy="Four core domains uniting fundamental scientific inquiry with independent system architecture."
        cards={RESEARCH_AREA_DIRECTORY_CARDS}
        actionHref="/research/areas"
        actionLabel="View all areas"
        sectionTestId="research-overview-areas"
      />
      <ResearchEditorialQuoteCard quote={RESEARCH_OVERVIEW_QUOTE} />
    </div>
  );
}
