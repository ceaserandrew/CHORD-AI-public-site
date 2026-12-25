import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '@/lib/navigation';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { PageContainer } from './PageContainer';

export function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-canvas">
      <PageContainer className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-3">
            <ChordWordmark href="/" tone="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              An AI research organization exploring underlying structural
              connections across intelligence, systems, and collective work.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-medium text-ink-muted">
              Directory
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-medium text-ink-muted">
              Opening Experience
            </h2>
            <div>
              <Link
                href="/?replay=1"
                className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Intro</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CHORD AI</p>
          <p className="font-mono tabular-nums text-[11px] text-ink-muted">
            Organic Kinetic Systems · Editorial Platform
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
