import type { Metadata } from 'next';
import {
  GOOGLE_FONTS_STYLESHEET_URL,
  fontVariableClasses,
} from '@/lib/fonts';
import {
  ROOT_SEO_DESCRIPTION,
  ROOT_SEO_TITLE,
  SITE_NAME,
  buildRootEntityGraph,
  resolveSiteUrl,
} from '@/lib/seo';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SharedNarrativeStageProvider } from '@/components/intro/SharedNarrativeStageProvider';
import './globals.css';

export function generateMetadata(): Metadata {
  const siteUrl = resolveSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: ROOT_SEO_TITLE,
      template: `%s — ${SITE_NAME}`,
    },
    description: ROOT_SEO_DESCRIPTION,
    applicationName: SITE_NAME,
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: ROOT_SEO_TITLE,
      description: ROOT_SEO_DESCRIPTION,
      url: '/',
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: ROOT_SEO_TITLE,
      description: ROOT_SEO_DESCRIPTION,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const rootGraph = buildRootEntityGraph();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={fontVariableClasses || undefined}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_STYLESHEET_URL} />
        <link
          rel="alternate"
          type="text/plain"
          title="CHORD AI LLMs Directory"
          href="/llms.txt"
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased selection:bg-[#1f3a52]/15 selection:text-[#161513]">
        <JsonLdScript id="chord-root-jsonld" data={rootGraph} />
        <SharedNarrativeStageProvider>{children}</SharedNarrativeStageProvider>
      </body>
    </html>
  );
}
