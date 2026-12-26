'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { INTRO_ACTS_CONFIG, MAX_INTRO_PROGRESS } from '@/lib/intro/actsConfig';
import {
  IntroAudioEngine,
  type VoiceEngineStatus,
} from '@/lib/intro/audioEngine';
import {
  computeSloganVisibility,
  computeStutterPhase,
  dampProgress,
  interpolateActTheme,
  mapActToScrollY,
  mapScrollToProgress,
  shouldTriggerVoiceDwell,
} from '@/lib/intro/scrollMath';
import {
  getPerformanceProfile,
  type DevicePerformanceProfile,
} from '@/lib/intro/softwareGl';
import { IntroAudioControls } from './IntroAudioControls';
import { IntroNavigation } from './IntroNavigation';
import type { SharedIntroFrameRef } from './IntroShaderLayer';
import { IntroSloganStage } from './IntroSloganStage';
import { IntroThreeStage } from './IntroThreeStage';

interface CoarseStageState {
  nearestAct: number;
  uiTone: 'light' | 'dark';
}

const SERVER_PROFILE: DevicePerformanceProfile = {
  isSoftwareGl: true,
  isMobile: false,
  reducedMotion: false,
  dpr: 1,
  particleScale: 0.65,
};

let cachedClientProfile: DevicePerformanceProfile | null = null;
function subscribeProfile(onStoreChange: () => void) {
  const onResize = () => {
    cachedClientProfile = getPerformanceProfile();
    onStoreChange();
  };
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}
function getClientProfileSnapshot(): DevicePerformanceProfile {
  if (!cachedClientProfile) {
    cachedClientProfile = getPerformanceProfile();
  }
  return cachedClientProfile;
}
function getServerProfileSnapshot(): DevicePerformanceProfile {
  return SERVER_PROFILE;
}

const INITIAL_THEME = interpolateActTheme(0);

