import type { Metadata } from 'next';
import { buildGscPageGraph, buildPageMetadata } from '@/lib/seo';
import { GSC_FAQS } from '@/lib/geoContent';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { GscLaunchPageClient } from '@/components/gsc/GscLaunchPageClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Introducing Global Shared Context (GSC)',
  description:
    'Discover Global Shared Context (GSC), CHORD AI’s standalone addressable memory protocol with gsc:// URIs, version lineage, and optimistic concurrency.',
  pathname: '/products/gsc',
  keywords: [
    'Global Shared Context',
    'GSC',
    'CHORD AI',
    'AI memory protocol',
    'shared context infrastructure',
    'multi-agent memory',
  ],
});

export default function GscProductPage() {
  const gscGraph = buildGscPageGraph(GSC_FAQS);

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0D0D0D]">
      <JsonLdScript id="chord-gsc-jsonld" data={gscGraph} />
      <GlobalTopbar
        variant="white"
        actionLink={{ label: 'GitHub', href: '/developers/open-source' }}
      />
      <main id="main-content" className="flex-1">
        <GscLaunchPageClient />
      </main>
      <Footer surface="white" />
    </div>
  );
}
