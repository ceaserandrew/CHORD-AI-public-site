'use client';

import { ChevronRight } from 'lucide-react';
import {
  ECOSYSTEM_LAYERS,
  computeTrackCounts,
  type ConcreteOpenSourceTrackId,
  type OpenSourceRepository,
  type OpenSourceTrackId,
} from '@/lib/githubOpenSource';

interface EcosystemMappingSectionProps {
  repositories: readonly OpenSourceRepository[];
  activeTrack: OpenSourceTrackId;
  onSelectTrack: (track: ConcreteOpenSourceTrackId) => void;
  onResetTrack: () => void;
}

export function EcosystemMappingSection({
  repositories,
  activeTrack,
  onSelectTrack,
  onResetTrack,
}: EcosystemMappingSectionProps) {
  const counts = computeTrackCounts(repositories);

  return (
    <section
      id="ecosystem-mapping"
      aria-labelledby="ecosystem-mapping-heading"
      data-testid="ecosystem-mapping-section"
      className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail */}
          <div className="lg:col-span-3">
            <h2
              id="ecosystem-mapping-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]"
            >
              Ecosystem Architecture
            </h2>
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
              Every public repository maps to one of four open layers. Select any
              layer to filter the repository directory above.
            </p>
            {activeTrack !== 'all' && (
              <button
                type="button"
                onClick={onResetTrack}
                className="mt-6 inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-5 font-sans text-[13px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA]"
              >
                Show All Tracks
              </button>
            )}
          </div>

          {/* Right Rail: 2-Column Rounded Outlined Ecosystem Directory Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9">
            {ECOSYSTEM_LAYERS.map((layer) => {
              const liveCount = counts[layer.trackId];
              const isSelected = activeTrack === layer.trackId;

              return (
                <button
                  key={layer.id}
                  type="button"
                  data-testid={`ecosystem-layer-${layer.id}`}
                  aria-pressed={isSelected}
                  aria-label={`Filter directory by ${layer.name} (${liveCount} ${liveCount === 1 ? 'repository' : 'repositories'})`}
                  onClick={() => onSelectTrack(layer.trackId)}
                  className={`group flex min-h-[126px] w-full items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315] ${
                    isSelected
                      ? 'border-[#111315] bg-[#F8F9FA]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#111315] hover:bg-[#F8F9FA]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#5F6368] tabular-nums">
                      {layer.index} · {layer.role} · {liveCount}{' '}
                      {liveCount === 1 ? 'repo' : 'repos'}
                    </p>
                    <h3 className="mt-1.5 font-sans text-[17px] font-normal tracking-[-0.015em] text-[#111315]">
                      {layer.name}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-[#5F6368]">
                      {layer.summary}
                    </p>
                  </div>

                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-[#5F6368] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#111315]"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
