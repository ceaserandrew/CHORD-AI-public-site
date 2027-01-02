import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { isRouteInPlanning } from '@/lib/navigation';
import type { ResearchDirectoryCard } from '@/lib/researchPortal';

interface ResearchDirectoryGridProps {
  heading: string;
  subcopy?: string;
  cards: readonly ResearchDirectoryCard[];
  actionHref?: string;
  actionLabel?: string;
  sectionTestId?: string;
}

export function ResearchDirectoryGrid({
  heading,
  subcopy,
  cards,
  actionHref,
  actionLabel,
  sectionTestId = 'research-directory-grid',
}: ResearchDirectoryGridProps) {
  return (
    <section
      data-testid={sectionTestId}
      className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]">
              {heading}
            </h2>
            {subcopy && (
              <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
                {subcopy}
              </p>
            )}
            {actionHref && actionLabel && (
              <Link
                href={actionHref}
                className="mt-6 inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-5 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA]"
              >
                {actionLabel}
              </Link>
            )}
          </div>

          {/* Right Rail: 2-Column Rounded Outlined Directory Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9">
            {cards.map((card) => {
              const planned = isRouteInPlanning(card.href);

              if (planned) {
                return (
                  <div
                    key={card.id}
                    aria-disabled="true"
                    className="flex min-h-[108px] items-center justify-between gap-4 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] px-6 py-5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-sans text-[17px] font-normal tracking-[-0.015em] text-[#71717A]">
                          {card.title}
                        </span>
                        <span className="font-mono text-[11px] text-[#9AA0A6]">
                          · In Planning
                        </span>
                      </div>
                      <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-[#8E939A]">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className="group flex min-h-[108px] items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-5 transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA]"
                >
                  <div className="min-w-0">
                    <h3 className="font-sans text-[17px] font-normal tracking-[-0.015em] text-[#111315]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-[#5F6368]">
                      {card.subtitle}
                    </p>
                  </div>
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-[#5F6368] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#111315]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
