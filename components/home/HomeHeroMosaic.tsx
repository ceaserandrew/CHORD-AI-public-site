'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { INTRO_ACTS_CONFIG } from '@/lib/intro/actsConfig';
import {
  getPerformanceProfile,
  type DevicePerformanceProfile,
} from '@/lib/intro/softwareGl';
import { NARRATIVE_ROUTE } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import type { SharedIntroFrameRef } from '@/components/intro/IntroShaderLayer';
import { IntroThreeStage } from '@/components/intro/IntroThreeStage';
import { SceneBioBrief } from '@/components/intro/SceneBioBrief';

const SERVER_PROFILE: DevicePerformanceProfile = {
  isSoftwareGl: true,
  isMobile: false,
  reducedMotion: false,
  dpr: 1,
  particleScale: 0.65,
};

let cachedHeroProfile: DevicePerformanceProfile | null = null;
function subscribeHeroProfile(onStoreChange: () => void) {
  const onResize = () => {
    cachedHeroProfile = getPerformanceProfile();
    onStoreChange();
  };
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}
function getClientHeroProfile(): DevicePerformanceProfile {
  if (!cachedHeroProfile) {
    cachedHeroProfile = getPerformanceProfile();
  }
  return cachedHeroProfile;
}
function getServerHeroProfile(): DevicePerformanceProfile {
  return SERVER_PROFILE;
}

const OPENING_ACT = INTRO_ACTS_CONFIG[0];

/**
 * Full-viewport Act 01 ("Discover the Patterns.") 3D Glazed Mosaic Tiles Hero.
 * - Scrolling down naturally enters the editorial overview homepage below.
 * - Clicking "Enter the Narrative" launches the 12-scene interactive onboarding (/narrative).
 */
export function HomeHeroMosaic() {
  const heroRef = useRef<HTMLElement | null>(null);
  const arrowHoveredRef = useRef(false);
  const arrowOverlayRef = useRef<HTMLDivElement | null>(null);
  const [bioOpen, setBioOpen] = useState(false);
  const [arrowHovered, setArrowHovered] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  const profile = useSyncExternalStore(
    subscribeHeroProfile,
    getClientHeroProfile,
    getServerHeroProfile
  );

  const frameRef = useRef<SharedIntroFrameRef>({
    progress: 0,
    velocity: 0,
    pointerX: 720,
    pointerY: 450,
    pointerActive: false,
    voiceEnergy: 0,
    stutterOffset: 0,
    stutterDesaturate: 0,
  });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      frameRef.current.pointerX = event.clientX;
      frameRef.current.pointerY = event.clientY;
      frameRef.current.pointerActive = true;
    };
    const onPointerLeave = () => {
      frameRef.current.pointerActive = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  // Pause 3D Hero rendering cleanly when the user scrolls down into the editorial homepage
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeroVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      ref={heroRef}
      aria-label="CHORD AI — Discover the Patterns"
      className="relative flex h-dvh min-h-[620px] w-full flex-col items-center justify-center overflow-hidden bg-[#FAF6EE]"
    >
      {/* Preserved Act 01 3D Glazed Mosaic Tiles WebGL viewport with in-scene 3D crimson arrow */}
      <IntroThreeStage
        frameRef={frameRef}
        profile={profile}
        positioned="absolute"
        active={heroVisible}
        showNarrativeArrow
        narrativeArrowHoveredRef={arrowHoveredRef}
        narrativeArrowOverlayRef={arrowOverlayRef}
      />

      {/* Semantic HTML Overlay: accessible H1 & title hover bio brief */}
      <div className="pointer-events-none relative z-20 flex h-full w-full max-w-[940px] flex-col items-center justify-center px-6 text-center sm:px-12">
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

      {/* Zero-GC projected accessible hit target & whisper-quiet caption locked onto the 3D red arrow */}
      <div
        ref={arrowOverlayRef}
        className="pointer-events-none absolute left-0 top-0 z-20 opacity-0"
      >
        <div className="relative flex items-center justify-center">
          <Link
            href={NARRATIVE_ROUTE}
            aria-label="Enter the Narrative"
            data-testid="narrative-3d-arrow-link"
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
            className="pointer-events-auto block h-24 w-44 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92622] sm:h-28 sm:w-52"
          />
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap select-none font-mono text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-200 [text-shadow:0_1px_12px_rgba(250,246,238,0.96)]',
              bioOpen
                ? 'opacity-0'
                : arrowHovered
                  ? 'translate-y-0 text-[#8F1614] opacity-100'
                  : 'translate-y-0.5 text-[#161B22]/75 opacity-90'
            )}
          >
            Enter the Narrative
          </span>
        </div>
      </div>

      {/* Subtle borderless scroll-down cue to enter the editorial overview below */}
      <button
        type="button"
        onClick={handleScrollToOverview}
        className={cn(
          'pointer-events-auto absolute bottom-6 left-1/2 z-20 inline-flex min-h-[44px] -translate-x-1/2 cursor-pointer items-center gap-1.5 px-3 py-2 text-[0.75rem] font-medium tracking-[0.06em] text-[#161B22]/65 transition-all duration-200 hover:text-[#161B22]',
          bioOpen ? 'opacity-0' : 'opacity-100'
        )}
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {/* Subtle warm fade into the editorial canvas below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-canvas via-canvas/45 to-transparent"
      />
    </section>
  );
}
