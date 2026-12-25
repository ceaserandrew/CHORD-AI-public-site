import { Suspense } from 'react';
import { IntroLayout } from '@/components/intro/IntroLayout';

export default function IntroPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-intro-obsidian text-intro-ivory" />
      }
    >
      <IntroLayout />
    </Suspense>
  );
}
