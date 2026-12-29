'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  THYLAS_DELIVERABLES_GALLERY,
  THYLAS_USE_CASES,
  getThylasScreen,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
import { cn } from '@/lib/utils';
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
        className="border-b border-white/[0.08] bg-[#070709] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[660px]">
            <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
              Deliverables Gallery
            </p>
            <h2
              id="deliverables-gallery-heading"
              className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Finished workspace artifacts, ready for review and reuse.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {THYLAS_DELIVERABLES_GALLERY.map((item) => {
              const screen = getThylasScreen(item.screenId);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#0E0E12] transition-colors duration-200 hover:border-white/[0.2]"
                >
                  {/* Visual Artifact Preview Button -> Full-Screen Lightbox */}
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
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0A0A0D] text-left focus-visible:outline-none"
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
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.16] bg-black/75 text-[#E4E4E7] backdrop-blur-sm transition-colors group-hover:border-white/35 group-hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  {/* Finished Artifact Metadata & Description */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-[11px] text-[#E07850]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-normal leading-snug text-[#F5F5F4]">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-sans text-sm leading-[1.68] text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-1 border-t border-white/[0.07] pt-4 font-mono text-[11px]">
                      <p className="text-[#D4D4D8] tabular-nums">{item.meta}</p>
                      <p className="text-[#71717A]">{item.fileInfo}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Section 11: Use Cases Matrix (6 Content-Rich Domains in Varied Multi-Column Grid) */}
      <section
        aria-labelledby="use-cases-heading"
        data-testid="thylas-use-cases-section"
        className="bg-[#09090C] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[660px]">
              <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
                Use Cases Matrix
              </p>
              <h2
                id="use-cases-heading"
                className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
              >
                Built for domains where evidence and lineage cannot drift.
              </h2>
            </div>

            <Link
              href="/company/careers"
              className="group inline-flex min-h-[44px] items-center gap-1.5 self-start font-sans text-sm font-medium text-[#E4E4E7] whitespace-nowrap transition-colors hover:text-white lg:self-end"
            >
              <span>Build Thylas with the Founder Team</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Varied Asymmetric 12-Column Grid: Top 2 Wide Featured Domains (6+6), Bottom 4 Tighter Pairs (6+6 or 4-col stagger) */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            {THYLAS_USE_CASES.map((uc, idx) => {
              const spanClass =
                idx < 2
                  ? 'md:col-span-6'
                  : idx === 2 || idx === 5
                    ? 'md:col-span-7'
                    : 'md:col-span-5';
              return (
                <article
                  key={uc.id}
                  className={cn(
                    'flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0E0E12] p-6',
                    spanClass
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-[11px] text-[#E07850]">
                        {uc.domain}
                      </p>
                      <span className="font-mono text-[11px] text-[#71717A]">
                        {uc.modules}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-[1.375rem] font-normal leading-snug tracking-[-0.015em] text-[#F5F5F4]">
                      {uc.headline}
                    </h3>

                    <p className="mt-3 font-sans text-sm leading-[1.68] text-[#A1A1AA]">
                      {uc.summary}
                    </p>
                  </div>

                  {/* Realistic Mini Deliverable Preview inside Each Domain Block */}
                  <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#09090B] p-4">
                    <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.07] pb-2.5">
                      <p className="truncate font-mono text-xs font-medium text-[#E4E4E7]">
                        {uc.deliverableTitle}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] text-[#7E7E8A]">
                        {uc.deliverableMeta}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 font-sans text-xs leading-relaxed text-[#9E9EA8]">
                      {uc.deliverableLines.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#71717A]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Closing Quiet Continuation Strip */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="font-serif text-xl font-normal text-[#F5F5F4]">
                Continue exploring the CHORD stack
              </p>
              <p className="mt-1 font-sans text-sm text-[#8E8E98]">
                Thylas runs natively on Global Shared Context and open-source
                CHORD primitives.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/products/gsc"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5F5F4] px-5 py-2 font-sans text-sm font-medium text-[#09090B] whitespace-nowrap transition-colors hover:bg-white"
              >
                <span>Explore GSC</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developers/open-source"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.16] px-5 py-2 font-sans text-sm font-medium text-[#E4E4E7] whitespace-nowrap transition-colors hover:border-white/30 hover:text-white"
              >
                <span>CHORD on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
