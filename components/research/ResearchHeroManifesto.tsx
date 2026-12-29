import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  RESEARCH_DOMAINS,
  RESEARCH_DUAL_ARM,
  RESEARCH_MANIFESTO,
} from '@/lib/researchOverview';
import { PageContainer } from '@/components/layout/PageContainer';

export function ResearchHeroManifesto() {
  return (
    <section
      aria-labelledby="research-overview-heading"
      data-testid="research-hero-manifesto"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6] pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18"
    >
      <PageContainer>
        {/* Asymmetric 3:9 Archival Monograph Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs text-[#6E6E73] lg:flex-col lg:gap-y-2">
              <span className="font-medium text-[#0D0D0D]">
                CHORD AI Lab
              </span>
              <span className="tabular-nums">
                {RESEARCH_MANIFESTO.accessionCode}
              </span>
              <span className="tabular-nums text-[#8C8C94]">
                {String(RESEARCH_DOMAINS.length).padStart(2, '0')} core domains
              </span>
            </div>
          </div>

          <div className="lg:col-span-9">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6E6E73]">
              Research Overview
            </p>

            <h1
              id="research-overview-heading"
              className="mt-3 max-w-[26ch] text-balance font-serif text-[clamp(2.125rem,3.8vw,3.15rem)] font-normal leading-[1.1] tracking-[-0.025em] text-[#0D0D0D]"
            >
              {RESEARCH_MANIFESTO.headline}
            </h1>

            <div className="mt-5 max-w-[64ch] space-y-3.5 font-sans text-[0.95rem] leading-[1.68] text-[#4A4A50] sm:text-[0.96875rem]">
              <p>{RESEARCH_MANIFESTO.lead}</p>
              <p className="text-[#5C5C62]">
                {RESEARCH_MANIFESTO.secondaryNote}
              </p>
            </div>

            {/* Single primary anchor CTA + quiet secondary jump */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#research-agenda"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
              >
                <span>Explore Research Agenda</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <Link
                href="/company/careers"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
              >
                <span>Join as a Researcher</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E6E73]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Dual-Arm Organizational Matrix: CHORD AI Lab & CHORD AI Group */}
        <div
          aria-label="CHORD AI dual-arm research structure"
          className="mt-10 border-t border-[#E6E5E0] pt-8 sm:mt-12 sm:pt-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-medium text-[#6E6E73]">
                Dual-Arm Structure
              </h2>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#8C8C94]">
                Foundational inquiry paired with durable system engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:gap-8">
              {RESEARCH_DUAL_ARM.map((arm, idx) => (
                <div
                  key={arm.id}
                  className="flex flex-col justify-between rounded-[16px] border border-[#E6E5E0] bg-white p-6"
                >
                  <div>
                    <div className="flex items-baseline gap-2 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans text-xs text-[#6E6E73]">
                        {arm.designation}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-[1.45rem] font-normal leading-tight tracking-[-0.02em] text-[#0D0D0D]">
                      {arm.name}
                    </h3>

                    <p className="mt-2.5 font-sans text-sm leading-[1.66] text-[#4A4A50]">
                      {arm.focus}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#EFECE6] pt-3.5 font-sans text-xs leading-relaxed text-[#6E6E73]">
                    {arm.output}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
