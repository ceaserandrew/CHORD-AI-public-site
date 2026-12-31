import type { Metadata } from 'next';
import { buildPageMetadata, buildThylasDownloadPageGraph } from '@/lib/seo';
import { THYLAS_DOWNLOAD_FAQS, getThylasWebAppUrl } from '@/lib/thylasDownloadData';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { ThylasDownloadExperience } from '@/components/thylas/ThylasDownloadExperience';

export const metadata: Metadata = buildPageMetadata({
  title: 'Download Thylas for Desktop (macOS & Windows)',
  description:
    'Download Thylas Desktop for macOS (Apple Silicon & Intel) and Windows, verify SHA-256 release digests, or launch the Thylas Web App directly.',
  pathname: '/products/thylas/download',
  keywords: [
    'Thylas download',
    'Thylas Desktop',
    'Thylas macOS',
    'Thylas Apple Silicon',
    'Thylas Windows',
    'Thylas Web App',
    'CHORD AI',
  ],
});

export default function ThylasDownloadPage() {
  const webAppUrl = getThylasWebAppUrl();
  const downloadGraph = buildThylasDownloadPageGraph(THYLAS_DOWNLOAD_FAQS);

  return (
    <div className="flex min-h-dvh flex-col bg-[#050506] text-[#F5F5F4]">
      <JsonLdScript id="chord-thylas-download-jsonld" data={downloadGraph} />
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Use Web App', href: webAppUrl, external: true }}
      />
      <main id="main-content" className="flex-1">
        <ThylasDownloadExperience webAppUrl={webAppUrl} />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
