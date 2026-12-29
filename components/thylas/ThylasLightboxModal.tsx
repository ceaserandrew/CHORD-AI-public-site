'use client';

import { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  getThylasScreen,
  resolveLightboxIndex,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';

export interface LightboxState {
  activeId: ThylasScreenId;
  groupIds: readonly ThylasScreenId[];
}

interface ThylasLightboxModalProps {
  state: LightboxState | null;
  onSelect: (nextId: ThylasScreenId) => void;
  onClose: () => void;
}

export function ThylasLightboxModal({
  state,
  onSelect,
  onClose,
}: ThylasLightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!state) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (state.groupIds.length > 1) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          onSelect(resolveLightboxIndex(state.groupIds, state.activeId, 1));
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          onSelect(resolveLightboxIndex(state.groupIds, state.activeId, -1));
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [state, onClose, onSelect]);

  const activeScreen = state ? getThylasScreen(state.activeId) : null;
  const hasMultiple = Boolean(state && state.groupIds.length > 1);
  const activeIndex = state ? state.groupIds.indexOf(state.activeId) + 1 : 0;

  return (
    <AnimatePresence>
      {state && activeScreen && (
        <div
          key="thylas-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          data-testid="thylas-lightbox-modal"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
        >
          {/* Scrim */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/88 backdrop-blur-sm"
          />

          {/* Centered Inspection Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-[1320px] flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0D0D10] text-[#F5F5F4] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#121216] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <h2
                  id={titleId}
                  className="truncate font-sans text-sm font-medium text-[#F5F5F4]"
                >
                  {activeScreen.windowTitle}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-[#8E8E98] tabular-nums">
                  {activeScreen.module}
                  {hasMultiple
                    ? ` · View ${activeIndex} of ${state.groupIds.length}`
                    : ''}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onSelect(
                          resolveLightboxIndex(state.groupIds, state.activeId, -1)
                        )
                      }
                      aria-label="Previous Thylas view"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0B0E] text-[#D4D4D8] transition-colors hover:border-white/25 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSelect(
                          resolveLightboxIndex(state.groupIds, state.activeId, 1)
                        )
                      }
                      aria-label="Next Thylas view"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0B0E] text-[#D4D4D8] transition-colors hover:border-white/25 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close full-screen preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0B0E] text-[#D4D4D8] transition-colors hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Full-Resolution Image Canvas */}
            <div className="flex-1 overflow-auto bg-[#08080A] p-3 sm:p-5">
              <Image
                src={activeScreen.src}
                alt={activeScreen.alt}
                width={activeScreen.width}
                height={activeScreen.height}
                sizes="95vw"
                referrerPolicy="no-referrer"
                className="mx-auto block h-auto max-h-[70dvh] w-auto rounded-lg border border-white/[0.08] object-contain"
              />
            </div>

            {/* Caption & Highlights */}
            <div className="border-t border-white/[0.08] bg-[#111115] px-5 py-4 sm:px-6">
              <p className="font-sans text-sm leading-relaxed text-[#D4D4D8]">
                {activeScreen.caption}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5 font-sans text-xs text-[#8E8E98]">
                {activeScreen.highlights.map((item) => (
                  <span key={item}>· {item}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
