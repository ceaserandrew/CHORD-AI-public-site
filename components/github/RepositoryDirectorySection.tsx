'use client';

import { useState } from 'react';
import { ChevronDown, Eye, Search, X } from 'lucide-react';
import {
  OPEN_SOURCE_TRACKS,
  TRACK_LABEL_BY_ID,
  computeTrackCounts,
  filterAndSortRepositories,
  formatArchivalDate,
  type OpenSourceRepository,
  type OpenSourceTrackId,
  type RepositorySortKey,
} from '@/lib/githubOpenSource';

interface RepositoryDirectorySectionProps {
  repositories: readonly OpenSourceRepository[];
  activeTrack: OpenSourceTrackId;
  onTrackChange: (track: OpenSourceTrackId) => void;
  onOpenPreview: (repo: OpenSourceRepository, triggerEl: HTMLButtonElement) => void;
}

export function RepositoryDirectorySection({
  repositories,
  activeTrack,
  onTrackChange,
  onOpenPreview,
}: RepositoryDirectorySectionProps) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<RepositorySortKey>('updated');

  const trackCounts = computeTrackCounts(repositories);
  const filteredRepos = filterAndSortRepositories(repositories, {
    track: activeTrack,
    query,
    sortBy,
  });

  const hasActiveFilters = activeTrack !== 'all' || query.trim().length > 0;

  const handleResetFilters = () => {
    onTrackChange('all');
    setQuery('');
    setSortBy('updated');
  };

  return (
    <section
      id="repository-directory"
      aria-labelledby="repository-directory-heading"
      data-testid="repository-directory-section"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: Sticky Section Title + Tabular Count */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <h2
                id="repository-directory-heading"
                className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]"
              >
                Public Repositories
              </h2>
              <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
                Live codebases under{' '}
                <span className="font-mono text-[13px] text-[#3C4043]">
                  CHORD-ai-org
                </span>
                . Select any repository to inspect stats, copy its clone command, or
                open it on GitHub.
              </p>

              <p
                data-testid="repo-result-count"
                className="mt-5 font-mono text-[12px] text-[#5F6368] tabular-nums"
              >
                Showing {filteredRepos.length} of {repositories.length}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-3 font-sans text-[13px] font-medium text-[#111315] underline decoration-[#C4C7CC] underline-offset-4 transition-colors duration-150 hover:decoration-[#111315]"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Right Rail: Minimal Filter Controls + Hairline-Divided Repository Rows */}
          <div className="lg:col-span-9">
            {/* Track Tabs (Underline Active State) */}
            <div
              role="group"
              aria-label="Filter repositories by ecosystem track"
              className="flex items-center gap-5 overflow-x-auto border-b border-[#E5E7EB] [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
            >
              {OPEN_SOURCE_TRACKS.map((track) => {
                const isActive = activeTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onTrackChange(track.id)}
                    aria-pressed={isActive}
                    data-testid={`track-tab-${track.id}`}
                    className={`relative inline-flex shrink-0 items-baseline gap-1.5 pb-3.5 font-sans text-[13px] whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? 'font-medium text-[#111315]'
                        : 'text-[#5F6368] hover:text-[#111315]'
                    }`}
                  >
                    <span>{track.shortLabel}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#111315]' : 'text-[#8E939A]'
                      }`}
                    >
                      {trackCounts[track.id]}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#111315]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Row */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-[340px]">
                <label htmlFor="repo-search-input" className="sr-only">
                  Search CHORD-ai-org repositories
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5F6368]"
                  aria-hidden="true"
                />
                <input
                  id="repo-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search repositories, stack, or topic"
                  className="h-10 w-full rounded-full border border-[#D1D5DB] bg-white pr-9 pl-10 font-sans text-[13px] text-[#111315] placeholder:text-[#71717A] transition-colors duration-150 focus:border-[#111315] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear repository search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#5F6368] transition-colors hover:text-[#111315]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="relative inline-flex items-center self-start sm:self-auto">
                <label htmlFor="repo-sort-select" className="sr-only">
                  Sort repositories
                </label>
                <select
                  id="repo-sort-select"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value as RepositorySortKey)
                  }
                  className="h-10 appearance-none rounded-full border border-[#D1D5DB] bg-white pr-9 pl-4 font-sans text-[13px] font-medium text-[#111315] transition-colors duration-150 hover:border-[#111315] focus:border-[#111315] focus:outline-none"
                >
                  <option value="updated">Sort: Recently updated</option>
                  <option value="stars">Sort: Most starred</option>
                  <option value="name">Sort: Name A–Z</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5F6368]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Repository List or Empty State */}
            {filteredRepos.length === 0 ? (
              <div
                data-testid="repo-empty-state"
                className="mt-6 border-t border-b border-[#E5E7EB] py-14 text-center"
              >
                <p className="font-sans text-[18px] font-normal text-[#111315]">
                  No public repositories match your current filter.
                </p>
                <p className="mt-2 font-sans text-[14px] text-[#5F6368]">
                  Try clearing your search query or switching back to all tracks.
                </p>
                <button
                  type="button"
                  data-testid="empty-reset-filters-button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                data-testid="repo-list"
                className="mt-6 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]"
              >
                {filteredRepos.map((repo) => (
                  <article
                    key={repo.fullName}
                    data-testid={`repo-row-${repo.name}`}
                    className="group -mx-3 flex flex-col justify-between gap-4 rounded-xl px-3 py-6 transition-colors duration-150 hover:bg-[#F8F9FA] sm:flex-row sm:items-center sm:gap-6 sm:py-7"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-sans text-[18px] leading-[1.35] font-normal tracking-[-0.015em] text-[#111315] sm:text-[19px]">
                        <button
                          type="button"
                          onClick={(event) =>
                            onOpenPreview(repo, event.currentTarget)
                          }
                          className="text-left transition-colors duration-150 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                        >
                          {repo.name}
                        </button>
                      </h3>

                      <p className="mt-1.5 max-w-[66ch] font-sans text-[14px] leading-[1.6] text-[#5F6368]">
                        {repo.description}
                      </p>

                      {/* Unboxed Research-Style Attribution & Metadata Line */}
                      <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[12px] text-[#5F6368]">
                        <span className="text-[#3C4043] underline decoration-[#C4C7CC] underline-offset-3">
                          {TRACK_LABEL_BY_ID[repo.track]}
                        </span>
                        {repo.language && (
                          <>
                            <span aria-hidden="true" className="text-[#C4C7CC]">
                              ·
                            </span>
                            <span className="font-mono text-[12px] text-[#3C4043]">
                              {repo.language}
                            </span>
                          </>
                        )}
                        {repo.license && (
                          <>
                            <span aria-hidden="true" className="text-[#C4C7CC]">
                              ·
                            </span>
                            <span className="font-mono text-[12px]">
                              {repo.license}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-[#C4C7CC]">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">
                          {repo.stars} {repo.stars === 1 ? 'star' : 'stars'}
                        </span>
                        <span aria-hidden="true" className="text-[#C4C7CC]">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">
                          Updated {formatArchivalDate(repo.pushedAt)}
                        </span>
                      </p>
                    </div>

                    <div className="shrink-0 sm:self-center">
                      <button
                        type="button"
                        data-testid={`preview-repo-${repo.name}`}
                        aria-label={`Preview ${repo.name} repository`}
                        onClick={(event) =>
                          onOpenPreview(repo, event.currentTarget)
                        }
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#111315] px-4 font-sans text-[12px] font-medium whitespace-nowrap text-white transition-all duration-150 hover:bg-[#2B2F36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
