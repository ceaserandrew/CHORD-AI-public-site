import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { ThylasProductExperience } from '@/components/thylas/ThylasProductExperience';

export const metadata: Metadata = {
  title: 'Thylas — Products',
  description:
    'Thylas is CHORD AI’s structured AI workspace where threads, evidence whiteboards, reading notes, background runs, and GSC-governed coworkers converge.',
};

export default function ThylasProductPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#070709] text-[#F5F5F4]">
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Explore GSC', href: '/products/gsc' }}
      />
      <main id="main-content" className="flex-1">
        <ThylasProductExperience />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
