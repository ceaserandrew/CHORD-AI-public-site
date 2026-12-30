'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  THYLAS_DELIVERABLES_GALLERY,
  THYLAS_USE_CASES,
  getThylasScreen,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
import { PageContainer } from '@/components/layout/PageContainer';

interface ThylasGalleryAndUseCasesProps {
  onExpandScreen: (
    screenId: ThylasScreenId,
    groupIds: readonly ThylasScreenId[],
    trigger: HTMLButtonElement | null
  ) => void;
}

const GALLERY_GROUP_IDS: readonly ThylasScreenId[] =
  THYLAS_DELIVERABLES_GALLERY.map((item) => item.screenId);

export function ThylasGalleryAndUseCases({
  onExpandScreen,
}: ThylasGalleryAndUseCasesProps) {
  return (
    <>
      {/* Section 10: Deliverables Gallery (3 Equally Weighted Finished Work Previews) */}
      <section
        aria-labelledby="deliverables-gallery-heading"
        data-testid="thylas-deliverables-section"
        className="border-b border-white/[0.07] bg-[#050506] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[620px]">
            <h2
              id="deliverables-gallery-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Finished workspace artifacts, ready for review and reuse.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {THYLAS_DELIVERABLES_GALLERY.map((item) => {
              const screen = getThylasScreen(item.screenId);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={(event) =>
                      onExpandScreen(
                        item.screenId,
                        GALLERY_GROUP_IDS,
                        event.currentTarget
                      )
                    }
                    aria-label={`Inspect ${item.title} full screen`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B0B0D] text-left transition-colors duration-200 hover:border-white/[0.2] focus-visible:outline-none"
                  >
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      sizes="(min-width: 768px) 32vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.14] bg-black/70 text-[#D4D4D8] backdrop-blur-sm transition-colors group-hover:border-white/30 group-hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] text-[#6E6E78]">
                        {item.category}
                      </p>
                      <h3 className="mt-1.5 font-sans text-lg font-medium leading-snug text-[#F5F5F4]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-sm leading-[1.68] text-[#8A8A93]">
                        {item.description}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-white/[0.07] pt-3.5 font-mono text-[11px] text-[#6E6E78] tabular-nums">
                      {item.meta} · {item.fileInfo}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Section 11: Use Cases Matrix (Quiet Hairline Grid — Zero Box-Inside-Box Clutter) */}
      <section
        aria-labelledby="use-cases-heading"
        data-testid="thylas-use-cases-section"
        className="bg-[#08080A] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[620px]">
            <h2
              id="use-cases-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Built for domains where evidence and lineage cannot drift.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-white/[0.08] pt-12 md:grid-cols-2 lg:grid-cols-3">
            {THYLAS_USE_CASES.map((uc) => (
              <article
                key={uc.id}
                className="flex flex-col justify-between border-b border-white/[0.07] pb-8"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#6E6E78]">
                    {uc.domain}
                  </p>

                  <h3 className="mt-2 font-sans text-lg font-medium leading-snug tracking-[-0.015em] text-[#F5F5F4]">
                    {uc.headline}
                  </h3>

                  <p className="mt-2.5 font-sans text-sm leading-[1.68] text-[#8A8A93]">
                    {uc.summary}
                  </p>
                </div>

                {/* Quiet Typographic Deliverable Spec — No Nested Card Frame */}
                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate font-mono text-xs text-[#D4D4D8]">
                      {uc.deliverableTitle}
                    </p>
                    <span className="shrink-0 font-mono text-[10px] text-[#6E6E78]">
                      {uc.deliverableMeta}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#71717A]">
                    {uc.deliverableLines.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Closing Quiet Continuation Strip — Independent Thylas & CHORD AI Identity */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 pt-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-sans text-lg font-medium text-[#F5F5F4]">
                Built by CHORD AI
              </p>
              <p className="mt-1 font-sans text-sm text-[#8A8A93]">
                Follow our open-source work or join the team building Thylas.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/company/careers"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#ECECEB] px-5 font-sans text-sm font-medium text-[#09090B] whitespace-nowrap transition-colors hover:bg-white"
              >
                <span>Join Founder Team</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/developers/open-source"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 font-sans text-sm font-medium text-[#E4E4E7] whitespace-nowrap transition-colors hover:border-white/[0.22] hover:text-white"
              >
                <span>CHORD on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
