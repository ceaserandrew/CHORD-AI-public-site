import type { Metadata } from 'next';
import { InPlanningView } from '@/components/editorial/InPlanningView';

export const metadata: Metadata = {
  title: 'Company — In Planning',
  description:
    'CHORD AI institutional pages are currently in active planning. Explore Founder Team openings on Careers or read our manifesto on the homepage.',
};

export default function CompanyPage() {
  return (
    <InPlanningView
      sectionLabel="Company"
      title="Company Overview"
      description="Institutional briefings for CHORD AI Lab and CHORD AI Group are currently in planning. Visit Careers to explore Founder Team openings."
    />
  );
}
