'use client';

import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Menu, Search } from 'lucide-react';
import {
  NARRATIVE_ROUTE,
  TOPBAR_SECTIONS,
  isExactRouteActive,
  isRouteInPlanning,
  isTopbarSectionActive,
  type TopbarSection,
} from '@/lib/navigation';
import {
  INITIAL_TOPBAR_STATE,
  TOPBAR_HOVER_CLOSE_DELAY_MS,
  TOPBAR_HOVER_OPEN_DELAY_MS,
  reduceTopbarState,
  type TopbarSectionId,
} from '@/lib/topbarState';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { useOptionalSharedNarrativeStage } from '@/components/intro/SharedNarrativeStageProvider';
import { PageContainer } from './PageContainer';
import { MobileNavigation } from './MobileNavigation';
import { TopbarSearchModal } from './TopbarSearchModal';

interface GlobalTopbarProps {
  /**
   * 'overlay': Used on the "/" homepage so the bar floats cleanly over the
   * Act 01 3D Glazed Mosaic Hero at scrollY=0, then settles into crisp white on scroll.
   * 'sticky': Standard sticky topbar on archival editorial interior pages.
   * 'white': Pure white (#FFFFFF) sticky gallery topbar for light flagship pages.
   * 'navy': Deep twilight navy (#081F3D) fixed-to-white scroll-aware topbar for OpenAI-style Careers Hero.
   * 'dark': Obsidian pure-black sticky topbar for dark flagship showcases (e.g., Thylas).
   */
  variant?: 'sticky' | 'overlay' | 'white' | 'navy' | 'dark';
  /** Optional single right-zone primary action link (e.g. "Download Thylas" or "Use Web App"). */
  actionLink?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export function GlobalTopbar({
  variant = 'sticky',
  actionLink,
}: GlobalTopbarProps) {
  const pathname = usePathname();
  const sharedStage = useOptionalSharedNarrativeStage();
  const [state, dispatch] = useReducer(reduceTopbarState, INITIAL_TOPBAR_STATE);
  const [scrolled, setScrolled] = useState(false);
  const [pastNavyHero, setPastNavyHero] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeSection: TopbarSection | null = state.activeSectionId
    ? TOPBAR_SECTIONS.find((s) => s.id === state.activeSectionId) ?? null
    : null;
  const isMegaOpen = activeSection !== null;

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  // Track subtle scroll depth for overlay-to-solid and navy-to-white transitions
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setPastNavyHero(y > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dismiss menus on route change
  useEffect(() => {
    clearTimers();
    dispatch({ type: 'DISMISS_ALL' });
  }, [pathname, clearTimers]);

  // Global keyboard shortcuts: Escape closes mega-menu; Cmd/Ctrl+K toggles search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        clearTimers();
        dispatch({ type: 'TOGGLE_SEARCH' });
        return;
      }

      if (event.key === 'Escape' && state.activeSectionId !== null) {
        const returnId = state.activeSectionId;
        clearTimers();
        dispatch({ type: 'CLOSE_SECTION' });
        setHoveredItemId(null);
        triggerRefs.current[returnId]?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.activeSectionId, clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleSectionPointerEnter = (sectionId: TopbarSectionId) => {
    clearTimers();
    setHoveredItemId(null);

    if (state.activeSectionId !== null) {
      // Instant 0ms horizontal switch once a panel is already open
      dispatch({ type: 'OPEN_SECTION', sectionId });
      return;
    }

    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      dispatch({ type: 'OPEN_SECTION', sectionId });
    }, TOPBAR_HOVER_OPEN_DELAY_MS);
  };

