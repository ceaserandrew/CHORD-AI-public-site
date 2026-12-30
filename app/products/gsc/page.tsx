import type { Metadata } from 'next';
import { buildGscPageGraph, buildPageMetadata } from '@/lib/seo';
import { GSC_FAQS } from '@/lib/geoContent';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { GscHeroNebula } from '@/components/gsc/GscHeroNebula';
import { GscShowcaseShell } from '@/components/gsc/GscShowcaseShell';

export const metadata: Metadata = buildPageMetadata({
  title: 'GSC — Global Shared Context Protocol',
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
    <div className="flex min-h-dvh flex-col bg-black text-white">
      <JsonLdScript id="chord-gsc-jsonld" data={gscGraph} />
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'GitHub', href: '/developers/open-source' }}
      />
      <main id="main-content" className="flex-1">
        <GscHeroNebula />
        <GscShowcaseShell />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
