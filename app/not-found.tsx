import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NARRATIVE_ROUTE, TOPBAR_SECTIONS } from '@/lib/navigation';
import { MainLayout } from '@/components/layout/MainLayout';
import { Section } from '@/components/layout/Section';

export default function NotFoundPage() {
  return (
    <MainLayout>
      <Section spacing="generous">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-ink-muted">
            404 · Page Not Found
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">
            This page does not exist in our archive.
          </h1>
          <p className="mt-6 max-w-[56ch] text-base leading-[1.7] text-ink-secondary">
            The route you followed may have moved or been typed incorrectly.
            Return to the homepage, enter the interactive narrative, or continue
            from any primary section below.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              href={NARRATIVE_ROUTE}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent whitespace-nowrap"
            >
              <span>Enter the Narrative</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Section>

      <Section divider spacing="default">
        <p className="text-xs text-ink-muted">Primary Sections</p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {TOPBAR_SECTIONS.map((section) => (
            <div
              key={section.id}
              className="border-t border-border-hairline pt-4"
            >
              <Link
                href={section.href}
                className="font-serif text-lg font-normal text-ink transition-colors hover:text-accent"
              >
                {section.label}
              </Link>
              <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </MainLayout>
  );
}
