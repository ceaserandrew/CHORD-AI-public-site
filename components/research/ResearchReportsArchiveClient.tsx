'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  RESEARCH_DOMAIN_FILTERS,
  type ResearchDomainFilter,
} from '@/lib/researchOverview';
import {
  RESEARCH_PUBLICATIONS,
  filterPublications,
  mapPublicationToRow,
} from '@/lib/researchPortal';
import { ResearchPublicationList } from './ResearchPublicationList';

export function ResearchReportsArchiveClient() {
  const [selectedDomain, setSelectedDomain] = useState<ResearchDomainFilter>('all');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const matches = filterPublications(RESEARCH_PUBLICATIONS, selectedDomain, query);
    return matches.map(mapPublicationToRow);
  }, [selectedDomain, query]);

  const totalCount = RESEARCH_PUBLICATIONS.length;
  const matchCount = filteredRows.length;
  const formattedTally = `${String(matchCount).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')} reports`;
  const hasFilters = selectedDomain !== 'all' || query.trim().length > 0;

  const handleReset = () => {
    setSelectedDomain('all');
    setQuery('');
  };

  return (
    <section
      data-testid="research-reports-archive"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Filter & Search Bar */}
        <div className="mb-12 flex flex-col gap-5 border-b border-[#E5E7EB] pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter technical reports by research domain"
            className="flex flex-wrap items-center gap-2"
          >
            {RESEARCH_DOMAIN_FILTERS.map((filter) => {
              const active = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`reports-filter-${filter.id}`}
                  onClick={() => setSelectedDomain(filter.id)}
                  className={`inline-flex h-9 shrink-0 items-center rounded-full px-4 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-[#111315] text-white'
                      : 'border border-[#E5E7EB] bg-white text-[#3C4043] hover:border-[#111315] hover:text-[#111315]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-[270px]">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search code, title, or topic..."
                aria-label="Search technical reports"
                data-testid="reports-search-input"
                className="h-10 w-full rounded-full border border-[#D1D5DB] bg-white pr-9 pl-10 font-sans text-[13px] text-[#111315] placeholder:text-[#8E939A] focus:border-[#111315] focus:outline-none"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#71717A] hover:text-[#111315]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <span
              data-testid="reports-count-tally"
              className="shrink-0 font-mono text-[12px] whitespace-nowrap text-[#5F6368] tabular-nums"
            >
              {formattedTally}
            </span>
          </div>
        </div>

        {/* Asymmetric Publication List */}
        <ResearchPublicationList
          embedded
          heading="Forthcoming Series"
          subcopy="Technical reports scheduled under CHORD AI Lab’s 02026 inquiry series. Click Preview on any report to inspect scope and copy its citation."
          rows={filteredRows}
          sectionTestId="research-reports-list"
          emptyState={
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] px-6 py-12 text-center">
              <p className="font-sans text-[16px] font-medium text-[#111315]">
                No technical reports match your current filter.
              </p>
              <p className="mt-2 font-sans text-[14px] text-[#5F6368]">
                Try broadening your keyword query or switching back to all domains.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  data-testid="reports-clear-filters"
                  onClick={handleReset}
                  className="mt-5 inline-flex h-9 items-center justify-center rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                >
                  Clear filters
                </button>
              )}
            </div>
          }
        />
      </div>
    </section>
  );
}
