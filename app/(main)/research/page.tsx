import type { Metadata } from 'next';
import { InPlanningView } from '@/components/editorial/InPlanningView';

export const metadata: Metadata = {
  title: 'Research — In Planning',
  description:
    'CHORD AI Research overview is currently in active planning. Explore our live flagship surfaces including Thylas, GSC, Business, and Careers.',
};

export default function ResearchPage() {
  return (
    <InPlanningView
      sectionLabel="Research"
      title="Research Overview"
      description="Our research threads across agent frameworks, internal mechanisms of LLMs and world models, human–computer interaction, and meta-cognition frameworks will be published here."
    />
  );
}
