import type { Metadata } from 'next';
import { buildCareersPageGraph, buildPageMetadata } from '@/lib/seo';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { CareersHero } from '@/components/careers/CareersHero';
import { CareersMissionSection } from '@/components/careers/CareersMissionSection';
import { CareersCultureSection } from '@/components/careers/CareersCultureSection';
import { OpenRolesDirectory } from '@/components/careers/OpenRolesDirectory';

export const metadata: Metadata = buildPageMetadata({
  title: 'Founder Team Careers & Open Roles',
  description:
    'Join the CHORD AI Founder Team across Remote and Chengdu roles in our pre-salary founding equity pool stage. Apply directly to build from first principles.',
  pathname: '/company/careers',
  keywords: [
    'CHORD AI careers',
    'AI founder team jobs',
    'remote AI research jobs',
    'Chengdu AI roles',
  ],
});

export default function CareersPage() {
  const careersGraph = buildCareersPageGraph();

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0D0D0D]">
      <JsonLdScript id="chord-careers-jsonld" data={careersGraph} />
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
