'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  INTRO_ACTS_MANIFEST,
  MAIN_NAV_ITEMS,
  type IntroActSpec,
} from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';

interface IntroNavigationProps {
  activeActIndex: number;
  onSelectAct: (index: number) => void;
  tone?: 'light' | 'dark';
}

export function IntroNavigation({
  activeActIndex,
  onSelectAct,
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

  const activeAct: IntroActSpec =
    INTRO_ACTS_MANIFEST[activeActIndex] ?? INTRO_ACTS_MANIFEST[0];

  const isDarkSurface = tone === 'dark';

  return (
    <>
      {/* Top discreet bar — no conventional dominant chrome */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="pointer-events-auto">
          <ChordWordmark href="/" tone={isDarkSurface ? 'light' : 'dark'} />
        </div>

        <div className="pointer-events-auto flex items-center gap-6">
          <Link
            href="/research"
            className={cn(
              'text-sm whitespace-nowrap transition-opacity duration-200 hover:opacity-70',
              isDarkSurface ? 'text-intro-muted hover:text-intro-ivory' : 'text-ink-secondary hover:text-ink'
            )}
          >
            Skip Intro
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open site index"
            aria-expanded={menuOpen}
            className={cn(
              'inline-flex min-h-[40px] items-center gap-2 text-sm whitespace-nowrap transition-opacity duration-200 hover:opacity-75',
              isDarkSurface ? 'text-intro-ivory' : 'text-ink'
            )}
          >
            <span>Menu</span>
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Discreet 12-act vertical chapter rail (desktop) */}
      <nav
        aria-label="Intro chapters"
        className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 sm:right-10 md:flex"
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
              className="group flex items-center gap-3 py-0.5 focus-visible:outline-offset-4"
            >
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums transition-opacity duration-200',
                  isCurrent
                    ? isDarkSurface
                      ? 'text-intro-ivory opacity-100'
                      : 'text-ink opacity-100'
                    : isDarkSurface
                      ? 'text-intro-muted opacity-0 group-hover:opacity-80'
                      : 'text-ink-muted opacity-0 group-hover:opacity-80'
                )}
              >
                {act.code}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'block h-[1.5px] transition-all duration-300',
                  isCurrent
                    ? 'w-7 bg-intro-brass'
                    : isDarkSurface
                      ? 'w-3 bg-intro-ivory/30 group-hover:w-5 group-hover:bg-intro-ivory/70'
                      : 'w-3 bg-ink/25 group-hover:w-5 group-hover:bg-ink/60'
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Bottom-right act readout */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-30 flex items-center gap-3 sm:bottom-8 sm:right-10">
        <span
          className={cn(
            'text-xs',
            isDarkSurface ? 'text-intro-muted' : 'text-ink-muted'
          )}
        >
          {activeAct.title}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'h-px w-6',
            isDarkSurface ? 'bg-intro-ivory/25' : 'bg-ink/20'
          )}
        />
        <span
          className={cn(
            'font-mono text-xs tabular-nums',
            isDarkSurface ? 'text-intro-ivory' : 'text-ink'
          )}
        >
          {activeAct.code} / 12
        </span>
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
              <ChordWordmark href="/" tone="light" />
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
              className="mx-auto w-full max-w-[960px] py-8"
            >
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {MAIN_NAV_ITEMS.map((item, idx) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex flex-col gap-1 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-6"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tabular-nums text-intro-muted">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-3xl font-normal tracking-tight text-intro-ivory transition-colors group-hover:text-intro-brass sm:text-4xl">
                          {item.label}
                        </span>
                      </div>
                      <span className="max-w-md text-sm text-intro-muted transition-colors group-hover:text-intro-ivory/85 sm:text-right">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-between text-xs text-intro-muted">
              <span>CHORD AI</span>
              <Link
                href="/research"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-intro-ivory transition-colors hover:text-intro-brass"
              >
                <span>Enter Main Website</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
