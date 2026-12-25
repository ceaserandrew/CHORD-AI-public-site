'use client';

import Link from 'next/link';
import { ArrowDown, ArrowRight, Volume2 } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '@/lib/navigation';
import type { IntroActDetail } from '@/lib/intro/actsConfig';
import { rgbToCss, type RgbTuple } from '@/lib/intro/scrollMath';
import { cn } from '@/lib/utils';

interface IntroSloganStageProps {
  act: IntroActDetail;
  tone: 'light' | 'dark';
  scrimDivRef: React.RefObject<HTMLDivElement | null>;
  contentDivRef: React.RefObject<HTMLDivElement | null>;
  initialScrimColor: RgbTuple;
  initialScrimOpacity: number;
  voiceEnabled: boolean;
  onEnableVoice: () => void;
  onScrollToNext: () => void;
}

export function IntroSloganStage({
  act,
  tone,
  scrimDivRef,
  contentDivRef,
  initialScrimColor,
  initialScrimOpacity,
  voiceEnabled,
  onEnableVoice,
  onScrollToNext,
}: IntroSloganStageProps) {
  const isDarkSurface = tone === 'dark';
  const isOpeningAct = act.index === 0;
  const isPortalAct = act.index === 11;

  return (
    <main
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center px-6 sm:px-10 md:px-20"
    >
      {/* Adaptive feathered radial scrim ensuring WCAG AA contrast across every visual world */}
      <div
        ref={scrimDivRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 68% 48% at 50% 50%, ${rgbToCss(
            initialScrimColor,
            initialScrimOpacity
          )} 0%, ${rgbToCss(initialScrimColor, initialScrimOpacity * 0.48)} 48%, transparent 82%)`,
        }}
      />

      <div
        ref={contentDivRef}
        className={cn(
          'relative z-10 w-full will-change-transform',
          isPortalAct ? 'max-w-[920px]' : 'max-w-[880px] text-center'
        )}
      >
        {/* Quiet editorial act marker */}
        <p
          className={cn(
            'font-mono text-[11px] tabular-nums tracking-[0.14em]',
            isPortalAct ? 'text-left' : 'text-center',
            isDarkSurface ? 'text-intro-brass' : 'text-accent'
          )}
        >
          ACT {act.code} · {act.title}
        </p>

        {/* Dominant Anthropic Serif slogan */}
        <h1
          className={cn(
            'mt-5 font-serif font-normal leading-[1.08] [text-wrap:balance]',
            isPortalAct
              ? 'text-left text-[clamp(2.35rem,4.6vw,4rem)] tracking-[-0.02em] text-ink'
              : isDarkSurface
                ? 'text-[clamp(2.35rem,5.4vw,4.75rem)] tracking-[0.005em] text-intro-ivory'
                : 'text-[clamp(2.35rem,5.4vw,4.75rem)] tracking-[-0.02em] text-ink'
          )}
        >
          {act.referenceSlogan}
        </h1>

        {/* Subtle one-line spatial descriptor */}
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed sm:text-[0.9375rem]',
            isPortalAct
              ? 'max-w-xl text-left text-ink-secondary'
              : 'mx-auto max-w-lg text-center',
            !isPortalAct &&
              (isDarkSurface ? 'text-intro-muted' : 'text-ink-secondary')
          )}
        >
          {act.subtitle}
        </p>

        {/* Act 01 invitation: optional voice activation + scroll cue */}
        {isOpeningAct && (
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
            {!voiceEnabled && (
              <button
                type="button"
                onClick={onEnableVoice}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Enable Voice Narration</span>
              </button>
            )}

            <button
              type="button"
              onClick={onScrollToNext}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-ink/20 bg-canvas/70 px-4 py-2.5 text-sm text-ink whitespace-nowrap backdrop-blur-sm transition-colors duration-150 hover:border-ink/45 hover:bg-canvas"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Act 12 Editorial Portal: seamless transition into the minimalist Main Website */}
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
