'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { NARRATIVE_ROUTE } from '@/lib/navigation';
import {
  getPerformanceProfile,
  type DevicePerformanceProfile,
} from '@/lib/intro/softwareGl';
import {
  computeHomeStageScrollTransform,
  computeSeamlessTransitionPlan,
  isShared3DStageRoute,
  resolveSharedStageMode,
  type SeamlessTransitionPhase,
  type SharedStageMode,
} from '@/lib/intro/transitionState';
import type { SharedIntroFrameRef } from './IntroShaderLayer';
import { IntroThreeStage } from './IntroThreeStage';

const SERVER_PROFILE: DevicePerformanceProfile = {
  isSoftwareGl: true,
  isMobile: false,
  reducedMotion: false,
  dpr: 1,
  particleScale: 0.65,
};

let cachedSharedProfile: DevicePerformanceProfile | null = null;
function subscribeSharedProfile(onStoreChange: () => void) {
  const onResize = () => {
    cachedSharedProfile = getPerformanceProfile();
    onStoreChange();
  };
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}
function getClientSharedProfile(): DevicePerformanceProfile {
  if (!cachedSharedProfile) {
    cachedSharedProfile = getPerformanceProfile();
  }
  return cachedSharedProfile;
}
function getServerSharedProfile(): DevicePerformanceProfile {
  return SERVER_PROFILE;
}

interface SharedNarrativeStageContextValue {
  mode: SharedStageMode;
  profile: DevicePerformanceProfile;
  frameRef: React.RefObject<SharedIntroFrameRef>;
  transitionPhase: SeamlessTransitionPhase;
  registerArrowBindings: (
    hoveredRef: React.RefObject<boolean>,
    overlayRef: React.RefObject<HTMLDivElement | null>
  ) => () => void;
  navigateSeamlessly: (
    targetHref: '/' | typeof NARRATIVE_ROUTE,
    event?: React.MouseEvent<HTMLElement>
  ) => boolean;
}

const SharedNarrativeStageContext =
  createContext<SharedNarrativeStageContextValue | null>(null);

export function useSharedNarrativeStage(): SharedNarrativeStageContextValue {
  const ctx = useContext(SharedNarrativeStageContext);
  if (!ctx) {
    throw new Error(
      'useSharedNarrativeStage must be used inside SharedNarrativeStageProvider'
    );
  }
  return ctx;
}

export function useOptionalSharedNarrativeStage(): SharedNarrativeStageContextValue | null {
  return useContext(SharedNarrativeStageContext);
}

interface TransitionMeta {
  phase: SeamlessTransitionPhase;
  sourcePathname: string;
}

/**
 * Persistent Root-Level Shared 3D WebGL Stage Provider.
 * Keeps a single Three.js WebGL context alive across / and /narrative so
 * switching between the homepage hero and the 12-act narrative is completely seamless.
 */
