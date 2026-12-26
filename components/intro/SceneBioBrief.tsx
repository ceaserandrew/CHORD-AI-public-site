'use client';

import {
  useCallback,
  useEffect,
  useId,
  useReducer,
  useRef,
} from 'react';
import {
  BIO_TRANSITION_DURATION_MS,
  BIO_TRANSITION_EASING,
  HOVER_INTENT_DELAY_MS,
  INITIAL_BIO_BRIEF_STATE,
  isBioBriefOpen,
  reduceBioBriefState,
} from '@/lib/intro/bioBrief';
import { cn } from '@/lib/utils';

interface SceneBioBriefProps {
  actIndex: number;
  title: string;
  bioTag: string;
  bioBrief: string;
  tone: 'light' | 'dark';
  reducedMotion: boolean;
  variant: 'overlay3d' | 'editorial';
  onOpenChange?: (open: boolean) => void;
}

/**
 * Subtle editorial hover/focus/tap bio brief anchored to a scene title.
 * - 100ms hover-intent delay avoids flicker while scrolling across titles.
 * - Animates opacity 0->1 and translateY(6px->0) over 220ms cubic-bezier(0.16, 1, 0.3, 1).
 * - Supports keyboard focus-visible, Escape dismissal, and touch tap-to-toggle.
 */
export function SceneBioBrief({
  actIndex,
  title,
  bioTag,
  bioBrief,
  tone,
  reducedMotion,
  variant,
  onOpenChange,
}: SceneBioBriefProps) {
  const [state, dispatch] = useReducer(
    reduceBioBriefState,
    INITIAL_BIO_BRIEF_STATE
  );
  const bioId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const isOpen = isBioBriefOpen(state);
  const isDarkSurface = tone === 'dark';

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  // Reset bio brief cleanly whenever the active act changes
  useEffect(() => {
    clearHoverTimer();
    dispatch({ type: 'ACT_CHANGED' });
  }, [actIndex, clearHoverTimer]);

  // Notify parent (e.g. to subtly dim Act 01 CTAs or Act 12 subtitle while brief is visible)
  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  // Cancel pending hover-intent timer during active scroll to prevent accidental flicker
  useEffect(() => {
    const onScroll = () => {
      clearHoverTimer();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearHoverTimer();
    };
  }, [clearHoverTimer]);

  // Dismiss touch-pinned brief when tapping anywhere outside the title trigger
  useEffect(() => {
    if (!state.touchPinned) return;
    const onDocumentPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        clearHoverTimer();
        dispatch({ type: 'DISMISS' });
      }
    };
    document.addEventListener('pointerdown', onDocumentPointerDown);
    return () => {
      document.removeEventListener('pointerdown', onDocumentPointerDown);
    };
  }, [state.touchPinned, clearHoverTimer]);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    lastPointerTypeRef.current = event.pointerType || 'mouse';
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      dispatch({ type: 'HOVER_INTENT_FIRED' });
    }, HOVER_INTENT_DELAY_MS);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') return;
    clearHoverTimer();
    dispatch({ type: 'POINTER_LEAVE' });
  };

  const handleFocus = (event: React.FocusEvent<HTMLButtonElement>) => {
    let isFocusVisible = false;
    try {
      isFocusVisible = event.currentTarget.matches(':focus-visible');
    } catch {
      isFocusVisible = lastPointerTypeRef.current !== 'mouse';
    }
    if (isFocusVisible) {
      clearHoverTimer();
      dispatch({ type: 'FOCUS_VISIBLE' });
    }
  };

  const handleBlur = () => {
    clearHoverTimer();
    dispatch({ type: 'BLUR' });
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Touch tap-to-toggle or keyboard activation (Enter/Space yields detail === 0)
    if (lastPointerTypeRef.current === 'touch' || event.detail === 0) {
      clearHoverTimer();
      dispatch({ type: 'TOUCH_TAP' });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.stopPropagation();
      clearHoverTimer();
      dispatch({ type: 'DISMISS' });
    }
  };

  const transitionStyle: React.CSSProperties = {
    transitionProperty: 'opacity, transform',
    transitionDuration: `${BIO_TRANSITION_DURATION_MS}ms`,
    transitionTimingFunction: BIO_TRANSITION_EASING,
    opacity: isOpen ? 1 : 0,
    transform: isOpen || reducedMotion ? 'translate3d(0, 0, 0)' : 'translate3d(0, 6px, 0)',
  };

  const briefPanel = (
    <div
      id={bioId}
      role="region"
      aria-label={`${bioTag} scene brief`}
      aria-hidden={!isOpen}
      data-testid="scene-bio-brief"
      data-open={isOpen ? 'true' : 'false'}
      style={transitionStyle}
      className={cn(
        'pointer-events-none absolute z-30 w-max rounded-md px-3.5 py-2.5',
        variant === 'editorial'
          ? 'left-0 top-full mt-3 max-w-[min(86vw,36ch)] text-left md:bottom-0.5 md:left-full md:top-auto md:ml-8 md:mt-0 md:max-w-[min(34vw,36ch)]'
          : 'left-1/2 top-full mt-2.5 max-w-[min(86vw,36ch)] -translate-x-1/2 text-center sm:mt-3.5',
        variant === 'editorial'
          ? 'bg-[#FAF9F6]/88 text-[#161B22] backdrop-blur-[6px]'
          : isDarkSurface
            ? 'bg-[#12161C]/66 text-[#FAF7F0] shadow-[0_10px_32px_rgba(0,0,0,0.34)] backdrop-blur-[8px]'
            : 'bg-[#FAF8F3]/74 text-[#161B22] shadow-[0_10px_36px_rgba(250,248,243,0.92)] backdrop-blur-[8px]'
      )}
    >
      <p
        className={cn(
          'font-mono text-[10.5px] font-medium tracking-[0.14em]',
          isDarkSurface ? 'text-[#C6C0B4]' : 'text-[#596270]'
        )}
      >
        {bioTag}
      </p>
      <p
        className={cn(
          'mt-1.5 font-sans text-[13px] font-normal leading-[1.6] sm:text-[13.5px]',
          isDarkSurface ? 'text-[#F3EFE6]/92' : 'text-[#232A35]/92'
        )}
      >
        {bioBrief}
      </p>
    </div>
  );

  if (variant === 'editorial') {
    return (
      <div ref={containerRef} className="relative inline-block max-w-full">
        <h1 className="font-serif text-left text-[clamp(2.5rem,4.8vw,4.25rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#161B22] [text-wrap:balance]">
          <button
            type="button"
            data-testid="scene-title-trigger"
            aria-expanded={isOpen}
            aria-describedby={bioId}
            onPointerDown={handlePointerDown}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto cursor-default rounded-sm text-left [font:inherit] tracking-[inherit] text-inherit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#161B22]/35 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF9F6]"
          >
            {title}
          </button>
        </h1>
        {briefPanel}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-[53%]"
    >
      <button
        type="button"
        data-testid="scene-title-trigger"
        aria-label={`${title} — reveal scene brief`}
        aria-expanded={isOpen}
        aria-describedby={bioId}
        onPointerDown={handlePointerDown}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'pointer-events-auto block h-[clamp(6.5rem,17vh,11rem)] w-[min(82vw,660px)] cursor-default rounded-md bg-transparent focus-visible:outline-none sm:h-[clamp(10rem,23vh,15rem)]',
          isDarkSurface
            ? 'focus-visible:ring-1 focus-visible:ring-white/45 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent'
            : 'focus-visible:ring-1 focus-visible:ring-[#161B22]/30 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent'
        )}
      />
      {briefPanel}
    </div>
  );
}
