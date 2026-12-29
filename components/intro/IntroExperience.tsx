'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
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
import { IntroAudioControls } from './IntroAudioControls';
import { IntroNavigation } from './IntroNavigation';
import { IntroSloganStage } from './IntroSloganStage';
import { useSharedNarrativeStage } from './SharedNarrativeStageProvider';

interface CoarseStageState {
  nearestAct: number;
  uiTone: 'light' | 'dark';
}

const INITIAL_THEME = interpolateActTheme(0);

export function IntroExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile, frameRef, transitionPhase, navigateSeamlessly } =
    useSharedNarrativeStage();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const sloganContentRef = useRef<HTMLDivElement | null>(null);

  const [stage, setStage] = useState<CoarseStageState>(() => {
    const actParam = searchParams.get('act');
    if (actParam) {
      const parsed = Number.parseInt(actParam, 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 12) {
        const targetTheme = interpolateActTheme(parsed - 1);
        return {
          nearestAct: targetTheme.nearestAct,
          uiTone: targetTheme.uiTone,
        };
      }
    }
    return {
      nearestAct: INITIAL_THEME.nearestAct,
      uiTone: INITIAL_THEME.uiTone,
    };
  });
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceEngineStatus>('off');

  const audioRef = useRef<IntroAudioEngine | null>(null);
  const voiceEnabledRef = useRef(false);
  const lastSpokenActRef = useRef<number | null>(null);
  const dwellActRef = useRef<number>(0);
  const dwellMsRef = useRef<number>(0);
  const coarseStageRef = useRef<CoarseStageState>(stage);
  const hasInitializedDomRef = useRef(false);

  const isExitingToHome = transitionPhase === 'exiting-to-home';

  useEffect(() => {
    if (searchParams.get('autostart') === '1') {
      router.replace('/');
      return;
    }

    const actParam = searchParams.get('act');
    if (actParam) {
      const parsed = Number.parseInt(actParam, 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 12) {
        const targetIndex = parsed - 1;
        frameRef.current.progress = targetIndex;
        frameRef.current.velocity = 0;
        frameRef.current.snapCameraNextFrame = true;

        const scrollToTarget = () => {
          const track = trackRef.current;
          const maxScroll = track
            ? Math.max(1, track.offsetHeight - window.innerHeight)
            : Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const targetY = mapActToScrollY(targetIndex, maxScroll);
          window.scrollTo({ top: targetY, behavior: 'auto' });
        };
        scrollToTarget();
        window.requestAnimationFrame(scrollToTarget);
      }
    }
  }, [searchParams, router, frameRef]);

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
  }, [frameRef]);

  const handleReplayActVoice = useCallback(() => {
    const engine = audioRef.current;
    if (!engine || !voiceEnabledRef.current) return;
    const currentAct = Math.round(frameRef.current.progress);
    lastSpokenActRef.current = currentAct;
    void engine.speakAct(currentAct);
  }, [frameRef]);

  const handleBackToHome = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      audioRef.current?.disable();
      navigateSeamlessly('/', event);
    },
    [navigateSeamlessly]
  );

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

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
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [frameRef, getMaxScrollableHeight, profile.reducedMotion, scrollToAct]);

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
      <motion.div
        initial={false}
        animate={{ opacity: isExitingToHome ? 0 : 1 }}
        transition={{
          duration: profile.reducedMotion ? 0 : isExitingToHome ? 0.16 : 0.24,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <IntroSloganStage
          act={currentAct}
          contentDivRef={sloganContentRef}
          tone={stage.uiTone}
          reducedMotion={profile.reducedMotion}
          voiceEnabled={voiceEnabled}
          onEnableVoice={handleToggleVoice}
          onScrollToNext={() => scrollToAct(1)}
          onEnterHome={handleBackToHome}
          onReplayNarrative={() => scrollToAct(0)}
        />

        <IntroNavigation
          activeActIndex={stage.nearestAct}
          onSelectAct={scrollToAct}
          onBackToHome={handleBackToHome}
          tone={stage.uiTone}
        />

        <IntroAudioControls
          voiceEnabled={voiceEnabled}
          voiceStatus={voiceStatus}
          tone={stage.uiTone}
          actCode={currentAct.code}
          actTitle={currentAct.title}
          onToggleVoice={handleToggleVoice}
          onReplayActVoice={handleReplayActVoice}
        />
      </motion.div>
    </div>
  );
}
