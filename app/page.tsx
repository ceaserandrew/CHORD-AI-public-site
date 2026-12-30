import type { Metadata } from 'next';
import {
  ROOT_SEO_DESCRIPTION,
  ROOT_SEO_TITLE,
  buildHomePageGraph,
  buildPageMetadata,
} from '@/lib/seo';
import { HOME_FAQS } from '@/lib/geoContent';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { HomeHeroMosaic } from '@/components/home/HomeHeroMosaic';
import { HomeEditorialSections } from '@/components/home/HomeEditorialSections';

export const metadata: Metadata = buildPageMetadata({
  title: ROOT_SEO_TITLE,
  description: ROOT_SEO_DESCRIPTION,
  pathname: '/',
  absoluteTitle: true,
  keywords: [
    'CHORD AI',
    'CHORD AI Lab',
    'Thylas',
    'Global Shared Context',
    'GSC',
    'AI research',
    'agent frameworks',
  ],
});

export default function HomePage() {
  const homeGraph = buildHomePageGraph(HOME_FAQS);

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF6EE] text-[#0D0D0D]">
      <JsonLdScript id="chord-home-jsonld" data={homeGraph} />
      <GlobalTopbar variant="overlay" />
      <main id="main-content" className="flex-1">
        <HomeHeroMosaic />
        <HomeEditorialSections />
      </main>
      <Footer surface="white" />
    </div>
  );
}
