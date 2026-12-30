'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  RESEARCH_DOMAINS,
  resolveResearchSystemLinks,
  type ResearchDomainId,
} from '@/lib/researchOverview';
import { ResearchConceptDemoStage } from './ResearchConceptDemos';
import { cn } from '@/lib/utils';

export function ResearchDomainsSection() {
  const [activeDomainId, setActiveDomainId] = useState<ResearchDomainId>('agent-frameworks');

  const activeDomain =
    RESEARCH_DOMAINS.find((domain) => domain.id === activeDomainId) ?? RESEARCH_DOMAINS[0];
  const resolvedSystems = resolveResearchSystemLinks(activeDomain.relatedSystems);

  return (
    <section
      id="research-tracks"
      aria-labelledby="research-domains-heading"
      className="scroll-mt-20 border-t border-[#EAECEF] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[700px]">
          <p className="font-mono text-[12px] tracking-[0.12em] text-[#71717A] uppercase">
            01 · Research Program
          </p>
          <h2
            id="research-domains-heading"
            className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]"
          >
            Four foundational research tracks with live conceptual models.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#52525B]">
            Select any research track below to inspect its open scientific questions alongside an
            interactive conceptual simulator demonstrating the mechanism under study.
          </p>
        </div>

        {/* Hairline Horizontal Track Selector */}
        <div
          role="tablist"
          aria-label="CHORD AI Lab Research Tracks"
          className="mt-10 flex items-center gap-6 overflow-x-auto border-b border-[#EAECEF] [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {RESEARCH_DOMAINS.map((domain) => {
            const isSelected = domain.id === activeDomain.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                id={`research-tab-${domain.id}`}
                aria-selected={isSelected}
                aria-controls={`research-panel-${domain.id}`}
                onClick={() => setActiveDomainId(domain.id)}
                className={cn(
                  'relative inline-flex shrink-0 items-baseline gap-2.5 pb-4 text-[14px] whitespace-nowrap transition-colors duration-150 sm:text-[15px]',
                  isSelected
                    ? 'font-medium text-[#0A0A0A]'
                    : 'text-[#71717A] hover:text-[#0A0A0A]'
                )}
              >
                <span className="font-mono text-[11px] tabular-nums">{domain.index}</span>
                <span>{domain.shortLabel}</span>
                {isSelected && (
                  <motion.span
                    layoutId="research-active-track-underline"
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0A0A0A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Split-Canvas Editorial Narrative + Interactive Simulator */}
        <motion.div
          key={activeDomain.id}
          id={`research-panel-${activeDomain.id}`}
          role="tabpanel"
          aria-labelledby={`research-tab-${activeDomain.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column — Editorial Brief */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase tabular-nums">
                Track {activeDomain.index} · {activeDomain.shortLabel}
              </p>

              <h3 className="mt-2.5 font-sans text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.18] font-medium tracking-[-0.025em] text-[#0A0A0A]">
                {activeDomain.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#52525B]">
                {activeDomain.summary}
              </p>

              <div className="mt-8 border-t border-[#EAECEF] pt-6">
                <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
                  Open Inquiry Questions
                </p>
                <ol className="mt-3.5 space-y-3">
                  {activeDomain.coreQuestions.map((question, qIndex) => (
                    <li
                      key={question}
                      className="flex items-baseline gap-3 text-[14px] leading-[1.6] text-[#27272A]"
                    >
                      <span className="shrink-0 font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                        {String(qIndex + 1).padStart(2, '0')}
                      </span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t border-[#EAECEF] pt-5">
                <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
                  Methodology
                </p>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#52525B]">
                  {activeDomain.methodology}
                </p>
              </div>
            </div>

            {/* Connected Independent Systems */}
            <div className="mt-7 border-t border-[#EAECEF] pt-5">
              <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
                Related Independent Systems
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {resolvedSystems.map((sys) =>
                  sys.isPlanned ? (
                    <span
                      key={sys.name}
                      className="inline-flex items-baseline gap-2 text-[13px] text-[#71717A]"
                    >
                      <span className="font-medium text-[#52525B]">{sys.name}</span>
                      <span className="font-mono text-[10px] text-[#A1A1AA]">
                        {sys.role} · In Planning
                      </span>
                    </span>
                  ) : (
                    <Link
                      key={sys.name}
                      href={sys.href}
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A0A0A] transition-colors hover:text-[#52525B]"
                    >
                      <span>{sys.name}</span>
                      <span className="font-mono text-[11px] font-normal text-[#71717A]">
                        · {sys.role}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]"
                        aria-hidden="true"
                      />
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Column — Architectural Instrument Stage */}
          <div className="rounded-2xl border border-[#EAECEF] bg-[#F7F7F8] p-5 sm:p-7 lg:col-span-7">
            <ResearchConceptDemoStage domainId={activeDomain.id} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
