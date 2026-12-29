import type { Metadata } from 'next';
import { InPlanningView } from '@/components/editorial/InPlanningView';

export const metadata: Metadata = {
  title: 'Developers — In Planning',
  description:
    'CHORD AI developer documentation, API references, and open-source guides are currently in active planning.',
};

export default function DevelopersPage() {
  return (
    <InPlanningView
      sectionLabel="Developers"
      title="Developer Platform"
      description="Documentation, SDK references, and onboarding guides for building on GSC and CHORD agent infrastructure are currently in preparation."
    />
  );
}
