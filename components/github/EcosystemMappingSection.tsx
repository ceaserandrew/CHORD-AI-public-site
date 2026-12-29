'use client';

import Link from 'next/link';
import { ArrowUpRight, Filter } from 'lucide-react';
import {
  ECOSYSTEM_LAYERS,
  computeTrackCounts,
  type ConcreteOpenSourceTrackId,
  type OpenSourceRepository,
  type OpenSourceTrackId,
} from '@/lib/githubOpenSource';
import { isRouteInPlanning } from '@/lib/navigation';
import { PageContainer } from '@/components/layout/PageContainer';

interface EcosystemMappingSectionProps {
  repositories: readonly OpenSourceRepository[];
  activeTrack: OpenSourceTrackId;
  onSelectTrack: (track: ConcreteOpenSourceTrackId) => void;
}

export function EcosystemMappingSection({
  repositories,
  activeTrack,
  onSelectTrack,
}: EcosystemMappingSectionProps) {
  const counts = computeTrackCounts(repositories);

  return (
    <section
      id="ecosystem-mapping"
      aria-labelledby="ecosystem-mapping-heading"
      data-testid="ecosystem-mapping-section"
      className="border-b border-[#E6E5E0] bg-[#FAF9F6] py-14 sm:py-16 lg:py-20"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 3 Columns — Editorial Index Framing */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6E6E73]">
              02 · Ecosystem Map
            </p>
            <h2
              id="ecosystem-mapping-heading"
              className="mt-2 font-serif text-2xl font-normal leading-[1.18] tracking-[-0.02em] text-[#0D0D0D] sm:text-[1.75rem]"
            >
              Architecture to Code
            </h2>
            <p className="mt-3 font-sans text-sm leading-[1.65] text-[#5C5C62]">
              Every public repository sits inside a four-layer architecture
              spanning workspaces, shared memory, reusable skills, and compact
              model research.
            </p>
          </div>

          {/* Right 9 Columns — 2x2 Gallery Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9">
            {ECOSYSTEM_LAYERS.map((layer) => {
              const liveCount = counts[layer.trackId];
              const isSelected = activeTrack === layer.trackId;
              const siteInPlanning = isRouteInPlanning(layer.siteHref);

              return (
                <article
                  key={layer.id}
                  data-testid={`ecosystem-layer-${layer.id}`}
                  className={`flex flex-col justify-between rounded-[16px] border bg-white p-6 transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#0D0D0D]'
                      : 'border-[#E6E5E0] hover:border-[#CFC9BD]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2 font-mono text-xs text-[#6E6E73] tabular-nums">
                        <span>{layer.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans text-xs text-[#6E6E73]">
                          {layer.role}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#726E66] tabular-nums">
                        {liveCount} {liveCount === 1 ? 'repo' : 'repos'}
                      </span>
                    </div>

                    <h3 className="mt-3 flex items-baseline gap-2 font-serif text-[1.45rem] font-normal leading-tight tracking-[-0.02em] text-[#0D0D0D]">
                      <span>{layer.name}</span>
                      <span
                        aria-hidden="true"
                        className="font-serif text-lg italic text-[#726E66]"
                      >
                        {layer.symbol}
                      </span>
                    </h3>

                    <p className="mt-2.5 font-sans text-sm leading-[1.66] text-[#4A4A50]">
                      {layer.summary}
                    </p>

                    <ul
                      aria-label={`Repositories in ${layer.name}`}
                      className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] leading-relaxed text-[#6E6E73]"
                    >
                      {layer.repoNames.map((repoName) => (
                        <li key={repoName}>{repoName}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectTrack(layer.trackId)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-sans text-xs font-medium text-[#1F3A52] whitespace-nowrap transition-opacity duration-150 hover:opacity-75"
                    >
                      <Filter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Filter in directory</span>
                    </button>

                    {siteInPlanning ? (
                      <span className="cursor-default select-none font-mono text-[11px] text-[#9A9AA2]">
                        {layer.siteLabel} · In Planning
                      </span>
                    ) : (
                      <Link
                        href={layer.siteHref}
                        className="inline-flex min-h-[36px] items-center gap-1 font-sans text-xs font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:text-[#0D0D0D]"
                      >
                        <span>{layer.siteLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#6E6E73]"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
