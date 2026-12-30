import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { InPlanningView } from '@/components/editorial/InPlanningView';

export const metadata: Metadata = buildPageMetadata({
  title: 'Company — In Planning',
  description:
    'CHORD AI institutional pages are currently in active planning. Explore Founder Team openings on Careers or read our manifesto on the homepage.',
  pathname: '/company',
  noIndex: true,
  useDefaultOgImage: true,
});

export default function CompanyPage() {
  return (
    <InPlanningView
      sectionLabel="Company"
      title="Company Overview"
      description="Institutional briefings for CHORD AI Lab and CHORD AI Group are currently in planning. Visit Careers to explore Founder Team openings."
    />
  );
}
