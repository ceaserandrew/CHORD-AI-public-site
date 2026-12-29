'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  RESEARCH_DOMAINS,
  resolveResearchSystemLinks,
  type ResearchDomainId,
} from '@/lib/researchOverview';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';

export function ResearchDomainsSection() {
  const [expandedIds, setExpandedIds] = useState<Set<ResearchDomainId>>(
    () => new Set<ResearchDomainId>(['agent-frameworks'])
  );

  const allExpanded = expandedIds.size === RESEARCH_DOMAINS.length;

  const toggleDomain = (id: ResearchDomainId) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(RESEARCH_DOMAINS.map((d) => d.id)));
    }
  };

  return (
    <section
      id="research-agenda"
      aria-labelledby="research-domains-heading"
      data-testid="research-domains-section"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Margin Rail */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              01 · Research Agenda
            </p>
            <h2
              id="research-domains-heading"
              className="mt-2.5 font-serif text-[1.75rem] font-normal leading-[1.16] tracking-[-0.02em] text-[#0D0D0D]"
            >
              Four Core Domains
            </h2>
            <p className="mt-3 font-sans text-xs leading-[1.68] text-[#6E6E73]">
              Active threads investigated inside CHORD AI Lab. Expand any domain
              to inspect its open research questions, methodology, and connected
              systems.
            </p>

            <button
              type="button"
              onClick={toggleAll}
              data-testid="research-domains-toggle-all"
              className="mt-5 inline-flex min-h-[40px] items-center font-sans text-xs font-medium text-[#0D0D0D] underline decoration-[#CFCBC2] underline-offset-4 transition-colors duration-150 hover:decoration-[#0D0D0D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
            >
              {allExpanded ? 'Collapse all briefs' : 'Expand all briefs'}
            </button>
          </div>

          {/* Right 9-Column Interactive Domain Monograph Cards */}
          <div className="space-y-4 lg:col-span-9">
            {RESEARCH_DOMAINS.map((domain) => {
              const isExpanded = expandedIds.has(domain.id);
              const panelId = `domain-brief-${domain.id}`;
              const systems = resolveResearchSystemLinks(domain.relatedSystems);

              return (
                <article
                  key={domain.id}
                  data-testid={`research-domain-${domain.id}`}
                  className="rounded-[16px] border border-[#E6E5E0] bg-white transition-colors duration-150"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleDomain(domain.id)}
                    className="group flex w-full items-start justify-between gap-6 p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0D0D0D] sm:p-7"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                        <span>{domain.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans text-xs text-[#6E6E73]">
                          {domain.shortLabel}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-[1.4rem] font-normal leading-[1.2] tracking-[-0.02em] text-[#0D0D0D] sm:text-[1.625rem]">
                        {domain.title}
                      </h3>

                      <p className="mt-2.5 max-w-[62ch] font-sans text-sm leading-[1.68] text-[#4A4A50]">
                        {domain.summary}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E5E0] text-[#4A4A50] transition-colors duration-150 group-hover:border-[#0D0D0D]/30 group-hover:text-[#0D0D0D]"
                    >
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          isExpanded ? 'rotate-180' : 'rotate-0'
                        )}
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      data-testid={`domain-brief-panel-${domain.id}`}
                      className="border-t border-[#EFECE6] px-6 pt-5 pb-6 sm:px-7 sm:pb-7"
                    >
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                        {/* Open Research Questions */}
                        <div className="md:col-span-7">
                          <h4 className="font-sans text-xs font-medium text-[#6E6E73]">
                            Core Research Questions
                          </h4>
                          <ol className="mt-3 space-y-2.5">
                            {domain.coreQuestions.map((question, qIdx) => (
                              <li
                                key={question}
                                className="flex items-baseline gap-3 font-sans text-sm leading-[1.62] text-[#2C2C30]"
                              >
                                <span className="shrink-0 font-mono text-[11px] text-[#8C8C94] tabular-nums">
                                  Q{qIdx + 1}
                                </span>
                                <span>{question}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Methodology & Connected Systems */}
                        <div className="space-y-5 md:col-span-5">
                          <div>
                            <h4 className="font-sans text-xs font-medium text-[#6E6E73]">
                              Methodological Posture
                            </h4>
                            <p className="mt-2 font-sans text-[0.8125rem] leading-[1.66] text-[#4A4A50]">
                              {domain.methodology}
                            </p>
                          </div>

                          <div className="border-t border-[#EFECE6] pt-4">
                            <h4 className="font-sans text-xs font-medium text-[#6E6E73]">
                              Connected Systems
                            </h4>
                            <ul className="mt-2.5 space-y-2">
                              {systems.map((sys) =>
                                sys.isPlanned ? (
                                  <li
                                    key={sys.name}
                                    className="flex items-baseline justify-between gap-3 cursor-default select-none font-sans text-xs text-[#9A9AA2]"
                                  >
                                    <span className="shrink-0 font-medium text-[#8C8C94]">
                                      {sys.name}
                                    </span>
                                    <span className="text-right font-mono text-[11px] text-[#A1A1AA]">
                                      <span>{sys.role}</span>{' '}
                                      <span className="whitespace-nowrap">· In Planning</span>
                                    </span>
                                  </li>
                                ) : (
                                  <li key={sys.name}>
                                    <Link
                                      href={sys.href}
                                      className="group/sys flex items-baseline justify-between gap-3 font-sans text-xs text-[#0D0D0D] transition-opacity duration-150 hover:opacity-70"
                                    >
                                      <span className="inline-flex items-center gap-1 font-medium">
                                        <span>{sys.name}</span>
                                        <ArrowUpRight
                                          className="h-3.5 w-3.5 text-[#6E6E73] transition-transform duration-150 group-hover/sys:translate-x-0.5 group-hover/sys:-translate-y-0.5 group-hover/sys:text-[#0D0D0D]"
                                          aria-hidden="true"
                                        />
                                      </span>
                                      <span className="text-[#6E6E73]">
                                        {sys.role}
                                      </span>
                                    </Link>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
