import type { Metadata } from 'next';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { CareersHero } from '@/components/careers/CareersHero';
import { CareersMissionSection } from '@/components/careers/CareersMissionSection';
import { CareersCultureSection } from '@/components/careers/CareersCultureSection';
import { OpenRolesDirectory } from '@/components/careers/OpenRolesDirectory';

export const metadata: Metadata = {
  title: 'Founder Team Careers',
  description:
    'Join the CHORD AI Founder Team across Remote and Chengdu roles. Pre-salary founding equity pool stage with direct applications routed to zhaoceaser@gmail.com.',
};

export default function CareersPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0D0D0D]">
      <GlobalTopbar variant="navy" />
      <main id="main-content" className="flex-1">
        <CareersHero />
        <CareersMissionSection />
        <CareersCultureSection />
        <OpenRolesDirectory />
      </main>
      <Footer surface="white" />
    </div>
  );
}
