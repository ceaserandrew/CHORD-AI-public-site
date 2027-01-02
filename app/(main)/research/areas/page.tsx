import type { Metadata } from 'next';
import { buildPageMetadata, buildResearchSubpageGraph } from '@/lib/seo';
import {
  RESEARCH_AREA_DIRECTORY_CARDS,
  RESEARCH_OVERVIEW_QUOTE,
  RESEARCH_PUBLICATIONS,
  mapPublicationToRow,
} from '@/lib/researchPortal';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchEmblemHeader } from '@/components/research/ResearchEmblemHeader';
import { ResearchDirectoryGrid } from '@/components/research/ResearchDirectoryGrid';
import { ResearchPublicationList } from '@/components/research/ResearchPublicationList';
import { ResearchEditorialQuoteCard } from '@/components/research/ResearchEditorialQuoteCard';

export const metadata: Metadata = buildPageMetadata({
  title: 'Research Areas — CHORD AI Lab',
  description:
    'Explore CHORD AI Lab’s four core research areas: Agent Frameworks, Internal Mechanisms of LLMs & World Models, HCI Innovation, and Meta-Cognition.',
  pathname: '/research/areas',
  useDefaultOgImage: true,
});

export default function ResearchAreasPage() {
  const graph = buildResearchSubpageGraph({
    pathname: '/research/areas',
    name: 'CHORD AI Lab — Research Areas',
    description:
      'Directory of CHORD AI Lab research tracks spanning multi-agent orchestration, LLM mechanisms, HCI innovation, and meta-cognition.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Research', path: '/research' },
      { name: 'Research Areas', path: '/research/areas' },
    ],
  });

  const featuredRows = RESEARCH_PUBLICATIONS.slice(0, 4).map(mapPublicationToRow);

  return (
    <div data-testid="research-areas-page" className="bg-white text-[#111315]">
      <JsonLdScript id="chord-research-areas-jsonld" data={graph} />
      <ResearchSubHeader />
      <ResearchEmblemHeader
        icon="grid"
        metaNote="04 Core Domains · 02026"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Research', href: '/research' },
          { label: 'Research Areas' },
        ]}
        title="Research areas"
        paragraphs={[
          'CHORD AI Lab organizes its scientific agenda around four tightly connected domains: multi-agent collaboration frameworks, internal mechanisms of language and world models, human–computer interaction innovation, and meta-cognition.',
          'Each domain maintains its own core hypotheses, empirical evaluation protocols, and forthcoming technical reports while staying grounded in real engineering friction across independent systems.',
        ]}
      />
      <ResearchDirectoryGrid
        heading="Explore our domains"
        subcopy="Select a research track to examine its open questions, methodology, and forthcoming publications."
        cards={RESEARCH_AREA_DIRECTORY_CARDS}
        sectionTestId="research-areas-directory"
      />
      <ResearchPublicationList
        heading="Recent Publications"
        subcopy="Selected forthcoming monographs spanning all four CHORD AI Lab tracks."
        rows={featuredRows}
        seeMoreHref="/research/reports"
        seeMoreLabel="See More"
        sectionTestId="research-areas-publications"
      />
      <ResearchEditorialQuoteCard quote={RESEARCH_OVERVIEW_QUOTE} />
    </div>
  );
}
