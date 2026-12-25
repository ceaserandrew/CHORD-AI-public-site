'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { INTRO_ACTS_MANIFEST } from '@/lib/navigation';
import { IntroNavigation } from './IntroNavigation';
import { ResonanceMotif } from '@/components/brand/ResonanceMotif';

/**
 * Isolated IntroLayout shell established in Phase 1.
 *
 * Separates the Organic Kinetic Systems entrance cleanly from the minimalist
 * MainLayout. Phase 2 will mount the full 12-act WebGL/Canvas scroll-driven
 * morphogenesis and voiceover narration engine directly inside this shell.
 */
export function IntroLayout() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeActIndex, setActiveActIndex] = useState(0);

  useEffect(() => {
    if (searchParams.get('autostart') === '1') {
      router.replace('/research');
    }
  }, [searchParams, router]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        setActiveActIndex((prev) =>
          Math.min(prev + 1, INTRO_ACTS_MANIFEST.length - 1)
        );
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        setActiveActIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentAct = INTRO_ACTS_MANIFEST[activeActIndex];
  const isFinalAct = activeActIndex === INTRO_ACTS_MANIFEST.length - 1;

  return (
    <div
      data-layout="intro"
      data-act={currentAct.code}
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-intro-obsidian text-intro-ivory"
    >
      <IntroNavigation
        activeActIndex={activeActIndex}
        onSelectAct={setActiveActIndex}
        tone="dark"
      />

      {/* Subtle architectural resonance layer — placeholder substrate for Phase 2 generative engine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-14 flex items-center justify-center opacity-45 sm:bottom-20"
      >
        <div className="w-full max-w-[1280px] px-6">
          <ResonanceMotif
            variant={
              activeActIndex % 3 === 0
                ? 'arc'
                : activeActIndex % 3 === 1
                  ? 'lattice'
                  : 'constellation'
            }
            tone="intro"
          />
        </div>
      </div>

      {/* Central narrative composition */}
      <main className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-start px-6 py-28 sm:px-10 md:pr-24">
        <p className="font-mono text-xs tabular-nums tracking-[0.14em] text-intro-brass">
          ACT {currentAct.code} · {currentAct.world}
        </p>

        <div className="mt-6 min-h-[120px] sm:min-h-[144px]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentAct.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.35rem,5.4vw,4.6rem)] font-normal leading-[1.08] tracking-[-0.015em] text-intro-ivory [text-wrap:balance]"
            >
              {currentAct.referenceSlogan}
            </motion.h1>
          </AnimatePresence>
        </div>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-intro-muted sm:text-base">
          Different worlds. Different materials. Underlying structural
          connections. This architectural threshold previews the 12-act
          scroll-driven Organic Kinetic Systems sequence scheduled for Phase 2.
        </p>

        {/* Functional Phase 1 navigation & chapter stepping controls */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/research"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-intro-ivory px-5 py-2.5 text-sm font-medium text-intro-obsidian whitespace-nowrap transition-colors duration-150 hover:bg-white"
          >
            <span>Enter Main Website</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveActIndex((prev) => Math.max(prev - 1, 0))}
              disabled={activeActIndex === 0}
              aria-label="Previous act"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-intro-ivory transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveActIndex((prev) =>
                  Math.min(prev + 1, INTRO_ACTS_MANIFEST.length - 1)
                )
              }
              disabled={isFinalAct}
              aria-label="Next act"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-white/15 px-4 text-sm text-intro-ivory whitespace-nowrap transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span>Next Act</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
