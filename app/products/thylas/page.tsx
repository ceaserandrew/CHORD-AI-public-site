import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { ThylasProductExperience } from '@/components/thylas/ThylasProductExperience';

export const metadata: Metadata = {
  title: 'Thylas — Products',
  description:
    'Thylas is CHORD AI’s next-generation structured AI workspace for long-horizon research, evidence whiteboards, background processes, and review-gated coworkers.',
};

export default function ThylasProductPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#050506] text-[#F5F5F4]">
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Explore workspace', href: '#capabilities' }}
      />
      <main id="main-content" className="flex-1">
        <ThylasProductExperience />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
