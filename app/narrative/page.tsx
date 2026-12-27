import type { Metadata } from 'next';
import { Suspense } from 'react';
import { IntroLayout } from '@/components/intro/IntroLayout';

export const metadata: Metadata = {
  title: 'Narrative Onboarding',
  description:
    'Explore the twelve visual worlds behind CHORD AI—from glazed mosaic tiles and natural fractals to Thylas, GSC, WAM, and Rym.',
};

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
