'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  FORTHCOMING_REPORTS,
  RESEARCH_DOMAIN_FILTERS,
  countReportsByDomain,
  filterForthcomingReports,
  formatSlotCount,
  type ResearchDomainFilter,
} from '@/lib/researchOverview';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';

const DOMAIN_COUNTS = countReportsByDomain(FORTHCOMING_REPORTS);

export function ForthcomingReportsSection() {
  const [activeFilter, setActiveFilter] = useState<ResearchDomainFilter>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const visibleReports = filterForthcomingReports(
    FORTHCOMING_REPORTS,
    activeFilter
  );

  const handleToggleReport = (code: string) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  return (
    <section
      id="forthcoming-reports"
      aria-labelledby="forthcoming-reports-heading"
      data-testid="forthcoming-reports-section"
      className="border-b border-[#E6E5E0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Margin Rail */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              02 · Publications Index
            </p>
            <h2
              id="forthcoming-reports-heading"
              className="mt-2.5 font-serif text-[1.75rem] font-normal leading-[1.16] tracking-[-0.02em] text-[#0D0D0D]"
            >
              Forthcoming Reports
            </h2>
            <p className="mt-3 font-sans text-xs leading-[1.68] text-[#6E6E73]">
              Formal technical reports and working papers are currently in
              preparation. Slots below document active research questions and
              planned scope prior to release.
            </p>
            <p
              data-testid="forthcoming-count"
              className="mt-4 font-mono text-[11px] font-medium text-[#0D0D0D] tabular-nums"
            >
              {formatSlotCount(visibleReports.length)}
            </p>
          </div>

          {/* Right 9-Column Filterable Archival Ledger */}
          <div className="lg:col-span-9">
            {/* Segmented Filter Controls — Single Clean Row on Desktop */}
            <div className="pb-6">
              <div
                role="group"
                aria-label="Filter forthcoming reports by research domain"
                className="flex flex-wrap items-center gap-1.5"
              >
                {RESEARCH_DOMAIN_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  const count = DOMAIN_COUNTS[filter.id];
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      data-testid={`report-filter-${filter.id}`}
                      onClick={() => {
                        setActiveFilter(filter.id);
                        setExpandedCode(null);
                      }}
                      className={cn(
                        'inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]',
                        isActive
                          ? 'bg-[#0D0D0D] text-white'
                          : 'border border-[#E6E5E0] bg-[#FAF9F6] text-[#4A4A50] hover:border-[#0D0D0D]/30 hover:text-[#0D0D0D]'
                      )}
                    >
                      <span>{filter.label}</span>
                      <span
                        className={cn(
                          'font-mono text-[11px] tabular-nums',
                          isActive ? 'text-white/75' : 'text-[#8C8C94]'
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Archival Ledger Rows */}
            {visibleReports.length === 0 ? (
              <div className="border-y border-[#E6E5E0] py-10 text-left">
                <p className="font-sans text-sm text-[#4A4A50]">
                  No forthcoming slots match the selected domain.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="mt-3 font-sans text-xs font-medium text-[#0D0D0D] underline underline-offset-4"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#E6E5E0] border-y border-[#E6E5E0]">
                {visibleReports.map((report) => {
                  const isOpen = expandedCode === report.code;
                  const scopeId = `report-scope-${report.code}`;

                  return (
                    <li
                      key={report.code}
                      data-testid={`forthcoming-item-${report.code}`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={scopeId}
                        onClick={() => handleToggleReport(report.code)}
                        className="group flex w-full items-start justify-between gap-5 py-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0D0D0D]"
                      >
                        <div className="min-w-0 flex-1">
                          {/* Quiet unboxed archival metadata line (zero pills) */}
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                            <span className="font-medium text-[#0D0D0D]">
                              {report.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-sans text-xs text-[#6E6E73]">
                              {report.domainLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-sans text-xs font-medium text-[#4A4A50]">
                              {report.status}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{report.targetWindow}</span>
                          </div>

                          <h3 className="mt-2.5 font-serif text-[1.25rem] font-normal leading-[1.24] tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-75 sm:text-[1.4rem]">
                            {report.title}
                          </h3>

                          <p className="mt-2 max-w-[64ch] font-sans text-sm leading-[1.65] text-[#5C5C62]">
                            {report.inquiry}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#6E6E73] transition-colors duration-150 group-hover:text-[#0D0D0D]"
                        >
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-200',
                              isOpen ? 'rotate-180' : 'rotate-0'
                            )}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={scopeId}
                          data-testid={`report-scope-${report.code}`}
                          className="pb-6 pl-0 sm:pl-1"
                        >
                          <div className="rounded-[12px] border border-[#ECEAE3] bg-[#FAF9F6] p-5">
                            <p className="font-sans text-xs font-medium text-[#6E6E73]">
                              Planned Inquiry Scope &amp; Open Questions
                            </p>
                            <ul className="mt-3 space-y-2">
                              {report.plannedScope.map((point, idx) => (
                                <li
                                  key={point}
                                  className="flex items-baseline gap-3 font-sans text-[0.8125rem] leading-[1.64] text-[#2C2C30] sm:text-sm"
                                >
                                  <span className="shrink-0 font-mono text-[11px] text-[#8C8C94] tabular-nums">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-4 border-t border-[#E6E5E0] pt-3 font-mono text-[11px] text-[#7A7A82]">
                              Placeholder archive entry · Manuscript in active
                              preparation (no published PDF yet)
                            </p>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
