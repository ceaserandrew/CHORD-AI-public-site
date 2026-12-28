'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { INTRO_ACTS_CONFIG } from '@/lib/intro/actsConfig';
import { NARRATIVE_ROUTE } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { SceneBioBrief } from '@/components/intro/SceneBioBrief';
import { useSharedNarrativeStage } from '@/components/intro/SharedNarrativeStageProvider';

const OPENING_ACT = INTRO_ACTS_CONFIG[0];

/**
 * Full-viewport Act 01 ("Discover the Patterns.") 3D Glazed Mosaic Tiles Hero.
 * Shares the persistent root-level Three.js WebGL stage with /narrative.
 */
export function HomeHeroMosaic() {
  const { profile, transitionPhase, registerArrowBindings, navigateSeamlessly } =
    useSharedNarrativeStage();

  const arrowHoveredRef = useRef(false);
  const arrowOverlayRef = useRef<HTMLDivElement | null>(null);
  const [bioOpen, setBioOpen] = useState(false);
  const [arrowHovered, setArrowHovered] = useState(false);

  const isExitingToNarrative = transitionPhase === 'exiting-to-narrative';

  useEffect(() => {
    return registerArrowBindings(arrowHoveredRef, arrowOverlayRef);
  }, [registerArrowBindings]);

  const handleScrollToOverview = () => {
    const target = document.getElementById('overview');
    if (target) {
      target.scrollIntoView({
        behavior: profile.reducedMotion ? 'auto' : 'smooth',
      });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: profile.reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      aria-label="CHORD AI — Discover the Patterns"
      data-testid="home-hero-mosaic"
      className="relative z-20 flex h-dvh min-h-[620px] w-full flex-col items-center justify-center overflow-hidden bg-transparent"
    >
      <div
        className={cn(
          'pointer-events-none relative z-20 flex h-full w-full max-w-[940px] flex-col items-center justify-center px-6 text-center transition-opacity duration-200 sm:px-12',
          isExitingToNarrative ? 'opacity-0' : 'opacity-100'
        )}
      >
        <h1 className="sr-only">{OPENING_ACT.referenceSlogan}</h1>

        <SceneBioBrief
          actIndex={OPENING_ACT.index}
          title={OPENING_ACT.referenceSlogan}
          bioTag={OPENING_ACT.bioTag}
          bioBrief={OPENING_ACT.bioBrief}
          tone="light"
          reducedMotion={profile.reducedMotion}
          variant="overlay3d"
          onOpenChange={setBioOpen}
        />
      </div>

      <div
        ref={arrowOverlayRef}
        className="pointer-events-none absolute left-0 top-0 z-20 opacity-0"
      >
        <div className="relative flex items-center justify-center">
          <Link
            href={NARRATIVE_ROUTE}
            aria-label="Enter the Narrative"
            data-testid="narrative-3d-arrow-link"
            onClick={(event) => {
              arrowHoveredRef.current = false;
              setArrowHovered(false);
              navigateSeamlessly(NARRATIVE_ROUTE, event);
            }}
            onPointerEnter={() => {
              arrowHoveredRef.current = true;
              setArrowHovered(true);
            }}
            onPointerLeave={() => {
              arrowHoveredRef.current = false;
              setArrowHovered(false);
            }}
            onFocus={() => {
              arrowHoveredRef.current = true;
              setArrowHovered(true);
            }}
            onBlur={() => {
              arrowHoveredRef.current = false;
              setArrowHovered(false);
            }}
            className={cn(
              'block h-24 w-44 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92622] sm:h-28 sm:w-52',
              isExitingToNarrative ? 'pointer-events-none' : 'pointer-events-auto'
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap select-none font-mono text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-200 [text-shadow:0_1px_12px_rgba(250,246,238,0.96)]',
              bioOpen || isExitingToNarrative
                ? 'translate-y-1 opacity-0'
                : arrowHovered
                  ? 'translate-y-0 text-[#8F1614] opacity-100'
                  : 'translate-y-0.5 text-[#161B22]/75 opacity-90'
            )}
          >
            Enter the Narrative
          </span>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={handleScrollToOverview}
        initial={profile.reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{
          opacity: bioOpen || isExitingToNarrative ? 0 : 1,
          y: isExitingToNarrative ? 8 : 0,
        }}
        transition={{ duration: profile.reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'absolute bottom-6 left-1/2 z-20 inline-flex min-h-[44px] -translate-x-1/2 cursor-pointer items-center gap-1.5 px-3 py-2 text-[0.75rem] font-medium tracking-[0.06em] text-[#161B22]/65 transition-colors duration-200 hover:text-[#161B22]',
          isExitingToNarrative ? 'pointer-events-none' : 'pointer-events-auto'
        )}
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.button>

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-canvas via-canvas/45 to-transparent transition-opacity duration-200',
          isExitingToNarrative ? 'opacity-0' : 'opacity-100'
        )}
      />
    </section>
  );
}
