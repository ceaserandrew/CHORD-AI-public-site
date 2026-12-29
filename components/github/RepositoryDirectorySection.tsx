'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Search,
  X,
} from 'lucide-react';
import {
  FORTHCOMING_OPEN_SOURCE_TRACKS,
  OPEN_SOURCE_TRACKS,
  TRACK_LABEL_BY_ID,
  buildGitCloneCommand,
  computeTrackCounts,
  filterAndSortRepositories,
  formatArchivalDate,
  type OpenSourceRepository,
  type OpenSourceTrackId,
  type RepositorySortKey,
} from '@/lib/githubOpenSource';
import { PageContainer } from '@/components/layout/PageContainer';

interface RepositoryDirectorySectionProps {
  repositories: readonly OpenSourceRepository[];
  activeTrack: OpenSourceTrackId;
  onTrackChange: (track: OpenSourceTrackId) => void;
}

export function RepositoryDirectorySection({
  repositories,
  activeTrack,
  onTrackChange,
}: RepositoryDirectorySectionProps) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<RepositorySortKey>('updated');
  const [expandedRepoName, setExpandedRepoName] = useState<string | null>(
    repositories[0]?.name ?? null
  );
  const [copiedRepoName, setCopiedRepoName] = useState<string | null>(null);

  const trackCounts = computeTrackCounts(repositories);
  const filteredRepos = filterAndSortRepositories(repositories, {
    track: activeTrack,
    query,
    sortBy,
  });

  const handleCopyClone = async (repoName: string) => {
    const command = buildGitCloneCommand(repoName);
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(command);
      }
      setCopiedRepoName(repoName);
      window.setTimeout(() => {
        setCopiedRepoName((current) => (current === repoName ? null : current));
      }, 2000);
    } catch {
      setCopiedRepoName(repoName);
      window.setTimeout(() => {
        setCopiedRepoName((current) => (current === repoName ? null : current));
      }, 2000);
    }
  };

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
      className="border-b border-[#E6E5E0] bg-[#FAF9F6] py-14 sm:py-16 lg:py-20"
    >
      <PageContainer>
        {/* Section Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6E6E73]">
              01 · Public Code Index
            </p>
            <h2
              id="repository-directory-heading"
              className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#0D0D0D]"
            >
              Repositories under CHORD-ai-org
            </h2>
          </div>

          <p
            data-testid="repo-result-count"
            className="font-mono text-xs text-[#6E6E73] tabular-nums"
          >
            {filteredRepos.length} of {repositories.length} repositories
          </p>
        </div>

        {/* Single-Row Interactive Filter, Search & Sort Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Segmented Track Filter Tabs */}
          <div
            role="group"
            aria-label="Filter repositories by ecosystem track"
            className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#F3F1EC] p-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {OPEN_SOURCE_TRACKS.map((track) => {
              const isActive = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onTrackChange(track.id)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0D0D0D] text-white'
                      : 'text-[#4A4A50] hover:text-[#0D0D0D]'
                  }`}
                >
                  <span>{track.shortLabel}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-white/75' : 'text-[#726E66]'
                    }`}
                  >
                    {trackCounts[track.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input & Sort Select */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <label htmlFor="repo-search-input" className="sr-only">
                Search CHORD-ai-org repositories
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#726E66]"
                aria-hidden="true"
              />
              <input
                id="repo-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, stack, or topic..."
                className="min-h-[40px] w-full rounded-lg border border-[#DCDCD7] bg-white py-2 pr-8 pl-9 font-sans text-xs text-[#0D0D0D] placeholder:text-[#8C8C94] transition-colors duration-150 focus:border-[#0D0D0D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear repository search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#6E6E73] transition-colors hover:text-[#0D0D0D]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <label htmlFor="repo-sort-select" className="sr-only">
                Sort repositories
              </label>
              <select
                id="repo-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as RepositorySortKey)}
                className="min-h-[40px] appearance-none rounded-lg border border-[#DCDCD7] bg-white py-2 pr-9 pl-3.5 font-sans text-xs font-medium text-[#0D0D0D] transition-colors duration-150 hover:border-[#0D0D0D]/40 focus:border-[#0D0D0D] focus:outline-none"
              >
                <option value="updated">Sort: Recently updated</option>
                <option value="stars">Sort: Most starred</option>
                <option value="name">Sort: Name A–Z</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6E6E73]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Repository Archival List */}
        {filteredRepos.length === 0 ? (
          <div
            data-testid="repo-empty-state"
            className="mt-8 rounded-[16px] border border-[#E6E5E0] bg-white px-6 py-12 text-center"
          >
            <p className="font-serif text-xl text-[#0D0D0D]">
              No public repositories match your current filter.
            </p>
            <p className="mt-2 font-sans text-sm text-[#5C5C62]">
              Try clearing the search query or switching back to all CHORD-ai-org tracks.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full border border-[#DCDCD7] bg-[#FAF9F6] px-5 py-2 font-sans text-xs font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/40"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            data-testid="repo-list"
            className="mt-8 divide-y divide-[#E6E5E0] border-t border-b border-[#E6E5E0]"
          >
            {filteredRepos.map((repo) => {
              const isExpanded = expandedRepoName === repo.name;
              const isCopied = copiedRepoName === repo.name;
              const cloneCmd = buildGitCloneCommand(repo.name);

              const metaParts: string[] = [
                TRACK_LABEL_BY_ID[repo.track],
                ...(repo.language ? [repo.language] : []),
                ...(repo.license ? [repo.license] : []),
                `${repo.stars} ${repo.stars === 1 ? 'star' : 'stars'}`,
                `Updated ${formatArchivalDate(repo.pushedAt)}`,
              ];

              return (
                <article
                  key={repo.fullName}
                  data-testid={`repo-row-${repo.name}`}
                  className="py-6 transition-colors duration-150"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    {/* Primary Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-serif text-[1.35rem] font-normal leading-snug tracking-[-0.015em] text-[#0D0D0D]">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-baseline gap-1.5 transition-colors duration-150 hover:text-[#1F3A52]"
                          >
                            <span>{repo.name}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-[#726E66] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1F3A52]"
                              aria-hidden="true"
                            />
                          </a>
                        </h3>

                        <span className="font-mono text-xs text-[#726E66]">
                          {repo.fullName}
                        </span>
                      </div>

                      <p className="mt-2 max-w-[66ch] font-sans text-sm leading-[1.65] text-[#4A4A50]">
                        {repo.description}
                      </p>

                      {/* Zero-Pill Unboxed Metadata Line */}
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#6E6E73] tabular-nums">
                        {metaParts.map((part, idx) => (
                          <span key={part} className="inline-flex items-center gap-2">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-[#C7C4BC]">
                                ·
                              </span>
                            )}
                            <span>{part}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleCopyClone(repo.name)}
                        aria-label={`Copy git clone command for ${repo.name}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DCDCD7] bg-white px-3.5 py-2 font-sans text-xs font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/40"
                      >
                        {isCopied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-[#1F3A52]"
                              aria-hidden="true"
                            />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]"
                              aria-hidden="true"
                            />
                            <span>Copy clone</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRepoName((current) =>
                            current === repo.name ? null : repo.name
                          )
                        }
                        aria-expanded={isExpanded}
                        aria-label={`${isExpanded ? 'Hide' : 'Inspect'} details for ${repo.name}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E2DA] bg-[#FAF9F6] px-3.5 py-2 font-sans text-xs font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/30 hover:text-[#0D0D0D]"
                      >
                        <span>{isExpanded ? 'Hide details' : 'Inspect'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Archival Inspection Strip */}
                  {isExpanded && (
                    <div
                      data-testid={`repo-details-${repo.name}`}
                      className="mt-4 rounded-[12px] border border-[#E6E5E0] bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="min-w-0 flex-1">
                          <p className="font-sans text-[11px] font-medium text-[#6E6E73]">
                            Clone via HTTPS
                          </p>
                          <div className="mt-1.5 flex items-center justify-between gap-3 rounded-lg border border-[#E5E2DA] bg-[#F3F1EC] px-3.5 py-2.5">
                            <code className="overflow-x-auto font-mono text-xs text-[#161513] whitespace-nowrap">
                              {cloneCmd}
                            </code>
                            <button
                              type="button"
                              onClick={() => handleCopyClone(repo.name)}
                              aria-label={`Copy HTTPS command for ${repo.name}`}
                              className="shrink-0 font-sans text-xs font-medium text-[#1F3A52] whitespace-nowrap transition-opacity hover:opacity-75"
                            >
                              {isCopied ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                        </div>

                        <dl className="grid grid-cols-3 gap-4 border-t border-[#EFECE6] pt-3 sm:gap-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                          <div>
                            <dt className="font-sans text-[11px] text-[#6E6E73]">
                              Branch
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs text-[#0D0D0D]">
                              {repo.defaultBranch}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-sans text-[11px] text-[#6E6E73]">
                              Forks
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs text-[#0D0D0D] tabular-nums">
                              {repo.forks}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-sans text-[11px] text-[#6E6E73]">
                              Open Issues
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs text-[#0D0D0D] tabular-nums">
                              {repo.openIssues}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-3.5">
                        <p className="font-sans text-xs text-[#6E6E73]">
                          {repo.topics.length > 0
                            ? `Topics: ${repo.topics.join(' · ')}`
                            : `Ecosystem track: ${TRACK_LABEL_BY_ID[repo.track]}`}
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#4A4A50] transition-colors hover:text-[#0D0D0D]"
                            >
                              <span>Project homepage</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#1F3A52] transition-opacity hover:opacity-75"
                          >
                            <span>Open repository on GitHub</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Honest Forthcoming Open-Source Tracks Sub-band */}
        <div className="mt-14 pt-4">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-xl font-normal tracking-[-0.015em] text-[#0D0D0D] sm:text-2xl">
              Forthcoming Open-Source Tracks
            </h3>
            <p className="font-sans text-xs text-[#6E6E73]">
              Planned public releases listed transparently prior to initial repository cut.
            </p>
          </div>

          <div className="mt-5 divide-y divide-[#E6E5E0] border-t border-b border-[#E6E5E0]">
            {FORTHCOMING_OPEN_SOURCE_TRACKS.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-2.5 font-mono text-xs text-[#6E6E73] tabular-nums sm:col-span-3">
                  <span>{item.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.status}</span>
                </div>

                <div className="sm:col-span-4">
                  <p className="font-serif text-lg font-normal text-[#0D0D0D]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#726E66]">
                    {item.trackLabel}
                  </p>
                </div>

                <div className="sm:col-span-5">
                  <p className="font-sans text-sm leading-[1.6] text-[#4A4A50]">
                    {item.scope}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#726E66]">
                    {item.expectedArtifacts}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
