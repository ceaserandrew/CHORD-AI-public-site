'use client';

import { Eye } from 'lucide-react';
import {
  FORTHCOMING_OPEN_SOURCE_TRACKS,
  type ForthcomingTrackSpec,
} from '@/lib/githubOpenSource';

interface ForthcomingTracksSectionProps {
  onOpenPreview: (track: ForthcomingTrackSpec, triggerEl: HTMLButtonElement) => void;
}

export function ForthcomingTracksSection({
  onOpenPreview,
}: ForthcomingTracksSectionProps) {
  return (
    <section
      id="forthcoming-releases"
      aria-labelledby="forthcoming-releases-heading"
      data-testid="forthcoming-tracks-section"
      className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail */}
          <div className="lg:col-span-3">
            <h2
              id="forthcoming-releases-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]"
            >
              Forthcoming Releases
            </h2>
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
              Planned public tracks listed transparently ahead of their initial
              repository cut under CHORD-ai-org.
            </p>
          </div>

          {/* Right Rail: Hairline-Divided Forthcoming Rows */}
          <div className="lg:col-span-9">
            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {FORTHCOMING_OPEN_SOURCE_TRACKS.map((item) => (
                <article
                  key={item.id}
                  data-testid={`forthcoming-row-${item.id}`}
                  className="group -mx-3 flex flex-col justify-between gap-4 rounded-xl px-3 py-6 transition-colors duration-150 hover:bg-[#F8F9FA] sm:flex-row sm:items-center sm:gap-6 sm:py-7"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-sans text-[18px] leading-[1.35] font-normal tracking-[-0.015em] text-[#111315] sm:text-[19px]">
                      <button
                        type="button"
                        onClick={(event) =>
                          onOpenPreview(item, event.currentTarget)
                        }
                        className="text-left transition-colors duration-150 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                      >
                        {item.title}
                      </button>
                    </h3>

                    <p className="mt-1.5 max-w-[66ch] font-sans text-[14px] leading-[1.6] text-[#5F6368]">
                      {item.scope}
                    </p>

                    <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[12px] text-[#5F6368]">
                      <span className="font-mono text-[12px] text-[#3C4043] tabular-nums">
                        {item.index}
                      </span>
                      <span aria-hidden="true" className="text-[#C4C7CC]">
                        ·
                      </span>
                      <span className="text-[#3C4043] underline decoration-[#C4C7CC] underline-offset-3">
                        {item.trackLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#C4C7CC]">
                        ·
                      </span>
                      <span className="font-mono text-[12px]">
                        {item.status}
                      </span>
                      <span aria-hidden="true" className="text-[#C4C7CC]">
                        ·
                      </span>
                      <span className="font-mono text-[12px]">
                        {item.expectedArtifacts}
                      </span>
                    </p>
                  </div>

                  <div className="shrink-0 sm:self-center">
                    <button
                      type="button"
                      data-testid={`preview-forthcoming-${item.id}`}
                      aria-label={`Preview forthcoming release ${item.title}`}
                      onClick={(event) =>
                        onOpenPreview(item, event.currentTarget)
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
          </div>
        </div>
      </div>
    </section>
  );
}
