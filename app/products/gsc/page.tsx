import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { GscHeroNebula } from '@/components/gsc/GscHeroNebula';
import { GscShowcaseShell } from '@/components/gsc/GscShowcaseShell';

export const metadata: Metadata = {
  title: 'GSC — Global Shared Context',
  description:
    'Global Shared Context (GSC) is CHORD AI’s standalone addressable, versioned memory protocol that compounds human and agent understanding across sessions, projects, and organizations.',
};

export default function GscProductPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-black text-white">
      <GlobalTopbar
        variant="dark"
        actionLink={{ label: 'GitHub', href: '/developers/open-source' }}
      />
      <main id="main-content" className="flex-1">
        <GscHeroNebula />
        <GscShowcaseShell />
      </main>
      <Footer surface="dark" />
    </div>
  );
}
