import { GlobalTopbar } from './GlobalTopbar';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <GlobalTopbar />
      <main id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
