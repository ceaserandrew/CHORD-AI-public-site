import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { ThylasHeroNebula } from '@/components/thylas/ThylasHeroNebula';
import { ThylasShowcaseShell } from '@/components/thylas/ThylasShowcaseShell';

export const metadata: Metadata = {
  title: 'Thylas — Products',
  description:
    'Thylas is CHORD AI’s structured AI dialogue and agent work system where humans and coworkers share persistent context, verify state, and turn ambiguity into durable artifacts.',
};

export default function ThylasProductPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-black text-white">
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Try Thylas', href: '/developers/quickstart' }}
      />
      <main id="main-content" className="flex-1">
        <ThylasHeroNebula />
        <ThylasShowcaseShell />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