export function SharedNarrativeStageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const profile = useSyncExternalStore(
    subscribeSharedProfile,
    getClientSharedProfile,
    getServerSharedProfile
  );

  const mode = resolveSharedStageMode(pathname);
  const stageMounted = isShared3DStageRoute(pathname);

  const [transitionMeta, setTransitionMeta] = useState<TransitionMeta>({
    phase: 'idle',
    sourcePathname: '',
  });
  const [veilState, setVeilState] = useState<{
    visible: boolean;
    durationMs: number;
    targetPathname: string | null;
  }>({
    visible: false,
    durationMs: 220,
    targetPathname: null,
  });

  const transitionPhase: SeamlessTransitionPhase =
    transitionMeta.sourcePathname === (pathname ?? '')
      ? transitionMeta.phase
      : 'idle';

  const frameRef = useRef<SharedIntroFrameRef>({
    progress: 0,
    velocity: 0,
    pointerX: 720,
    pointerY: 450,
    pointerActive: false,
    voiceEnergy: 0,
    stutterOffset: 0,
    stutterDesaturate: 0,
    transitionImpulseZ: 0,
    snapCameraNextFrame: false,
  });

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const stageActiveRef = useRef<boolean>(true);
  const arrowHoveredProxyRef = useRef<boolean>(false);
  const arrowOverlayProxyRef = useRef<HTMLDivElement | null>(null);
  const boundHoveredSourceRef = useRef<React.RefObject<boolean> | null>(null);
  const boundOverlaySourceRef = useRef<React.RefObject<HTMLDivElement | null> | null>(null);
  const pendingTimerRef = useRef<number | null>(null);
  const veilClearTimerRef = useRef<number | null>(null);
  const previousPathnameRef = useRef<string | null>(pathname);

  const registerArrowBindings = useCallback(
    (
      hoveredRef: React.RefObject<boolean>,
      overlayRef: React.RefObject<HTMLDivElement | null>
    ) => {
      boundHoveredSourceRef.current = hoveredRef;
      boundOverlaySourceRef.current = overlayRef;
      arrowOverlayProxyRef.current = overlayRef.current;

      const syncHover = () => {
        arrowHoveredProxyRef.current = Boolean(boundHoveredSourceRef.current?.current);
        arrowOverlayProxyRef.current = boundOverlaySourceRef.current?.current ?? null;
      };
      syncHover();
      const intervalId = window.setInterval(syncHover, 50);

      return () => {
        window.clearInterval(intervalId);
        if (boundHoveredSourceRef.current === hoveredRef) {
          boundHoveredSourceRef.current = null;
          arrowHoveredProxyRef.current = false;
        }
        if (boundOverlaySourceRef.current === overlayRef) {
          boundOverlaySourceRef.current = null;
          arrowOverlayProxyRef.current = null;
        }
      };
    },
    []
  );

  useEffect(() => {
    if (mode === 'home') {
      router.prefetch(NARRATIVE_ROUTE);
    } else if (mode === 'narrative') {
      router.prefetch('/');
    }
  }, [mode, router]);

  useEffect(() => {
    if (!stageMounted) return;

    const onPointerMove = (event: PointerEvent) => {
      frameRef.current.pointerX = event.clientX;
      frameRef.current.pointerY = event.clientY;
      frameRef.current.pointerActive = true;
      if (boundHoveredSourceRef.current) {
        arrowHoveredProxyRef.current = Boolean(boundHoveredSourceRef.current.current);
      }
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
  }, [stageMounted]);

  useEffect(() => {
    if (!stageMounted) return;

    const applyScrollSync = () => {
      const { translateY, isRenderActive } = computeHomeStageScrollTransform({
        mode,
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
      });
      stageActiveRef.current = isRenderActive;
      const wrapper = stageWrapperRef.current;
      if (wrapper) {
        wrapper.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    };

    const prev = previousPathnameRef.current;
    if (prev !== pathname) {
      if (mode === 'home') {
        frameRef.current.progress = 0;
        frameRef.current.velocity = 0;
        frameRef.current.voiceEnergy = 0;
        frameRef.current.stutterOffset = 0;
        frameRef.current.stutterDesaturate = 0;
      } else if (mode === 'narrative' && prev === '/') {
        frameRef.current.progress = 0;
        frameRef.current.velocity = 0;
      }
      previousPathnameRef.current = pathname;
    }

    applyScrollSync();
    window.addEventListener('scroll', applyScrollSync, { passive: true });
    window.addEventListener('resize', applyScrollSync, { passive: true });
    return () => {
      window.removeEventListener('scroll', applyScrollSync);
      window.removeEventListener('resize', applyScrollSync);
    };
  }, [mode, pathname, stageMounted]);

  useEffect(() => {
    if (!veilState.visible || !veilState.targetPathname) return;
    if (pathname !== veilState.targetPathname) return;

    if (veilClearTimerRef.current !== null) {
      window.clearTimeout(veilClearTimerRef.current);
    }
    veilClearTimerRef.current = window.setTimeout(() => {
      veilClearTimerRef.current = null;
      setVeilState((prev) => ({
        ...prev,
        visible: false,
        targetPathname: null,
      }));
    }, 60);

    return () => {
      if (veilClearTimerRef.current !== null) {
        window.clearTimeout(veilClearTimerRef.current);
        veilClearTimerRef.current = null;
      }
    };
  }, [pathname, veilState.visible, veilState.targetPathname]);

  useEffect(() => {
    return () => {
      if (pendingTimerRef.current !== null) {
        window.clearTimeout(pendingTimerRef.current);
      }
      if (veilClearTimerRef.current !== null) {
        window.clearTimeout(veilClearTimerRef.current);
      }
    };
  }, []);

  const navigateSeamlessly = useCallback(
    (
      targetHref: '/' | typeof NARRATIVE_ROUTE,
      event?: React.MouseEvent<HTMLElement>
    ): boolean => {
      if (
        event &&
        (event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0)
      ) {
        return false;
      }

      const plan = computeSeamlessTransitionPlan({
        fromPathname: pathname,
        toHref: targetHref,
        currentScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
        currentProgress: frameRef.current.progress,
        reducedMotion: profile.reducedMotion,
      });

      if (plan.direction === 'none') {
        return false;
      }

      event?.preventDefault();

      if (pendingTimerRef.current !== null) {
        window.clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = null;
      }

      const currentPath = pathname ?? '';
      const nextPhase: SeamlessTransitionPhase =
        plan.direction === 'home-to-narrative'
          ? 'exiting-to-narrative'
          : 'exiting-to-home';

      setTransitionMeta({
        phase: nextPhase,
        sourcePathname: currentPath,
      });

      if (plan.cameraImpulseZ !== 0) {
        frameRef.current.transitionImpulseZ = plan.cameraImpulseZ;
      }

      if (plan.useOpticalVeil) {
        setVeilState({
          visible: true,
          durationMs: plan.veilFadeOutMs,
          targetPathname: targetHref,
        });
      }

      const commitNavigation = () => {
        pendingTimerRef.current = null;
        if (plan.shouldResetProgress) {
          frameRef.current.progress = 0;
          frameRef.current.velocity = 0;
          frameRef.current.stutterOffset = 0;
          frameRef.current.stutterDesaturate = 0;
          if (plan.useOpticalVeil) {
            frameRef.current.snapCameraNextFrame = true;
          }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (stageWrapperRef.current) {
          stageWrapperRef.current.style.transform = 'translate3d(0, 0px, 0)';
        }
        stageActiveRef.current = true;
        router.push(targetHref, { scroll: true });
      };

      if (plan.leadOutMs <= 0) {
        commitNavigation();
      } else {
        pendingTimerRef.current = window.setTimeout(
          commitNavigation,
          plan.leadOutMs
        );
      }

      return true;
    },
    [pathname, profile.reducedMotion, router]
  );

  const showNarrativeArrow =
    (mode === 'home' && transitionPhase !== 'exiting-to-narrative') ||
    transitionPhase === 'exiting-to-home';

  return (
    <SharedNarrativeStageContext.Provider
      value={{
        mode,
        profile,
        frameRef,
        transitionPhase,
        registerArrowBindings,
        navigateSeamlessly,
      }}
    >
      {stageMounted && (
        <IntroThreeStage
          frameRef={frameRef}
          profile={profile}
          positioned="fixed"
          activeRefOverride={stageActiveRef}
          showNarrativeArrow={showNarrativeArrow}
          narrativeArrowHoveredRef={arrowHoveredProxyRef}
          narrativeArrowOverlayRef={arrowOverlayProxyRef}
          stageWrapperRef={stageWrapperRef}
          stageMode={mode}
          transitionPhase={transitionPhase}
        />
      )}

      {children}

      <div
        aria-hidden="true"
        data-testid="narrative-optical-veil"
        data-visible={veilState.visible ? 'true' : 'false'}
        style={{
          transitionDuration: `${veilState.visible ? 190 : veilState.durationMs}ms`,
        }}
        className={
          veilState.visible
            ? 'pointer-events-auto fixed inset-0 z-[60] bg-[#FAF6EE] opacity-100 transition-opacity ease-out'
            : 'pointer-events-none fixed inset-0 z-[60] bg-[#FAF6EE] opacity-0 transition-opacity ease-out'
        }
      />
    </SharedNarrativeStageContext.Provider>
  );
}
