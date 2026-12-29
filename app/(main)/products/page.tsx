import type { Metadata } from 'next';
import { InPlanningView } from '@/components/editorial/InPlanningView';

export const metadata: Metadata = {
  title: 'Products — In Planning',
  description:
    'The unified CHORD AI Products directory is currently in planning. Explore Thylas and GSC directly today.',
};

export default function ProductsPage() {
  return (
    <InPlanningView
      sectionLabel="Products"
      title="Products Directory"
      description="While our unified product index is in planning alongside Rym and WAM, you can explore our live systems Thylas and GSC below."
    />
  );
}
