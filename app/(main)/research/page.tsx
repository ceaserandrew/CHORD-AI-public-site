import type { Metadata } from 'next';
import { ResearchSubHeader } from '@/components/research/ResearchSubHeader';
import { ResearchHeroManifesto } from '@/components/research/ResearchHeroManifesto';
import { ResearchDomainsSection } from '@/components/research/ResearchDomainsSection';
import { ForthcomingReportsSection } from '@/components/research/ForthcomingReportsSection';
import { ResearchCollaborationSection } from '@/components/research/ResearchCollaborationSection';

export const metadata: Metadata = {
  title: 'Research Overview',
  description:
    'CHORD AI Lab — foundational research across agent frameworks, internal mechanisms of LLMs and world models, human–computer interaction, and meta-cognition frameworks.',
};

export default function ResearchPage() {
  return (
    <div data-testid="research-overview-page" className="bg-[#FAF9F6] text-[#0D0D0D]">
      <ResearchSubHeader />
      <ResearchHeroManifesto />
      <ResearchDomainsSection />
      <ForthcomingReportsSection />
      <ResearchCollaborationSection />
    </div>
  );
}
