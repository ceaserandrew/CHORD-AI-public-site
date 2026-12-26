'use client';

import { useEffect, useRef } from 'react';
import { drawForegroundWorld } from '@/lib/intro/foregroundRenderers';
import { computeForegroundTransforms } from '@/lib/intro/plateChoreography';
import { clamp } from '@/lib/intro/scrollMath';
import type { DevicePerformanceProfile } from '@/lib/intro/softwareGl';
import type { SharedIntroFrameRef } from './IntroShaderLayer';

interface IntroForegroundStageProps {
  frameRef: React.MutableRefObject<SharedIntroFrameRef>;
  profile: DevicePerformanceProfile;
}

/**
 * Layer Z+1 (z-[18]): True 3D Foreground Occlusion Stage.
 * Mounted physically IN FRONT OF the Anthropic Serif <h1> plane (z-[12]) so
 * hand-drawn wildflowers, coiled fern fronds, floating 3D polished mosaic slabs,
 * and glossy hexagonal columns genuinely overlap the typography and part outward
 * in 3D parallax as the visitor scrolls through each act.
 */
export function IntroForegroundStage({
  frameRef,
  profile,
}: IntroForegroundStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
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

    // Pace software-GL redraws smoothly so headless Chromium stays fast
    const minFrameMs = profile.isSoftwareGl ? 66 : 0;
    let lastDrawnAt = 0;

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (document.hidden) return;
      if (minFrameMs > 0 && now - lastDrawnAt < minFrameMs) return;
      lastDrawnAt = now;

      const state = frameRef.current;
      const progress = clamp(state.progress + state.stutterOffset, 0, 11);
      const pointerNormX = (state.pointerX / Math.max(1, width)) * 2 - 1;
      const pointerNormY = (state.pointerY / Math.max(1, height)) * 2 - 1;

      const transforms = computeForegroundTransforms({
        progress,
        pointerNormX,
        pointerNormY,
        voiceEnergy: state.voiceEnergy,
        stutterDesaturate: state.stutterDesaturate,
        reducedMotion: profile.reducedMotion,
      });

      ctx.clearRect(0, 0, width, height);

      const time = profile.reducedMotion ? 0 : now * 0.001;
      for (let i = 0; i < transforms.length; i++) {
        const tf = transforms[i];
        if (!tf.visible) continue;
        drawForegroundWorld({
          ctx,
          width,
          height,
          time,
          voiceEnergy: state.voiceEnergy,
          transform: tf,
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
      data-testid="intro-foreground-stage"
      className="pointer-events-none fixed inset-0 z-[18] h-full w-full"
    />
  );
}
