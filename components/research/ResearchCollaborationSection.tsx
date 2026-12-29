import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  RESEARCH_COLLABORATION_ROLES,
  RESEARCH_MANIFESTO,
} from '@/lib/researchOverview';
import { PageContainer } from '@/components/layout/PageContainer';

export function ResearchCollaborationSection() {
  return (
    <section
      aria-labelledby="research-collaboration-heading"
      data-testid="research-collaboration-section"
      className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Margin Rail */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              03 · Open Collaboration
            </p>
            <h2
              id="research-collaboration-heading"
              className="mt-2.5 font-serif text-[1.75rem] font-normal leading-[1.16] tracking-[-0.02em] text-[#0D0D0D]"
            >
              Build With CHORD AI Lab
            </h2>
          </div>

          {/* Right 9-Column Founder Team & Live Systems Band */}
          <div className="lg:col-span-9">
            <p className="max-w-[62ch] font-serif text-[1.25rem] font-normal leading-[1.58] tracking-[-0.015em] text-[#111113] sm:text-[1.4rem]">
              We are assembling the founding research cohort across Remote and
              Chengdu under our pre-salary founding equity-pool stage.
            </p>

            <ul className="mt-8 divide-y divide-[#E6E5E0] border-y border-[#E6E5E0]">
              {RESEARCH_COLLABORATION_ROLES.map((role) => (
                <li
                  key={role.title}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-serif text-[1.125rem] font-normal text-[#0D0D0D]">
                      {role.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#6E6E73]">
                      {role.location}
                    </span>
                  </div>
                  <span className="max-w-md font-sans text-xs leading-relaxed text-[#5C5C62] sm:text-right">
                    {role.focus}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/company/careers"
                  data-testid="research-careers-cta"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
                >
                  <span>Explore Founder Team Roles</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/products/thylas"
                  className="inline-flex min-h-[44px] items-center gap-1 font-sans text-sm font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:text-[#0D0D0D]"
                >
                  <span>Thylas</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/products/gsc"
                  className="inline-flex min-h-[44px] items-center gap-1 font-sans text-sm font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:text-[#0D0D0D]"
                >
                  <span>GSC</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-sm italic text-[#2C2C30]">
                  {RESEARCH_MANIFESTO.coda}
                </span>
                <span aria-hidden="true" className="text-[#CFCFD6]">
                  ·
                </span>
                <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
                  {RESEARCH_MANIFESTO.signature}
                </span>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
