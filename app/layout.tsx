import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'CHORD AI',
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

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
