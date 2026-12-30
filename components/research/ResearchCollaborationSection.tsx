import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { RESEARCH_COLLABORATION_ROLES, RESEARCH_MANIFESTO } from '@/lib/researchOverview';

export function ResearchCollaborationSection() {
  return (
    <section
      id="research-collaboration"
      aria-labelledby="research-collaboration-heading"
      className="scroll-mt-20 border-t border-[#EAECEF] bg-[#F7F7F8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Institutional Invitation */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] tracking-[0.12em] text-[#71717A] uppercase">
              04 · Founding Team
            </p>
            <h2
              id="research-collaboration-heading"
              className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]"
            >
              Build the research foundation with CHORD AI Lab.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#52525B]">
              We are assembling a focused founding team of researchers and engineers who care
              deeply about first-principles model understanding, calm human interfaces, and
              verifiable multi-agent architecture.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/company/careers"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#27272A]"
              >
                <span>View Open Positions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developers/open-source"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4D4D8] bg-white px-5 py-3 text-[14px] font-medium whitespace-nowrap text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A]"
              >
                <span>Open-Source Lab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Independent Live Systems Directory */}
            <div className="mt-10 border-t border-[#E5E7EB] pt-6">
              <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
                Explore Independent Live Systems
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href="/products/thylas"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A0A0A] transition-colors hover:text-[#52525B]"
                >
                  <span>Thylas</span>
                  <span className="font-mono text-[11px] font-normal text-[#71717A]">
                    · Dialogue Workspace
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/products/gsc"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A0A0A] transition-colors hover:text-[#52525B]"
                >
                  <span>GSC</span>
                  <span className="font-mono text-[11px] font-normal text-[#71717A]">
                    · Global Shared Context
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column — Clean 3-Row Hairline Founding Roles Directory */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {RESEARCH_COLLABORATION_ROLES.map((role) => (
                <div
                  key={role.title}
                  className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <div>
                    <h3 className="font-sans text-[17px] font-medium tracking-[-0.015em] text-[#0A0A0A]">
                      {role.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.6] text-[#52525B]">
                      {role.focus}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-[#71717A]">
                    {role.location}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet Editorial Coda & Signature */}
        <div className="mt-20 flex flex-col gap-3 border-t border-[#E5E7EB] pt-10 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-serif text-[21px] text-[#0A0A0A] italic sm:text-[23px]">
            {RESEARCH_MANIFESTO.coda}
          </p>
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#71717A] tabular-nums">
            {RESEARCH_MANIFESTO.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
