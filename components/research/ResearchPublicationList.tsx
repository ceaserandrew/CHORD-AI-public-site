'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import type { ResearchListRow, ResearchPreviewPayload } from '@/lib/researchPortal';
import { ResearchPreviewModal } from './ResearchPreviewModal';

interface ResearchPublicationListProps {
  heading: string;
  subcopy?: string;
  rows: readonly ResearchListRow[];
  seeMoreHref?: string;
  seeMoreLabel?: string;
  emptyState?: React.ReactNode;
  sectionTestId?: string;
  embedded?: boolean;
}

export function ResearchPublicationList({
  heading,
  subcopy,
  rows,
  seeMoreHref,
  seeMoreLabel = 'See More',
  emptyState,
  sectionTestId = 'research-publication-list',
  embedded = false,
}: ResearchPublicationListProps) {
  const [activePreview, setActivePreview] = useState<ResearchPreviewPayload | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (payload: ResearchPreviewPayload, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setActivePreview(payload);
  };

  const handleClose = () => {
    setActivePreview(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const innerContent = (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Rail: Sticky Section Title + Optional See More Obsidian Pill */}
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <h2 className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#111315]">
            {heading}
          </h2>
          {subcopy && (
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5F6368]">
              {subcopy}
            </p>
          )}
          {seeMoreHref && (
            <Link
              href={seeMoreHref}
              className="mt-6 inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
            >
              {seeMoreLabel}
            </Link>
          )}
        </div>
      </div>

      {/* Right Rail: Hairline-Divided Publication / Protocol Rows */}
      <div className="lg:col-span-9">
        {rows.length === 0 ? (
          emptyState ?? (
            <div className="border-t border-[#E5E7EB] py-12 font-sans text-[15px] text-[#5F6368]">
              No matching entries found.
            </div>
          )
        ) : (
          <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
            {rows.map((row) => (
              <article
                key={row.id}
                data-testid={`research-row-${row.code.toLowerCase()}`}
                className="group -mx-3 flex flex-col justify-between gap-4 rounded-xl px-3 py-6 transition-colors duration-150 hover:bg-[#F8F9FA] sm:flex-row sm:items-center sm:gap-6 sm:py-7"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-[18px] leading-[1.35] font-normal tracking-[-0.015em] text-[#111315] sm:text-[19px]">
                    <button
                      type="button"
                      onClick={(event) => handleOpen(row.preview, event.currentTarget)}
                      className="text-left transition-colors duration-150 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                    >
                      {row.title}
                    </button>
                  </h3>

                  <p className="mt-2 font-sans text-[13px] leading-[1.55] text-[#5F6368]">
                    <span className="text-[#3C4043] underline decoration-[#C4C7CC] underline-offset-3">
                      {row.leadAttribution}
                    </span>
                    <span className="mx-1.5 text-[#9AA0A6]" aria-hidden="true">
                      ·
                    </span>
                    <span>{row.restAttribution}</span>
                  </p>

                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[12px] text-[#5F6368]">
                    <span className="font-mono text-[12px] text-[#3C4043] tabular-nums">
                      {row.code}
                    </span>
                    <span aria-hidden="true" className="text-[#C4C7CC]">
                      ·
                    </span>
                    <span>{row.venueOrLayer}</span>
                    <span aria-hidden="true" className="text-[#C4C7CC]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{row.year}</span>
                  </p>
                </div>

                <div className="shrink-0 sm:self-center">
                  <button
                    type="button"
                    data-testid={`preview-button-${row.code.toLowerCase()}`}
                    onClick={(event) => handleOpen(row.preview, event.currentTarget)}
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
  );

  return (
    <>
      {embedded ? (
        <div data-testid={sectionTestId}>{innerContent}</div>
      ) : (
        <section
          data-testid={sectionTestId}
          className="bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">{innerContent}</div>
        </section>
      )}

      <ResearchPreviewModal item={activePreview} onClose={handleClose} />
    </>
  );
}