export function IntroExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sloganContentRef = useRef<HTMLDivElement | null>(null);

  const profile = useSyncExternalStore(
    subscribeProfile,
    getClientProfileSnapshot,
    getServerProfileSnapshot
  );

  const [stage, setStage] = useState<CoarseStageState>({
    nearestAct: INITIAL_THEME.nearestAct,
    uiTone: INITIAL_THEME.uiTone,
  });
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceEngineStatus>('off');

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

  const audioRef = useRef<IntroAudioEngine | null>(null);
  const voiceEnabledRef = useRef(false);
  const lastSpokenActRef = useRef<number | null>(null);
  const dwellActRef = useRef<number>(0);
  const dwellMsRef = useRef<number>(0);
  const coarseStageRef = useRef<CoarseStageState>(stage);
  const hasInitializedDomRef = useRef(false);

  useEffect(() => {
    if (searchParams.get('autostart') === '1') {
      router.replace('/research');
    }
  }, [searchParams, router]);

  useEffect(() => {
    const engine = new IntroAudioEngine((nextStatus) => {
      setVoiceStatus(nextStatus);
    });
    audioRef.current = engine;
    return () => {
      engine.dispose();
      audioRef.current = null;
    };
  }, []);

  const getMaxScrollableHeight = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }
    return Math.max(1, track.offsetHeight - window.innerHeight);
  }, []);

  const scrollToAct = useCallback(
    (actIndex: number) => {
      const clamped = Math.max(0, Math.min(MAX_INTRO_PROGRESS, actIndex));
      const targetY = mapActToScrollY(clamped, getMaxScrollableHeight());
      window.scrollTo({
        top: targetY,
        behavior: profile.reducedMotion ? 'auto' : 'smooth',
      });
    },
    [getMaxScrollableHeight, profile.reducedMotion]
  );

  const handleToggleVoice = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;

    if (voiceEnabledRef.current) {
      voiceEnabledRef.current = false;
      setVoiceEnabled(false);
      engine.disable();
      lastSpokenActRef.current = null;
    } else {
      voiceEnabledRef.current = true;
      setVoiceEnabled(true);
      engine.enable();
      const currentAct = Math.round(frameRef.current.progress);
      lastSpokenActRef.current = currentAct;
      void engine.speakAct(currentAct);
    }
  }, []);

  const handleReplayActVoice = useCallback(() => {
    const engine = audioRef.current;
    if (!engine || !voiceEnabledRef.current) return;
    const currentAct = Math.round(frameRef.current.progress);
    lastSpokenActRef.current = currentAct;
    void engine.speakAct(currentAct);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      frameRef.current.pointerX = event.clientX;
      frameRef.current.pointerY = event.clientY;
      frameRef.current.pointerActive = true;
    };

    const onPointerLeave = () => {
      frameRef.current.pointerActive = false;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const currentAct = Math.round(frameRef.current.progress);
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        scrollToAct(currentAct + 1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        scrollToAct(currentAct - 1);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('keydown', onKeyDown);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      const rawProgress = mapScrollToProgress(
        window.scrollY,
        getMaxScrollableHeight()
      );

      const prevProgress = frameRef.current.progress;
      const nextProgress =
        profile.reducedMotion || Math.abs(rawProgress - prevProgress) < 0.0008
          ? rawProgress
          : dampProgress(prevProgress, rawProgress, dt, 10.5);
      const progressChanged =
        Math.abs(nextProgress - prevProgress) > 0.0001 ||
        !hasInitializedDomRef.current;
      const velocity = Math.abs(rawProgress - nextProgress);

      const stutter = computeStutterPhase(nextProgress, profile.reducedMotion);
      const voiceEnergy = audioRef.current?.sampleVoiceEnergy() ?? 0;

      frameRef.current.progress = nextProgress;
      frameRef.current.velocity = velocity;
      frameRef.current.voiceEnergy = voiceEnergy;
      frameRef.current.stutterOffset = stutter.phaseOffset;
      frameRef.current.stutterDesaturate = stutter.desaturate;

      const theme = interpolateActTheme(nextProgress);
      const vis = computeSloganVisibility(theme.localOffset);

      if (progressChanged) {
        hasInitializedDomRef.current = true;
        if (sloganContentRef.current) {
          sloganContentRef.current.style.opacity = vis.opacity.toFixed(3);
          sloganContentRef.current.style.transform = `translate3d(0, ${vis.translateY.toFixed(
            1
          )}px, 0)`;
        }
      }

      // Evaluate voiceover dwell gate
      if (theme.nearestAct !== dwellActRef.current) {
        dwellActRef.current = theme.nearestAct;
        dwellMsRef.current = 0;
      } else {
        dwellMsRef.current += dt * 1000;
      }

      if (
        shouldTriggerVoiceDwell({
          voiceEnabled: voiceEnabledRef.current,
          localOffset: theme.localOffset,
          velocity,
          nearestAct: theme.nearestAct,
          lastSpokenAct: lastSpokenActRef.current,
          dwellMs: dwellMsRef.current,
        })
      ) {
        lastSpokenActRef.current = theme.nearestAct;
        void audioRef.current?.speakAct(theme.nearestAct);
      }

      if (
        theme.nearestAct !== coarseStageRef.current.nearestAct ||
        theme.uiTone !== coarseStageRef.current.uiTone
      ) {
        const nextCoarse: CoarseStageState = {
          nearestAct: theme.nearestAct,
          uiTone: theme.uiTone,
        };
        coarseStageRef.current = nextCoarse;
        setStage(nextCoarse);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [getMaxScrollableHeight, profile.reducedMotion, scrollToAct]);

  const currentAct = INTRO_ACTS_CONFIG[stage.nearestAct] ?? INTRO_ACTS_CONFIG[0];

  return (
    <div
      ref={trackRef}
      data-layout="intro"
      data-act={currentAct.code}
      data-tone={stage.uiTone}
      data-voice={voiceStatus}
      className="relative w-full bg-[#FAF9F6]"
      style={{ height: '2100vh' }}
    >
      {/* Unified Real Three.js 3D World (z-10): Sunlit PBR Mosaic, 3D Wildflowers in Front of Text, Ferns, Spirals, Hexagonal Columns */}
      <IntroThreeStage frameRef={frameRef} profile={profile} />

      {/* Semantic HTML Layer (z-20): Accessible <h1>, Hover Bio Briefs, Act 01 CTAs, and Act 12 Editorial Portal */}
      <IntroSloganStage
        act={currentAct}
        contentDivRef={sloganContentRef}
        tone={stage.uiTone}
        reducedMotion={profile.reducedMotion}
        voiceEnabled={voiceEnabled}
        onEnableVoice={handleToggleVoice}
        onScrollToNext={() => scrollToAct(1)}
      />

      {/* Discreet 4-Corner Navigation + 12-Act Vertical Chapter Ruler (z-30) */}
      <IntroNavigation
        activeActIndex={stage.nearestAct}
        onSelectAct={scrollToAct}
        tone={stage.uiTone}
      />

      {/* Bottom-Right Voiceover Narration & Act Counter (z-30) */}
      <IntroAudioControls
        voiceEnabled={voiceEnabled}
        voiceStatus={voiceStatus}
        tone={stage.uiTone}
        actCode={currentAct.code}
        actTitle={currentAct.title}
        onToggleVoice={handleToggleVoice}
        onReplayActVoice={handleReplayActVoice}
      />
    </div>
  );
}
