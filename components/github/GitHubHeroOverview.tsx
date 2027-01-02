'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronRight, GitBranch, RefreshCw, X } from 'lucide-react';
import {
  GITHUB_PAGE_MANIFESTO,
  formatArchivalDate,
  type GitHubHubPayload,
} from '@/lib/githubOpenSource';

interface GitHubHeroOverviewProps {
  hub: GitHubHubPayload;
  isRefreshing: boolean;
  refreshError: string | null;
  onDismissError: () => void;
  onRefresh: () => void;
}

export function GitHubHeroOverview({
  hub,
  isRefreshing,
  refreshError,
  onDismissError,
  onRefresh,
}: GitHubHeroOverviewProps) {
  const { organization, source, syncedAt, fallbackNote } = hub;
  const languagesText =
    organization.primaryLanguages.length > 0
      ? organization.primaryLanguages.join(' / ')
      : 'TypeScript / Python';

  return (
    <section
      aria-labelledby="github-hub-heading"
      data-testid="github-hero-overview"
      className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: 80px Circular Matte-Charcoal Domain Emblem */}
          <div className="lg:col-span-3">
            <div
              aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2B2F36] shadow-[0_8px_24px_rgba(17,19,21,0.08)]"
            >
              <GitBranch
                className="h-8 w-8 text-white stroke-[1.6]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-4 font-mono text-[12px] text-[#5F6368] tabular-nums">
              @{organization.login}
            </p>
            <p className="mt-1 font-mono text-[12px] text-[#71717A] tabular-nums">
              Est. {formatArchivalDate(organization.createdAt)}
            </p>
          </div>

          {/* Right Rail: Underlined Breadcrumb, Oversized DM Sans Headline, 2-Paragraph Overview & Inline Live Org Strip */}
          <div className="lg:col-span-9">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-sans text-[13px] text-[#5F6368]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Link
                  href="/"
                  className="underline decoration-[#9AA0A6] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
                >
                  Home
                </Link>
                <ChevronRight
                  className="h-3.5 w-3.5 text-[#9AA0A6]"
                  aria-hidden="true"
                />
              </span>

              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#5F6368]">Developers</span>
                <ChevronRight
                  className="h-3.5 w-3.5 text-[#9AA0A6]"
                  aria-hidden="true"
                />
              </span>

              <span className="text-[#111315]">GitHub</span>
            </nav>

            <h1
              id="github-hub-heading"
              className="mt-5 font-sans text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.03em] text-[#111315]"
            >
              Open Source &amp; GitHub
            </h1>

            <div className="mt-7 max-w-[68ch] space-y-5 font-sans text-[16px] leading-[1.7] text-[#3C4043] sm:text-[17px]">
              <p>{GITHUB_PAGE_MANIFESTO.lead}</p>
              <p>{GITHUB_PAGE_MANIFESTO.secondaryNote}</p>
            </div>

            {/* Unboxed Inline Organization Telemetry & Sync Strip */}
            <div className="mt-8 border-t border-[#E5E7EB] pt-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[12px] text-[#5F6368] tabular-nums">
                <span
                  data-testid="org-public-repos-count"
                  className="text-[#111315]"
                >
                  {organization.publicRepos} public repositories
                </span>
                <span aria-hidden="true" className="text-[#C4C7CC]">
                  ·
                </span>
                <span>{organization.totalStars} stars</span>
                <span aria-hidden="true" className="text-[#C4C7CC]">
                  ·
                </span>
                <span>{languagesText}</span>
                <span aria-hidden="true" className="text-[#C4C7CC]">
                  ·
                </span>
                <span data-testid="org-catalog-source">
                  {source === 'live' ? 'Live GitHub API' : 'Verified Snapshot'} ({formatArchivalDate(syncedAt)})
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={organization.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  <span>Visit CHORD-ai-org on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={isRefreshing}
                  aria-label="Refresh live GitHub organization data"
                  data-testid="refresh-github-button"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-4 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isRefreshing ? 'Syncing…' : 'Refresh'}</span>
                </button>
              </div>

              {(refreshError || fallbackNote) && (
                <div
                  role="status"
                  className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 font-sans text-[13px] leading-[1.55] text-[#5F6368]"
                >
                  <span>{refreshError ?? fallbackNote}</span>
                  {refreshError && (
                    <button
                      type="button"
                      onClick={onDismissError}
                      aria-label="Dismiss sync notice"
                      className="shrink-0 rounded-full p-1 text-[#5F6368] transition-colors hover:text-[#111315]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
