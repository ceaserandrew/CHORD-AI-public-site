'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { isRouteInPlanning } from '@/lib/navigation';
import type { ResearchPreviewPayload } from '@/lib/researchPortal';

interface ResearchPreviewModalProps {
  item: ResearchPreviewPayload | null;
  onClose: () => void;
}

export function ResearchPreviewModal({ item, onClose }: ResearchPreviewModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const isCopied = item !== null && copiedId === item.id;

  const handleCopyCitation = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(item.citationText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = item.citationText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === item.id ? null : current));
    }, 2000);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="research-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/55 px-4 py-6 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-preview-modal-title"
            data-testid="research-preview-modal"
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[86vh] w-full max-w-[640px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-[#111315] shadow-[0_24px_70px_rgba(17,19,21,0.18)]"
          >
            {/* Pinned Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E7EB] bg-white px-6 py-5 sm:px-7">
              <div>
                <p className="font-mono text-[12px] text-[#5F6368] tabular-nums">
                  {item.code} · {item.categoryLabel} · {item.statusLabel} ({item.year})
                </p>
                <h2
                  id="research-preview-modal-title"
                  className="mt-2 font-sans text-[20px] leading-[1.3] font-medium tracking-[-0.02em] text-[#111315] sm:text-[22px]"
                >
                  {item.title}
                </h2>
                <p className="mt-1.5 font-sans text-[13px] text-[#5F6368]">
                  {item.authorsLine}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#5F6368] transition-colors duration-150 hover:border-[#111315] hover:text-[#111315]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-7">
              <div>
                <p className="font-sans text-[12px] font-medium text-[#5F6368]">Abstract</p>
                <p className="mt-2 font-sans text-[15px] leading-[1.7] text-[#3C4043]">
                  {item.summary}
                </p>
              </div>

              <div className="border-t border-[#E5E7EB] pt-5">
                <p className="font-sans text-[12px] font-medium text-[#5F6368]">
                  {item.bulletsHeading}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-[14px] leading-[1.65] text-[#3C4043]"
                    >
                      <span className="mt-0.5 font-mono text-[11px] text-[#9AA0A6] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.relatedSystems.length > 0 && (
                <div className="border-t border-[#E5E7EB] pt-5">
                  <p className="font-sans text-[12px] font-medium text-[#5F6368]">
                    Connected Systems & Threads
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    {item.relatedSystems.map((sys) => {
                      const planned = isRouteInPlanning(sys.href);
                      if (planned) {
                        return (
                          <span
                            key={sys.name}
                            className="inline-flex items-baseline gap-1.5 font-sans text-[13px] text-[#71717A]"
                          >
                            <span>{sys.name}</span>
                            <span className="font-mono text-[11px] text-[#9AA0A6]">
                              · In Planning
                            </span>
                          </span>
                        );
                      }
                      return (
                        <Link
                          key={sys.name}
                          href={sys.href}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 font-sans text-[13px] font-medium text-[#111315] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:decoration-[#111315]"
                        >
                          <span>{sys.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Citation Block */}
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-[12px] font-medium text-[#3C4043]">
                    Citation Reference
                  </span>
                  <button
                    type="button"
                    data-testid="copy-citation-button"
                    onClick={handleCopyCitation}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 font-sans text-[12px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-[11px] leading-[1.6] text-[#4B5563]">
                  {item.citationText}
                </pre>
              </div>
            </div>

            {/* Pinned Footer */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#E5E7EB] bg-white px-6 py-4 sm:px-7">
              <Link
                href="/research/reports"
                onClick={onClose}
                className="font-sans text-[13px] font-medium text-[#3C4043] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
              >
                Browse all technical reports
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#111315] px-6 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
