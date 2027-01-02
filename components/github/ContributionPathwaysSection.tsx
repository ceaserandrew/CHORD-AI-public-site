import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  CONNECTED_DEVELOPER_CARDS,
  GITHUB_ORG_URL,
} from '@/lib/githubOpenSource';
import { isRouteInPlanning } from '@/lib/navigation';

export function ContributionPathwaysSection() {
  return (
    <section
      id="contribute"
      aria-labelledby="contribute-heading"
      data-testid="contribution-pathways-section"
      className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail */}
          <div className="lg:col-span-3">
            <h2
              id="contribute-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]"
            >
              Connected Systems &amp; Contribute
            </h2>
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
              Explore independent CHORD AI product surfaces, open research
              monographs, and ways to contribute directly to our repositories.
            </p>
            <a
              href={GITHUB_ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-5 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA]"
            >
              <span>Open @CHORD-ai-org</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Right Rail: 2-Column Rounded Outlined Directory Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9">
            {CONNECTED_DEVELOPER_CARDS.map((card) => {
              const planned = !card.external && isRouteInPlanning(card.href);

              if (planned) {
                return (
                  <div
                    key={card.id}
                    data-testid={`connected-card-${card.id}`}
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

              if (card.external) {
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`connected-card-${card.id}`}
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
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#5F6368] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111315]"
                      aria-hidden="true"
                    />
                  </a>
                );
              }

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  data-testid={`connected-card-${card.id}`}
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
