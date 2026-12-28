import { BusinessHeroSection } from './BusinessHeroSection';
import { BusinessPartnersAndLatest } from './BusinessPartnersAndLatest';
import { BusinessTeamAccordion } from './BusinessTeamAccordion';
import { BusinessPlatformShowcase } from './BusinessPlatformShowcase';
import { BusinessExploreAndCta } from './BusinessExploreAndCta';

export function BusinessPageView() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <BusinessHeroSection />
      <BusinessPartnersAndLatest />
      <BusinessTeamAccordion />
      <BusinessPlatformShowcase />
      <BusinessExploreAndCta />
    </div>
  );
}
