import type { Metadata } from 'next';
import { buildPageMetadata, buildResearchPageGraph } from '@/lib/seo';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchHeroManifesto } from '@/components/research/ResearchHeroManifesto';
import { ResearchDomainsSection } from '@/components/research/ResearchDomainsSection';
import { ResearchMonographsSection } from '@/components/research/ResearchMonographsSection';
import { ForthcomingReportsSection } from '@/components/research/ForthcomingReportsSection';
import { ResearchCollaborationSection } from '@/components/research/ResearchCollaborationSection';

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

  return (
    <div data-testid="research-overview-page" className="bg-white text-[#0A0A0A]">
      <JsonLdScript id="chord-research-jsonld" data={researchGraph} />
      <ResearchSubHeader />
      <ResearchHeroManifesto />
      <ResearchDomainsSection />
      <ResearchMonographsSection />
      <ForthcomingReportsSection />
      <ResearchCollaborationSection />
    </div>
  );
}
