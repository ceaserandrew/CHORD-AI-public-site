import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NARRATIVE_ROUTE, TOPBAR_SECTIONS } from '@/lib/navigation';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { PageContainer } from './PageContainer';

export function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-canvas">
      <PageContainer className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-3">
            <ChordWordmark href="/" tone="dark" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              Searching for the universal patterns that bridge computation,
              cognition, and human-agent design.
            </p>
            <div className="pt-1">
              <Link
                href={NARRATIVE_ROUTE}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Enter the Narrative</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5 lg:col-span-9">
            {TOPBAR_SECTIONS.map((section) => (
              <div key={section.id} className="space-y-3">
                <h2 className="font-sans text-xs font-medium text-ink-muted">
                  {section.label}
                </h2>
                <ul className="space-y-2.5 text-sm">
                  {section.items.map((item) => (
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
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CHORD AI</p>
          <p className="text-xs text-ink-muted">
            Research · Products · Developers · Enterprise · Company
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
