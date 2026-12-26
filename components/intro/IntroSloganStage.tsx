'use client';

import Link from 'next/link';
import { ArrowDown, ArrowRight, Volume2 } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '@/lib/navigation';
import type { IntroActDetail } from '@/lib/intro/actsConfig';
import { cn } from '@/lib/utils';

interface IntroSloganStageProps {
  act: IntroActDetail;
  contentDivRef: React.RefObject<HTMLDivElement | null>;
  voiceEnabled: boolean;
  onEnableVoice: () => void;
  onScrollToNext: () => void;
}

/**
 * Semantic HTML Overlay Stage (z-20).
 * Acts 01–11 render their monumental Anthropic Serif slogans natively inside the
 * Three.js 3D WebGL world so foreground 3D wildflowers, fern fronds, ceramic mosaic
 * blocks, and glossy hexagonal columns genuinely occlude the typography in the real
 * GPU Z-buffer ("字在花丛后面"). An accessible sr-only <h1> stays synchronized for
 * assistive tech, while Act 01 CTAs and Act 12's full Editorial Portal render in native DOM.
 */
export function IntroSloganStage({
  act,
  contentDivRef,
  voiceEnabled,
  onEnableVoice,
  onScrollToNext,
}: IntroSloganStageProps) {
  const isOpeningAct = act.index === 0;
  const isPortalAct = act.index === 11;

  return (
    <main
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center px-6 sm:px-12 md:px-24"
    >
      <div
        ref={contentDivRef}
        className={cn(
          'relative z-10 w-full will-change-transform',
          isPortalAct ? 'max-w-[920px]' : 'max-w-[940px] text-center'
        )}
      >
        <h1
          className={cn(
            isPortalAct
              ? 'font-serif text-left text-[clamp(2.5rem,4.8vw,4.25rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#161B22] [text-wrap:balance]'
              : 'sr-only'
          )}
        >
          {act.referenceSlogan}
        </h1>

        {isPortalAct && (
          <p className="mt-4 max-w-xl text-left text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
            {act.subtitle}
          </p>
        )}

        {/* Act 01 interactive entry cue anchored cleanly beneath the 3D headline */}
        {isOpeningAct && (
          <div className="pointer-events-auto mt-[28vh] flex flex-wrap items-center justify-center gap-3.5 sm:mt-[30vh]">
            {!voiceEnabled && (
              <button
                type="button"
                onClick={onEnableVoice}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#161B22] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF7F0] whitespace-nowrap shadow-sm transition-colors duration-150 hover:bg-accent"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enable Voice Narration</span>
              </button>
            )}

            <button
              type="button"
              onClick={onScrollToNext}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#161B22]/22 bg-[#FAF7F0]/95 px-4 py-2 text-xs font-medium text-[#161B22] whitespace-nowrap shadow-sm transition-colors duration-150 hover:border-[#161B22]/45 hover:bg-[#FAF7F0]"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Act 12 Editorial Portal: seamless entry into the minimalist Main Website */}
        {isPortalAct && (
          <nav
            aria-label="Enter CHORD AI main website"
            className="pointer-events-auto mt-10 border-t border-border-hairline"
          >
            <ul className="divide-y divide-border-hairline border-b border-border-hairline">
              {MAIN_NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-4.5"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-2xl font-normal text-ink transition-colors group-hover:text-accent sm:text-[1.65rem]">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="max-w-md text-xs text-ink-secondary sm:text-right sm:text-sm">
                        {item.description}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </main>
  );
}
