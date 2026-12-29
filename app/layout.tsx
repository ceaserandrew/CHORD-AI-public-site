import type { Metadata } from 'next';
import {
  GOOGLE_FONTS_STYLESHEET_URL,
  fontVariableClasses,
} from '@/lib/fonts';
import { SharedNarrativeStageProvider } from '@/components/intro/SharedNarrativeStageProvider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CHORD AI',
    template: '%s — CHORD AI',
  },
  description:
    'Official website for CHORD AI — an immersive Organic Kinetic Systems opening experience paired with a minimalist AI research editorial platform.',
  openGraph: {
    title: 'CHORD AI',
    description:
      'Official website for CHORD AI — an immersive Organic Kinetic Systems opening experience paired with a minimalist AI research editorial platform.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CHORD AI',
    description:
      'Official website for CHORD AI — an immersive Organic Kinetic Systems opening experience paired with a minimalist AI research editorial platform.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
      </head>
      <body suppressHydrationWarning className="font-sans antialiased selection:bg-[#1f3a52]/15 selection:text-[#161513]">
        <SharedNarrativeStageProvider>{children}</SharedNarrativeStageProvider>
      </body>
    </html>
  );
}
