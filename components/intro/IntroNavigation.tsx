'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { INTRO_ACTS_MANIFEST } from '@/lib/navigation';
import {
  PORTAL_LIVE_DESTINATIONS,
  PORTAL_UPCOMING_SURFACES,
} from '@/lib/intro/portalData';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';

interface IntroNavigationProps {
  activeActIndex: number;
  onSelectAct: (index: number) => void;
  onBackToHome?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  tone?: 'light' | 'dark';
}

export function IntroNavigation({
  activeActIndex,
  onSelectAct,
  onBackToHome,
  tone = 'dark',
}: IntroNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isDarkSurface = tone === 'dark';

  return (
    <>
      {/* Top discreet bar — aligned with Main Website GlobalTopbar left/right rhythm */}
      <header
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-30 flex h-20 items-start justify-between px-5 pt-4 sm:px-8 lg:px-10 transition-colors duration-300',
          isDarkSurface
            ? 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
            : 'bg-gradient-to-b from-[#FAF7F0]/95 via-[#FAF7F0]/72 to-transparent'
        )}
      >
        <div className="pointer-events-auto">
          <ChordWordmark
            href="/"
            onClick={onBackToHome}
            tone={isDarkSurface ? 'light' : 'dark'}
          />
        </div>

        <div className="pointer-events-auto flex items-center gap-5">
          <Link
            href="/"
            onClick={onBackToHome}
            data-testid="intro-back-to-home"
            className={cn(
              'text-sm font-medium whitespace-nowrap transition-colors duration-200',
              isDarkSurface
                ? 'text-intro-ivory/90 hover:text-intro-ivory'
                : 'text-ink/85 hover:text-ink'
            )}
          >
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open site index"
            aria-expanded={menuOpen}
            className={cn(
              'inline-flex min-h-[36px] items-center gap-2 text-sm font-medium whitespace-nowrap transition-opacity duration-200 hover:opacity-75',
              isDarkSurface ? 'text-intro-ivory' : 'text-ink'
            )}
          >
            <span>Menu</span>
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Discreet 12-act vertical chapter rail (desktop) with crisp warm-ivory capsule backing */}
      <nav
        aria-label="Intro chapters"
        className={cn(
          'fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-full border px-2.5 py-3 shadow-xs transition-colors duration-300 sm:right-6 lg:right-8 md:flex',
          isDarkSurface
            ? 'border-white/12 bg-black/75'
            : 'border-ink/12 bg-[#FAF7F0]/94'
        )}
      >
        {INTRO_ACTS_MANIFEST.map((act) => {
          const isCurrent = act.index === activeActIndex;
          return (
            <button
              key={act.code}
              type="button"
              onClick={() => onSelectAct(act.index)}
              aria-label={`Act ${act.code}: ${act.title}`}
              aria-current={isCurrent ? 'step' : undefined}
              className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-offset-4"
            >
              <span
                className={cn(
                  'font-mono text-[11px] font-medium tabular-nums transition-opacity duration-200',
                  isCurrent
                    ? isDarkSurface
                      ? 'text-intro-ivory opacity-100'
                      : 'text-ink opacity-100'
                    : isDarkSurface
                      ? 'text-intro-muted opacity-0 group-hover:opacity-90'
                      : 'text-ink/75 opacity-0 group-hover:opacity-90'
                )}
              >
                {act.code}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'block h-[2px] rounded-full transition-all duration-300',
                  isCurrent
                    ? isDarkSurface
                      ? 'w-6 bg-intro-brass'
                      : 'w-6 bg-ink'
                    : isDarkSurface
                      ? 'w-2.5 bg-intro-ivory/40 group-hover:w-4 group-hover:bg-intro-ivory/80'
                      : 'w-2.5 bg-ink/35 group-hover:w-4 group-hover:bg-ink/75'
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile slim progress hairline at very top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] md:hidden"
      >
        <div
          className={cn(
            'h-full transition-all duration-200',
            isDarkSurface ? 'bg-intro-brass' : 'bg-accent'
          )}
          style={{
            width: `${((activeActIndex + 1) / INTRO_ACTS_MANIFEST.length) * 100}%`,
          }}
        />
      </div>

      {/* Full-screen architectural index overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="CHORD AI website directory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-intro-obsidian px-6 py-6 text-intro-ivory sm:px-10 sm:py-8"
          >
            <div className="flex items-center justify-between">
              <ChordWordmark
                href="/"
                onClick={(event) => {
                  setMenuOpen(false);
                  onBackToHome?.(event);
                }}
                tone="light"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close site index"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-sm text-intro-ivory transition-opacity hover:opacity-75"
              >
                <span>Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Main website sections"
              className="mx-auto w-full max-w-[960px] overflow-y-auto py-6"
            >
              <p className="mb-3 font-mono text-[11px] text-intro-muted">
                Available now
              </p>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {PORTAL_LIVE_DESTINATIONS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-5"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tabular-nums text-intro-muted">
                          {item.index}
                        </span>
                        <span className="font-serif text-3xl font-normal tracking-tight text-intro-ivory transition-colors group-hover:text-intro-brass sm:text-4xl">
                          {item.title}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="max-w-md text-sm text-intro-muted transition-colors group-hover:text-intro-ivory/85 sm:text-right">
                          {item.description}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-intro-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-intro-brass"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-xs">
                <span className="font-mono text-[11px] text-intro-muted/80">
                  In Planning
                </span>
                <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                  {PORTAL_UPCOMING_SURFACES.map((surface) => (
                    <li
                      key={surface.id}
                      className="cursor-default select-none text-intro-muted/55"
                    >
                      {surface.label}
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="flex items-center justify-between text-xs text-intro-muted">
              <span>CHORD AI</span>
              <Link
                href="/"
                onClick={(event) => {
                  setMenuOpen(false);
                  onBackToHome?.(event);
                }}
                className="inline-flex items-center gap-1.5 text-intro-ivory transition-colors hover:text-intro-brass"
              >
                <span>Enter CHORD AI Home</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
