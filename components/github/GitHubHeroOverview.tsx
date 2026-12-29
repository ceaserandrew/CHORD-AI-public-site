'use client';

import { ArrowDown, ArrowUpRight, RefreshCw } from 'lucide-react';
import {
  GITHUB_PAGE_MANIFESTO,
  formatArchivalDate,
  type GitHubHubPayload,
} from '@/lib/githubOpenSource';
import { PageContainer } from '@/components/layout/PageContainer';

interface GitHubHeroOverviewProps {
  hub: GitHubHubPayload;
  isRefreshing: boolean;
  refreshError: string | null;
  onRefresh: () => void;
}

export function GitHubHeroOverview({
  hub,
  isRefreshing,
  refreshError,
  onRefresh,
}: GitHubHeroOverviewProps) {
  const { organization, source, syncedAt, fallbackNote } = hub;
  const languagesText =
    organization.primaryLanguages.length > 0
      ? organization.primaryLanguages.join(' · ')
      : 'TypeScript · Python';

  return (
    <section
      aria-labelledby="github-hub-heading"
      data-testid="github-hero-overview"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6] pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 Columns — Archival Manifesto & Primary Organization CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6E6E73]">
              {GITHUB_PAGE_MANIFESTO.eyebrow}
            </p>

            <h1
              id="github-hub-heading"
              className="mt-3 max-w-[20ch] text-balance font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#0D0D0D]"
            >
              {GITHUB_PAGE_MANIFESTO.headline}
            </h1>

            <div className="mt-5 max-w-[62ch] space-y-3.5 font-sans text-[0.95rem] leading-[1.68] text-[#4A4A50] sm:text-[0.96875rem]">
              <p>{GITHUB_PAGE_MANIFESTO.lead}</p>
              <p className="text-[#5C5C62]">
                {GITHUB_PAGE_MANIFESTO.secondaryNote}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={organization.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
              >
                <span>Visit CHORD-ai-org on GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#repository-directory"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
              >
                <span>Browse Repositories</span>
                <ArrowDown
                  className="h-4 w-4 shrink-0 text-[#6E6E73]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right 5 Columns — Museum Accession Dossier for @CHORD-ai-org */}
          <aside
            aria-label="CHORD-ai-org GitHub organization profile"
            data-testid="github-org-dossier"
            className="rounded-[16px] border border-[#E6E5E0] bg-white p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
              <div>
                <p className="font-mono text-[11px] text-[#6E6E73]">
                  GitHub Organization
                </p>
                <a
                  href={organization.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-base font-medium text-[#0D0D0D] transition-colors duration-150 hover:text-[#1F3A52]"
                >
                  <span>@{organization.login}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                aria-label="Refresh live GitHub organization data"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E2DA] bg-[#FAF9F6] px-3 py-1.5 font-sans text-xs font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/30 hover:text-[#0D0D0D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isRefreshing ? 'Syncing' : 'Refresh'}</span>
              </button>
            </div>

            <dl className="mt-1 divide-y divide-[#EFECE6] text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-xs text-[#6E6E73]">
                  Public Repositories
                </dt>
                <dd
                  data-testid="org-public-repos-count"
                  className="font-mono text-sm font-medium text-[#0D0D0D] tabular-nums"
                >
                  {organization.publicRepos}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-xs text-[#6E6E73]">
                  Total Stars
                </dt>
                <dd className="font-mono text-sm font-medium text-[#0D0D0D] tabular-nums">
                  {organization.totalStars}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-xs text-[#6E6E73]">
                  Primary Stack
                </dt>
                <dd className="text-right font-mono text-xs text-[#4A4A50]">
                  {languagesText}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-xs text-[#6E6E73]">
                  Established
                </dt>
                <dd className="font-mono text-xs text-[#4A4A50] tabular-nums">
                  {formatArchivalDate(organization.createdAt)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 pt-3">
                <dt className="font-sans text-xs text-[#6E6E73]">
                  Catalog Source
                </dt>
                <dd
                  data-testid="org-catalog-source"
                  className="text-right font-mono text-xs text-[#4A4A50] tabular-nums"
                >
                  {source === 'live' ? 'Live GitHub API' : 'Verified Snapshot'} ·{' '}
                  {formatArchivalDate(syncedAt)}
                </dd>
              </div>
            </dl>

            {(fallbackNote || refreshError) && (
              <p
                role="status"
                className="mt-4 border-t border-[#EFECE6] pt-3.5 font-sans text-xs leading-relaxed text-[#6E6E73]"
              >
                {refreshError ?? fallbackNote}
              </p>
            )}
          </aside>
        </div>
      </PageContainer>
    </section>
  );
}
