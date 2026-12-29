import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CONTRIBUTION_PATHWAYS,
  GITHUB_ORG_URL,
} from '@/lib/githubOpenSource';
import { PageContainer } from '@/components/layout/PageContainer';

export function ContributionPathwaysSection() {
  return (
    <section
      id="contribute"
      aria-labelledby="contribute-heading"
      data-testid="contribution-pathways-section"
      className="bg-[#FAF9F6] py-14 sm:py-16 lg:py-20"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 3 Columns */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6E6E73]">
              03 · Contribute
            </p>
            <h2
              id="contribute-heading"
              className="mt-2 font-serif text-2xl font-normal leading-[1.18] tracking-[-0.02em] text-[#0D0D0D] sm:text-[1.75rem]"
            >
              Build with CHORD-ai-org
            </h2>
            <p className="mt-3 font-sans text-sm leading-[1.65] text-[#5C5C62]">
              We welcome focused technical contributions, reproducible bug
              reports, new agent skills, and architectural exchanges.
            </p>
          </div>

          {/* Right 9 Columns — Numbered Editorial Tracks */}
          <div className="lg:col-span-9">
            <div className="divide-y divide-[#E6E5E0] border-t border-b border-[#E6E5E0]">
              {CONTRIBUTION_PATHWAYS.map((pathway) => (
                <article
                  key={pathway.index}
                  className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <div className="sm:col-span-1">
                    <span className="font-mono text-xs text-[#6E6E73] tabular-nums">
                      {pathway.index}
                    </span>
                  </div>

                  <div className="sm:col-span-7">
                    <h3 className="font-serif text-xl font-normal tracking-[-0.015em] text-[#0D0D0D]">
                      {pathway.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] font-sans text-sm leading-[1.66] text-[#4A4A50]">
                      {pathway.summary}
                    </p>
                  </div>

                  <div className="sm:col-span-4 sm:flex sm:justify-end">
                    {pathway.external ? (
                      <a
                        href={pathway.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:text-[#1F3A52]"
                      >
                        <span>{pathway.actionLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        href={pathway.href}
                        className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:text-[#1F3A52]"
                      >
                        <span>{pathway.actionLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Quiet Closing Institutional Callout */}
            <div className="mt-8 flex flex-col gap-5 rounded-[16px] border border-[#E6E5E0] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="max-w-[54ch]">
                <p className="font-mono text-[11px] text-[#6E6E73]">
                  Direct Organization Link · github.com/CHORD-ai-org
                </p>
                <p className="mt-1.5 font-serif text-xl font-normal text-[#0D0D0D]">
                  Follow commits, star active work, or open your first pull request.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={GITHUB_ORG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
                >
                  <span>Open GitHub Organization</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href="/research"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#DCDCD7] bg-[#FAF9F6] px-5 py-2.5 font-sans text-xs font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/35 hover:text-[#0D0D0D]"
                >
                  <span>Research Overview</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
