import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildPageMetadata } from '@/lib/seo';
import { IntroLayout } from '@/components/intro/IntroLayout';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive Visual Narrative',
  description:
    'Experience CHORD AI’s twelve-scene interactive 3D narrative exploring organic kinetic patterns, natural fractals, and human–agent intelligence.',
  pathname: '/narrative',
  useDefaultOgImage: true,
});

export default function NarrativePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#FAF6EE] text-[#161513]" />
      }
    >
      <IntroLayout />
    </Suspense>
  );
}
