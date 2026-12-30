'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import {
  FORTHCOMING_REPORTS,
  RESEARCH_DOMAIN_FILTERS,
  countReportsByDomain,
  filterForthcomingReports,
  formatSlotCount,
  type ResearchDomainFilter,
} from '@/lib/researchOverview';
import { cn } from '@/lib/utils';

export function ForthcomingReportsSection() {
  const [selectedDomain, setSelectedDomain] = useState<ResearchDomainFilter>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>('CHORD-TR-01');

  const counts = countReportsByDomain(FORTHCOMING_REPORTS);
  const visibleReports = filterForthcomingReports(FORTHCOMING_REPORTS, selectedDomain);

  return (
    <section
      id="forthcoming-reports"
      aria-labelledby="forthcoming-reports-heading"
      className="scroll-mt-20 border-t border-[#EAECEF] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="font-mono text-[12px] tracking-[0.12em] text-[#71717A] uppercase">
              03 · Technical Reports Index
            </p>
            <h2
              id="forthcoming-reports-heading"
              className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]"
            >
              Forthcoming publications and active manuscripts.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#52525B]">
              CHORD AI Lab is in an active early research phase. Each entry below tracks an
              in-progress working paper; full manuscripts and reproducible artifacts will publish
              openly upon completion.
            </p>
          </div>

          <p
            data-testid="reports-slot-count"
            className="shrink-0 font-mono text-[12px] tracking-[0.04em] text-[#71717A] tabular-nums"
          >
            {formatSlotCount(visibleReports.length)}
          </p>
        </div>

        {/* Clean Single-Line Domain Filter Bar */}
        <div
          role="group"
          aria-label="Filter forthcoming technical reports by research domain"
          className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {RESEARCH_DOMAIN_FILTERS.map((filter) => {
            const isActive = selectedDomain === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedDomain(filter.id);
                  const nextReports = filterForthcomingReports(FORTHCOMING_REPORTS, filter.id);
                  if (expandedCode && !nextReports.some((r) => r.code === expandedCode)) {
                    setExpandedCode(nextReports[0]?.code ?? null);
                  }
                }}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
                  isActive
                    ? 'bg-[#0A0A0A] text-white'
                    : 'border border-[#E5E7EB] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                )}
              >
                <span>{filter.label}</span>
                <span
                  className={cn(
                    'font-mono text-[11px] tabular-nums',
                    isActive ? 'text-[#A1A1AA]' : 'text-[#A1A1AA]'
                  )}
                >
                  {String(counts[filter.id]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* OpenAI Research Index Style Clean Hairline Ledger */}
        <div className="mt-6 divide-y divide-[#EAECEF] border-y border-[#EAECEF]">
          {visibleReports.map((report) => {
            const isExpanded = expandedCode === report.code;

            return (
              <article key={report.code} data-testid={`report-row-${report.code}`}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`report-drawer-${report.code}`}
                  onClick={() => setExpandedCode(isExpanded ? null : report.code)}
                  className="group flex w-full flex-col gap-3 py-6 text-left transition-colors duration-150 hover:bg-[#F7F7F8]/60 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-2"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="shrink-0 font-mono text-[12px] tracking-[0.04em] text-[#71717A] tabular-nums sm:w-[110px]">
                      {report.code}
                    </span>
                    <div>
                      <h3 className="font-sans text-[17px] leading-[1.35] font-medium tracking-[-0.015em] text-[#0A0A0A] transition-colors group-hover:text-[#0A0A0A] sm:text-[18px]">
                        {report.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] tracking-[0.03em] text-[#71717A]">
                        <span>{report.domainLabel}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          {' · '}
                        </span>
                        <span>{report.targetWindow}</span>
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center self-start rounded-full border border-[#E5E7EB] text-[#52525B] transition-colors duration-150 group-hover:border-[#0A0A0A] group-hover:text-[#0A0A0A] sm:self-center"
                  >
                    {isExpanded ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`report-drawer-${report.code}`}
                    className="pb-7 sm:pr-14 sm:pl-[142px]"
                  >
                    <p className="max-w-[66ch] text-[15px] leading-[1.68] text-[#52525B]">
                      {report.inquiry}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
                        Planned Investigation Scope
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {report.plannedScope.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 text-[14px] leading-[1.6] text-[#27272A]"
                          >
                            <span aria-hidden="true" className="font-mono text-[11px] text-[#A1A1AA]">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 border-t border-[#F1F1F3] pt-3.5 font-mono text-[11px] text-[#71717A]">
                      Status: {report.status} — Manuscript in preparation; full paper and
                      reproducible artifacts will publish openly upon completion.
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
