import type { Metadata } from 'next';
import { buildPageMetadata, buildThylasPageGraph } from '@/lib/seo';
import { THYLAS_FAQS } from '@/lib/geoContent';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { ThylasProductExperience } from '@/components/thylas/ThylasProductExperience';

export const metadata: Metadata = buildPageMetadata({
  title: 'Thylas — Structured AI Workspace',
  description:
    'Explore Thylas, CHORD AI’s standalone structured AI workspace for long-horizon research, evidence whiteboards, background processes, and coworkers.',
  pathname: '/products/thylas',
  keywords: [
    'Thylas',
    'CHORD AI',
    'AI workspace',
    'research workspace',
    'evidence whiteboard',
    'review-gated AI coworkers',
  ],
});

export default function ThylasProductPage() {
  const thylasGraph = buildThylasPageGraph(THYLAS_FAQS);

  return (
    <div className="flex min-h-dvh flex-col bg-[#050506] text-[#F5F5F4]">
      <JsonLdScript id="chord-thylas-jsonld" data={thylasGraph} />
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Download Thylas', href: '/products/thylas/download' }}
      />
      <main id="main-content" className="flex-1">
        <ThylasProductExperience />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
