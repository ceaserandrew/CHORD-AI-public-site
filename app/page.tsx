import { GlobalTopbar } from '@/components/layout/GlobalTopbar';
import { Footer } from '@/components/layout/Footer';
import { HomeHeroMosaic } from '@/components/home/HomeHeroMosaic';
import { HomeEditorialSections } from '@/components/home/HomeEditorialSections';

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <GlobalTopbar variant="overlay" />
      <main id="main-content" className="flex-1">
        <HomeHeroMosaic />
        <HomeEditorialSections />
      </main>
      <Footer />
    </div>
  );
}
