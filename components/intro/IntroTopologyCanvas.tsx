'use client';

import { useEffect, useRef } from 'react';
import {
  AGENT_CLUSTERS,
  createInitialChords,
  exciteChordSympathetically,
  stepChords,
  tryPluckChord,
} from '@/lib/intro/chordPhysics';
import { drawActScene } from '@/lib/intro/sceneRenderers';
import {
  clamp,
  computePlateauProgress,
  smoothstep,
} from '@/lib/intro/scrollMath';
import type { DevicePerformanceProfile } from '@/lib/intro/softwareGl';
import type { SharedIntroFrameRef } from './IntroShaderLayer';

interface IntroTopologyCanvasProps {
  frameRef: React.MutableRefObject<SharedIntroFrameRef>;
  profile: DevicePerformanceProfile;
  onPluckChord: (harmonicIndex: number) => void;
}

/**
 * Layer 1: High-DPI 2D Topological & Physics Canvas.
 * Mounted once; reads live scroll/pointer/voice uniforms via refs without
 * triggering 60Hz React re-renders.
 */
export function IntroTopologyCanvas({
  frameRef,
  profile,
  onPluckChord,
}: IntroTopologyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pluckCallbackRef = useRef(onPluckChord);

  useEffect(() => {
    pluckCallbackRef.current = onPluckChord;
  }, [onPluckChord]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chords = createInitialChords();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastPointerX = width * 0.5;
    let lastPointerY = height * 0.5;
    let lastTimestamp = performance.now();
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = profile.dpr;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Pace CPU/software-GL frames cleanly (~15fps) so compositor & video capture never starve;
    // real hardware GPUs run uncapped at native 60-120fps.
    const minFrameMs = profile.isSoftwareGl ? 66 : 0;
    let lastDrawnAt = 0;

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (document.hidden) return;
      if (minFrameMs > 0 && now - lastDrawnAt < minFrameMs) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) * 0.001));
      lastTimestamp = now;
      lastDrawnAt = now;

      const state = frameRef.current;
      const effectiveProgress = clamp(
        state.progress + state.stutterOffset,
        0,
        11
      );
      const time = profile.reducedMotion ? 0 : now * 0.001;

      // Update Act 08 chord physics whenever near Act 08 (index 7)
      const pointerSpeed = Math.hypot(
        state.pointerX - lastPointerX,
        state.pointerY - lastPointerY
      );
      lastPointerX = state.pointerX;
      lastPointerY = state.pointerY;

      if (Math.abs(effectiveProgress - 7) < 1.35) {
        const centers = AGENT_CLUSTERS.map((cluster) => ({
          x: cluster.nx * width + Math.cos(time * 0.3 + cluster.id) * 8,
          y: cluster.ny * height + Math.sin(time * 0.27 + cluster.id * 1.4) * 8,
        }));

        for (const chord of chords) {
          const a = centers[chord.fromCluster];
          const b = centers[chord.toCluster];

          if (
            state.pointerActive &&
            tryPluckChord(
              chord,
              state.pointerX,
              state.pointerY,
              pointerSpeed,
              a.x,
              a.y,
              b.x,
              b.y
            )
          ) {
            pluckCallbackRef.current(chord.harmonicIndex);
          }

          if (state.voiceEnergy > 0.22 && Math.sin(time * 12 + chord.id) > 0.92) {
            exciteChordSympathetically(chord, state.voiceEnergy);
          }
        }
        stepChords(chords, dt);
      }

      ctx.clearRect(0, 0, width, height);

      const actA = Math.min(11, Math.floor(effectiveProgress));
      const actB = Math.min(11, actA + 1);
      const frac = computePlateauProgress(effectiveProgress - actA);

      // Overlapping structural morph weights so outgoing geometry transforms into incoming geometry
      const weightA = actA === actB ? 1 : 1 - smoothstep(0.18, 0.86, frac);
      const weightB = actA === actB ? 0 : smoothstep(0.14, 0.82, frac);

      const common = {
        ctx,
        width,
        height,
        time,
        progress: effectiveProgress,
        pointerX: state.pointerX,
        pointerY: state.pointerY,
        pointerActive: state.pointerActive,
        voiceEnergy: state.voiceEnergy,
        stutterDesaturate: state.stutterDesaturate,
        particleScale: profile.particleScale,
        reducedMotion: profile.reducedMotion,
        chords,
      };

      if (weightA > 0.005) {
        drawActScene(actA, {
          ...common,
          actOffset: effectiveProgress - actA,
          weight: weightA,
        });
      }

      if (actB !== actA && weightB > 0.005) {
        drawActScene(actB, {
          ...common,
          actOffset: effectiveProgress - actB,
          weight: weightB,
        });
      }
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [frameRef, profile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="intro-topology-canvas"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