  const handleBarAreaPointerEnter = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleBarAreaPointerLeave = () => {
    clearTimers();
    if (state.activeSectionId === null) return;
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      dispatch({ type: 'CLOSE_SECTION' });
      setHoveredItemId(null);
    }, TOPBAR_HOVER_CLOSE_DELAY_MS);
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    sectionId: TopbarSectionId
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = TOPBAR_SECTIONS[(index + 1) % TOPBAR_SECTIONS.length];
      triggerRefs.current[next.id]?.focus();
      if (isMegaOpen) {
        dispatch({ type: 'OPEN_SECTION', sectionId: next.id });
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        TOPBAR_SECTIONS[
          (index - 1 + TOPBAR_SECTIONS.length) % TOPBAR_SECTIONS.length
        ];
      triggerRefs.current[prev.id]?.focus();
      if (isMegaOpen) {
        dispatch({ type: 'OPEN_SECTION', sectionId: prev.id });
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      dispatch({ type: 'OPEN_SECTION', sectionId });
    }
  };

  const handleLinkClick = () => {
    clearTimers();
    dispatch({ type: 'DISMISS_ALL' });
    setHoveredItemId(null);
  };

  const isNavySurface = variant === 'navy' && !pastNavyHero;
  const isDark = variant === 'dark' || isNavySurface;
  const isWhite =
    variant === 'white' ||
    (variant === 'navy' && pastNavyHero) ||
    (variant === 'sticky' && pathname === '/research');
  const isWide = variant === 'overlay' || isWhite || variant === 'navy' || variant === 'dark';
  const isOverlayHeroIdle =
    variant === 'overlay' && !scrolled && !isMegaOpen && !state.searchOpen;
  const isExitingToNarrative =
    variant === 'overlay' &&
    sharedStage?.transitionPhase === 'exiting-to-narrative';

  return (
    <>
      <div
        onPointerEnter={handleBarAreaPointerEnter}
        onPointerLeave={handleBarAreaPointerLeave}
        className={cn(
          'inset-x-0 top-0 z-50 transition-all duration-200 ease-out',
          variant === 'overlay' ? 'fixed' : 'sticky',
          isExitingToNarrative
            ? 'pointer-events-none -translate-y-2 opacity-0'
            : 'translate-y-0 opacity-100'
        )}
      >
        <header
          data-testid="global-topbar"
          data-mega-open={isMegaOpen ? 'true' : 'false'}
          data-surface-tone={isNavySurface ? 'navy' : isDark ? 'dark' : isWhite ? 'white' : 'canvas'}
          className={cn(
            'h-14 lg:h-16 transition-colors duration-200',
            isNavySurface
              ? isMegaOpen
                ? 'border-b border-transparent bg-[#081F3D]'
                : scrolled
                  ? 'border-b border-white/10 bg-[#081F3D]/95 backdrop-blur-md'
                  : 'border-b border-transparent bg-[#081F3D]'
              : isDark
                ? isMegaOpen
                  ? 'border-b border-transparent bg-black'
                  : scrolled
                    ? 'border-b border-white/10 bg-black/90 backdrop-blur-md'
                    : 'border-b border-transparent bg-black/75 backdrop-blur-md'
                : isMegaOpen
                  ? variant === 'overlay' || isWhite
                    ? 'border-b border-transparent bg-white'
                    : 'border-b border-transparent bg-canvas'
                  : isOverlayHeroIdle
                    ? 'border-b border-transparent bg-canvas/72 backdrop-blur-md'
                    : variant === 'overlay' || isWhite
                      ? scrolled
                        ? 'border-b border-[#ECECEF] bg-white/95 backdrop-blur-md'
                        : 'border-b border-transparent bg-white/95 backdrop-blur-md'
                      : 'border-b border-border-hairline/85 bg-canvas/94 backdrop-blur-md'
          )}
        >
          <PageContainer
            width={isWide ? 'wide' : 'default'}
            className="flex h-full items-center justify-between gap-8"
          >
            {/* Left-anchored editorial cluster: Brand wordmark + 5 primary sections + minimal Search */}
            <div className="flex h-full items-center gap-10">
              <ChordWordmark href="/" tone={isDark ? 'light' : 'dark'} />

              <nav
                aria-label="Primary navigation"
                className="hidden h-full items-center gap-7 lg:flex"
              >
                {TOPBAR_SECTIONS.map((section, idx) => {
                  const isSectionOpen = state.activeSectionId === section.id;
                  const isCurrentRoute = isTopbarSectionActive(
                    pathname,
                    section
                  );
                  const isEmphasized = isSectionOpen || isCurrentRoute;
                  const isDimmed = isMegaOpen && !isSectionOpen;

                  return (
                    <button
                      key={section.id}
                      ref={(node) => {
                        triggerRefs.current[section.id] = node;
                      }}
                      type="button"
                      aria-expanded={isSectionOpen}
                      aria-haspopup="true"
                      aria-controls={`topbar-panel-${section.id}`}
                      onPointerEnter={() =>
                        handleSectionPointerEnter(section.id)
                      }
                      onClick={() => {
                        clearTimers();
                        setHoveredItemId(null);
                        dispatch({
                          type: 'TOGGLE_SECTION',
                          sectionId: section.id,
                        });
                      }}
                      onKeyDown={(event) =>
                        handleTriggerKeyDown(event, idx, section.id)
                      }
                      className={cn(
                        'relative inline-flex h-full items-center text-[0.9375rem] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none',
                        isDark
                          ? isEmphasized
                            ? 'font-medium text-white'
                            : isDimmed
                              ? 'text-white/40 hover:text-white'
                              : 'text-white/75 hover:text-white'
                          : isEmphasized
                            ? 'font-medium text-ink'
                            : isDimmed
                              ? 'text-ink-muted hover:text-ink'
                              : 'text-ink-secondary hover:text-ink'
                      )}
                    >
                      {section.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[1.5px] transition-opacity duration-200',
                          isDark ? 'bg-white' : 'bg-ink',
                          isSectionOpen || isCurrentRoute
                            ? 'opacity-100'
                            : 'opacity-0'
                        )}
                      />
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    clearTimers();
                    dispatch({ type: 'OPEN_SEARCH' });
                  }}
                  aria-label="Search CHORD AI"
                  aria-expanded={state.searchOpen}
                  className={cn(
                    'ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150',
                    isDark
                      ? 'text-white/75 hover:bg-white/10 hover:text-white'
                      : 'text-ink-secondary hover:bg-surface-subtle/80 hover:text-ink'
                  )}
                >
                  <Search className="h-[17px] w-[17px]" aria-hidden="true" />
                </button>
              </nav>
            </div>

            {/* Optional Desktop Right Primary Action (single focal CTA on dark showcases) */}
            {actionLink && (
              <div className="hidden items-center shrink-0 lg:flex">
                {actionLink.external ? (
                  <a
                    href={actionLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
                      isDark
                        ? 'bg-white text-black hover:bg-white/90'
                        : 'bg-ink text-canvas hover:bg-accent'
                    )}
                  >
                    <span>{actionLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={actionLink.href}
                    className={cn(
                      'inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
                      isDark
                        ? 'bg-white text-black hover:bg-white/90'
                        : 'bg-ink text-canvas hover:bg-accent'
                    )}
                  >
                    <span>{actionLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}

            {/* Mobile right utility zone: Search icon + mobile menu button */}
            <div className="flex items-center gap-1 shrink-0 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  dispatch({ type: 'OPEN_SEARCH' });
                }}
                aria-label="Search CHORD AI"
                aria-expanded={state.searchOpen}
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors duration-150',
                  isDark
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : 'text-ink-secondary hover:bg-surface-subtle/80 hover:text-ink'
                )}
              >
                <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  dispatch({ type: 'OPEN_MOBILE' });
                }}
                aria-label="Open navigation menu"
                aria-expanded={state.mobileOpen}
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors',
                  isDark
                    ? 'text-white hover:bg-white/10'
                    : 'text-ink hover:bg-surface-subtle'
                )}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </PageContainer>
        </header>

        {/* Full-Width Two-Column Editorial Mega-Menu Drawer (inspired by visual reference) */}
        <AnimatePresence>
          {activeSection && (
            <motion.div
              key="topbar-mega-sheet"
              id={`topbar-panel-${activeSection.id}`}
              data-testid="topbar-mega-menu"
              role="region"
              aria-label={`${activeSection.label} menu`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'hidden border-b lg:block',
                isNavySurface
                  ? 'border-white/10 bg-[#081F3D] text-white shadow-[0_24px_48px_rgba(4,13,27,0.45)]'
                  : isDark
                    ? 'border-white/10 bg-[#09090B] text-white shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                    : variant === 'overlay' || isWhite
                      ? 'border-[#ECECEF] bg-white shadow-[0_18px_40px_rgba(22,21,19,0.06)]'
                      : 'border-border-hairline bg-canvas shadow-[0_18px_40px_rgba(22,21,19,0.06)]'
              )}
            >
              <PageContainer
                width={isWide ? 'wide' : 'default'}
                className="pt-8 pb-12"
              >
                <div className="grid grid-cols-12 gap-10">
                  {/* Left Primary Column — Large-Scale Editorial Navigation Links */}
                  <div className="col-span-5">
                    <p
                      className={cn(
                        'text-xs',
                        isDark ? 'text-white/50' : 'text-ink-muted'
                      )}
                    >
                      {activeSection.exploreHeading}
                    </p>
                    <ul
                      className="mt-5 space-y-3"
                      onPointerLeave={() => setHoveredItemId(null)}
                    >
                      {activeSection.items.map((item) => {
                        const inPlanning = isRouteInPlanning(item.href);
                        const isHovered = hoveredItemId === item.id;
                        const isCurrentSub = isExactRouteActive(pathname, item.href);
                        const isMuted =
                          hoveredItemId !== null && !isHovered;

                        if (inPlanning) {
                          return (
                            <li key={item.id}>
                              <span
                                aria-disabled="true"
                                className={cn(
                                  'inline-flex cursor-default flex-wrap items-baseline gap-x-3 font-sans text-[1.75rem] font-medium leading-[1.2] tracking-[-0.025em] select-none xl:text-[1.95rem]',
                                  isDark ? 'text-white/25' : 'text-[#A1A1AA]'
                                )}
                              >
                                <span>{item.label}</span>
                                <span
                                  className={cn(
                                    'font-sans text-xs font-normal tracking-normal',
                                    isDark ? 'text-white/30' : 'text-[#A1A1AA]'
                                  )}
                                >
                                  In Planning
                                </span>
                              </span>
                            </li>
                          );
                        }

                        return (
                          <li key={item.id}>
                            <Link
                              href={item.href}
                              aria-current={isCurrentSub ? 'page' : undefined}
                              onClick={handleLinkClick}
                              onPointerEnter={() => setHoveredItemId(item.id)}
                              onFocus={() => setHoveredItemId(item.id)}
                              className={cn(
                                'inline-block font-sans text-[1.75rem] font-medium leading-[1.2] tracking-[-0.025em] transition-opacity duration-150 xl:text-[1.95rem]',
                                isDark
                                  ? isCurrentSub
                                    ? 'text-[#7DD3FC]'
                                    : 'text-white'
                                  : isCurrentSub
                                    ? 'text-accent'
                                    : 'text-ink',
                                isMuted ? 'opacity-35' : 'opacity-100'
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Right Contextual Column — Concise Non-Redundant Positioning Lines */}
                  <div className="col-span-6 col-start-6">
                    <p
                      className={cn(
                        'text-xs',
                        isDark ? 'text-white/50' : 'text-ink-muted'
                      )}
                    >
                      {activeSection.contextHeading}
                    </p>
                    <ul
                      className="mt-5 space-y-3.5"
                      onPointerLeave={() => setHoveredItemId(null)}
                    >
                      {activeSection.items.map((item) => {
                        const inPlanning = isRouteInPlanning(item.href);
                        const isHighlighted = hoveredItemId === item.id;
                        const isDimmed =
                          hoveredItemId !== null && !isHighlighted;

                        if (inPlanning) {
                          return (
                            <li key={`${item.id}-context`}>
                              <span
                                aria-disabled="true"
                                className={cn(
                                  'inline-block cursor-default text-[0.9375rem] font-normal leading-[1.45] select-none',
                                  isDark ? 'text-white/25' : 'text-[#A1A1AA]'
                                )}
                              >
                                {item.positioning}
                                <span className="mx-2" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-xs">In Planning</span>
                              </span>
                            </li>
                          );
                        }

                        return (
                          <li key={`${item.id}-context`}>
                            <Link
                              href={item.href}
                              onClick={handleLinkClick}
                              onPointerEnter={() => setHoveredItemId(item.id)}
                              onFocus={() => setHoveredItemId(item.id)}
                              className={cn(
                                'inline-block text-[0.9375rem] font-medium leading-[1.45] transition-all duration-150',
                                isDark
                                  ? isHighlighted
                                    ? 'text-white'
                                    : isDimmed
                                      ? 'text-white/35'
                                      : 'text-white/80 hover:text-white'
                                  : isHighlighted
                                    ? 'text-ink'
                                    : isDimmed
                                      ? 'text-ink-muted opacity-55'
                                      : 'text-ink/85 hover:text-ink'
                              )}
                            >
                              {item.positioning}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    {activeSection.id === 'enterprise' && (
                      <div
                        className={cn(
                          'mt-7 border-t pt-5',
                          isDark ? 'border-white/10' : 'border-border-hairline'
                        )}
                      >
                        <Link
                          href="/enterprise"
                          onClick={handleLinkClick}
                          className={cn(
                            'group inline-flex items-center gap-2 text-sm font-medium transition-colors',
                            isDark
                              ? 'text-white hover:text-[#7DD3FC]'
                              : 'text-ink hover:text-accent'
                          )}
                        >
                          <span>Explore CHORD for Business</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    )}

                    {activeSection.id === 'company' && (
                      <div
                        className={cn(
                          'mt-7 border-t pt-5',
                          isDark ? 'border-white/10' : 'border-border-hairline'
                        )}
                      >
                        <Link
                          href={NARRATIVE_ROUTE}
                          onClick={(event) => {
                            handleLinkClick();
                            sharedStage?.navigateSeamlessly(NARRATIVE_ROUTE, event);
                          }}
                          className={cn(
                            'group inline-flex items-center gap-2 text-sm font-medium transition-colors',
                            isDark
                              ? 'text-white hover:text-[#7DD3FC]'
                              : 'text-ink hover:text-accent'
                          )}
                        >
                          <span>Enter the Narrative</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </PageContainer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle page backdrop scrim while desktop Mega-Menu is open */}
      <AnimatePresence>
        {isMegaOpen && (
          <motion.div
            key="topbar-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onMouseDown={() => {
              clearTimers();
              dispatch({ type: 'CLOSE_SECTION' });
              setHoveredItemId(null);
            }}
            className="fixed inset-0 z-40 hidden bg-ink/12 lg:block"
          />
        )}
      </AnimatePresence>

      <TopbarSearchModal
        isOpen={state.searchOpen}
        onClose={() => dispatch({ type: 'CLOSE_SEARCH' })}
      />

      <MobileNavigation
        isOpen={state.mobileOpen}
        onClose={() => dispatch({ type: 'CLOSE_MOBILE' })}
      />
    </>
  );
}
