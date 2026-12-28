import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { GscHeroStrata } from '@/components/gsc/GscHeroStrata';
import { GscShowcaseShell } from '@/components/gsc/GscShowcaseShell';

export const metadata: Metadata = {
  title: 'GSC — Global Shared Context',
  description:
    'Global Shared Context (GSC) is CHORD AI’s addressable, versioned memory protocol that compounds human and agent understanding across sessions, projects, and organizations.',
};

export default function GscProductPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-black text-white">
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'Build with GSC', href: '/developers/quickstart' }}
      />
      <main id="main-content" className="flex-1">
        <GscHeroStrata />
        <GscShowcaseShell />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
