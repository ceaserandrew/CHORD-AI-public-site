'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  MAX_PITCH_RAD,
  MAX_YAW_RAD,
  RIPPLE_DURATION_SEC,
  clampOrbitAngle,
  computeRippleEnvelope,
  createGscNebulaParticles,
  projectInteractiveNebulaParticle,
  type GscNebulaRipple,
  type GscNebulaTone,
} from '@/lib/gscNebula';
import { cn } from '@/lib/utils';

function buildSprite(tone: GscNebulaTone): HTMLCanvasElement {
  const size = 32;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);

  if (tone === 'white') {
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.24, 'rgba(225, 244, 255, 0.88)');
    grad.addColorStop(0.56, 'rgba(130, 198, 255, 0.26)');
    grad.addColorStop(1, 'rgba(70, 145, 255, 0)');
  } else if (tone === 'ice') {
    grad.addColorStop(0, 'rgba(235, 247, 255, 0.96)');
    grad.addColorStop(0.28, 'rgba(135, 206, 255, 0.72)');
    grad.addColorStop(0.6, 'rgba(56, 138, 245, 0.18)');
    grad.addColorStop(1, 'rgba(30, 95, 210, 0)');
  } else if (tone === 'amber') {
    grad.addColorStop(0, 'rgba(255, 244, 214, 0.98)');
    grad.addColorStop(0.26, 'rgba(252, 195, 118, 0.74)');
    grad.addColorStop(0.58, 'rgba(218, 126, 48, 0.2)');
    grad.addColorStop(1, 'rgba(180, 90, 20, 0)');
  } else {
    grad.addColorStop(0, 'rgba(184, 224, 255, 0.92)');
    grad.addColorStop(0.3, 'rgba(74, 152, 255, 0.62)');
    grad.addColorStop(0.62, 'rgba(32, 92, 215, 0.16)');
    grad.addColorStop(1, 'rgba(14, 48, 140, 0)');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return off;
}

export function GscHeroNebula() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDraggingUi, setIsDraggingUi] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!canvas || !section || !stage) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const particles = createGscNebulaParticles(880, 20260719);

    const sprites: Record<GscNebulaTone, HTMLCanvasElement> = {
      white: buildSprite('white'),
      ice: buildSprite('ice'),
      azure: buildSprite('azure'),
      amber: buildSprite('amber'),
    };

    let width = 1440;
    let height = 760;
    let dpr = 1;

    // Smoothly interpolated interaction physics state (no React state at 60Hz)
    let pointerPxX = width * 0.5;
    let pointerPxY = height * 0.42;
    let targetPointerPxX = width * 0.5;
    let targetPointerPxY = height * 0.42;
    let pointerInfluence = 0;
    let targetPointerInfluence = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let targetPointerNormX = 0;
    let targetPointerNormY = 0;

    let yawRad = 0;
    let pitchRad = 0;
    let targetYawRad = 0;
    let targetPitchRad = 0;
    let scrollRatio = 0;

    let pointerDown = false;
    let activePointerId: number | null = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOriginYaw = 0;
    let dragOriginPitch = 0;
    let didDrag = false;

    const ripples: GscNebulaRipple[] = [];
    let totalRippleCount = 0;

    let rafId: number | null = null;
    let timerId: number | null = null;
    let isVisible = true;
    let disposed = false;
    const startTime = performance.now();

    const getClockSec = () => (performance.now() - startTime) * 0.001 + 1.4;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(460, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      // Prune expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (timeSec - ripples[i].startedAtSec > RIPPLE_DURATION_SEC) {
          ripples.splice(i, 1);
        }
      }

      // Pure obsidian ground
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Atmospheric sapphire crest mist shifted subtly with 3D orbit & pointer
      const orbitOffsetX = Math.sin(yawRad) * width * 0.12;
      const orbitOffsetY = Math.sin(pitchRad) * height * 0.09;
      const crestCenterX = width * 0.5 + pointerNormX * 20 + orbitOffsetX;
      const crestCenterY =
        height * 0.36 + pointerNormY * 10 + orbitOffsetY - scrollRatio * 20;

      const nebulaGlow = ctx.createRadialGradient(
        crestCenterX,
        crestCenterY + height * 0.09,
        width * 0.02,
        crestCenterX,
        crestCenterY + height * 0.11,
        width * 0.48
      );
      nebulaGlow.addColorStop(0, 'rgba(92, 178, 255, 0.25)');
      nebulaGlow.addColorStop(0.35, 'rgba(42, 108, 210, 0.12)');
      nebulaGlow.addColorStop(0.7, 'rgba(10, 26, 62, 0.05)');
      nebulaGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nebulaGlow;
      ctx.fillRect(0, 0, width, height);

      // Additive luminous starfield with cursor gravity, click ripples, and 3D drag orbit
      ctx.globalCompositeOperation = 'lighter';
      const interaction = {
        pointerPxX,
        pointerPxY,
        pointerInfluence,
        pointerNormX,
        pointerNormY,
        yawRad,
        pitchRad,
        scrollRatio,
        ripples,
      };

      for (let i = 0; i < particles.length; i++) {
        const p = projectInteractiveNebulaParticle(
          particles[i],
          timeSec,
          interaction,
          width,
          height
        );

        if (
          p.sx < -40 ||
          p.sx > width + 40 ||
          p.sy < -40 ||
          p.sy > height + 40
        ) {
          continue;
        }

        const drawRadius = p.isBokeh ? p.radius * 3.1 : p.radius * 2.5;
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(
          sprites[p.tone],
          p.sx - drawRadius,
          p.sy - drawRadius,
          drawRadius * 2,
          drawRadius * 2
        );
      }

      // Whisper-subtle optical cursor gravity halo when hovering
      if (pointerInfluence > 0.03) {
        const haloR = 132;
        ctx.globalAlpha = pointerInfluence * 0.14;
        const cursorHalo = ctx.createRadialGradient(
          pointerPxX,
          pointerPxY,
          0,
          pointerPxX,
          pointerPxY,
          haloR
        );
        cursorHalo.addColorStop(0, 'rgba(218, 240, 255, 0.72)');
        cursorHalo.addColorStop(0.42, 'rgba(108, 184, 255, 0.24)');
        cursorHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = cursorHalo;
        ctx.fillRect(
          pointerPxX - haloR,
          pointerPxY - haloR,
          haloR * 2,
          haloR * 2
        );
      }

      // Expanding optical ripple arcs on click/tap
      for (let i = 0; i < ripples.length; i++) {
        const env = computeRippleEnvelope(ripples[i], timeSec);
        if (!env) continue;

        ctx.save();
        ctx.globalAlpha = Math.min(0.42, env.intensity * 0.36);
        ctx.strokeStyle =
          i % 2 === 0
            ? 'rgba(186, 230, 253, 0.85)'
            : 'rgba(252, 211, 148, 0.78)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(ripples[i].x, ripples[i].y, env.radiusPx, 0, Math.PI * 2);
        ctx.stroke();

        // Soft secondary trailing harmonic ring
        if (env.radiusPx > 32) {
          ctx.globalAlpha = Math.min(0.2, env.intensity * 0.16);
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.arc(
            ripples[i].x,
            ripples[i].y,
            env.radiusPx - 24,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // Signature apex optical bloom at top crest (soft photographic dispersion)
      const flarePulse = 0.93 + 0.07 * Math.sin(timeSec * 1.25);
      const flareX = width * 0.5 + pointerNormX * 18 + orbitOffsetX * 0.75;
      const flareY =
        height * 0.315 + pointerNormY * 10 + orbitOffsetY * 0.6 - scrollRatio * 24;
      const bloomR = Math.min(width, height) * 0.24;

      ctx.globalAlpha = 0.42 * flarePulse;
      const outerBloom = ctx.createRadialGradient(
        flareX,
        flareY,
        0,
        flareX,
        flareY,
        bloomR
      );
      outerBloom.addColorStop(0, 'rgba(218, 238, 255, 0.7)');
      outerBloom.addColorStop(0.28, 'rgba(92, 168, 245, 0.28)');
      outerBloom.addColorStop(0.65, 'rgba(34, 72, 148, 0.08)');
      outerBloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = outerBloom;
      ctx.fillRect(flareX - bloomR, flareY - bloomR, bloomR * 2, bloomR * 2);

      const innerR = Math.min(width, height) * 0.075;
      ctx.globalAlpha = 0.86 * flarePulse;
      const coreFlare = ctx.createRadialGradient(
        flareX,
        flareY,
        0,
        flareX,
        flareY,
        innerR
      );
      coreFlare.addColorStop(0, 'rgba(255, 253, 248, 0.96)');
      coreFlare.addColorStop(0.22, 'rgba(214, 238, 255, 0.72)');
      coreFlare.addColorStop(0.6, 'rgba(110, 182, 255, 0.16)');
      coreFlare.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreFlare;
      ctx.fillRect(flareX - innerR, flareY - innerR, innerR * 2, innerR * 2);

      // Whisper-fine horizontal atmospheric glint
      ctx.globalAlpha = 0.28 * flarePulse;
      const hGlint = ctx.createLinearGradient(
        flareX - 150,
        flareY,
        flareX + 150,
        flareY
      );
      hGlint.addColorStop(0, 'rgba(140, 204, 255, 0)');
      hGlint.addColorStop(0.35, 'rgba(195, 230, 255, 0.35)');
      hGlint.addColorStop(0.5, 'rgba(255, 252, 246, 0.8)');
      hGlint.addColorStop(0.65, 'rgba(195, 230, 255, 0.35)');
      hGlint.addColorStop(1, 'rgba(140, 204, 255, 0)');
      ctx.fillStyle = hGlint;
      ctx.fillRect(flareX - 150, flareY - 0.6, 300, 1.2);

      // Clean obsidian bottom fade into thesis band
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      const bottomMask = ctx.createLinearGradient(0, height * 0.72, 0, height);
      bottomMask.addColorStop(0, 'rgba(0, 0, 0, 0)');
      bottomMask.addColorStop(1, 'rgba(0, 0, 0, 1)');
      ctx.fillStyle = bottomMask;
      ctx.fillRect(0, height * 0.72, width, height * 0.28);

      // Expose non-visual telemetry attributes for clean verification
      canvas.dataset.ripples = String(totalRippleCount);
      canvas.dataset.yaw = yawRad.toFixed(3);
      canvas.dataset.pitch = pitchRad.toFixed(3);
      canvas.dataset.pointerActive = pointerInfluence > 0.15 ? 'true' : 'false';
    };

    const scheduleNext = (delayMs: number) => {
      if (disposed || !isVisible || prefersReducedMotion) return;
      timerId = window.setTimeout(() => {
        timerId = null;
        if (!disposed && isVisible) {
          rafId = window.requestAnimationFrame(tick);
        }
      }, delayMs);
    };

    const tick = () => {
      rafId = null;
      if (disposed || !isVisible) return;

      const t0 = performance.now();

      // Smooth spring damping on pointer gravity & 3D orbit angles
      pointerPxX += (targetPointerPxX - pointerPxX) * 0.16;
      pointerPxY += (targetPointerPxY - pointerPxY) * 0.16;
      pointerInfluence += (targetPointerInfluence - pointerInfluence) * 0.12;
      pointerNormX += (targetPointerNormX - pointerNormX) * 0.09;
      pointerNormY += (targetPointerNormY - pointerNormY) * 0.09;

      // Gentle elastic return toward neutral horizon after drag release
      if (!pointerDown) {
        targetYawRad *= 0.985;
        targetPitchRad *= 0.985;
        if (Math.abs(targetYawRad) < 0.001) targetYawRad = 0;
        if (Math.abs(targetPitchRad) < 0.001) targetPitchRad = 0;
      }

      yawRad += (targetYawRad - yawRad) * 0.14;
      pitchRad += (targetPitchRad - pitchRad) * 0.14;

      drawFrame(getClockSec());
      const frameCost = performance.now() - t0;

      const isInteracting =
        pointerDown ||
        pointerInfluence > 0.05 ||
        ripples.length > 0 ||
        Math.abs(yawRad) > 0.002 ||
        Math.abs(pitchRad) > 0.002;

      // Silky ~60fps during active interaction, calm ~28fps ambient breathing, graceful yield on CPU rasterizers
      const minDelay = isInteracting ? 16 : 36;
      const nextDelay = Math.max(
        minDelay,
        Math.min(140, Math.round(frameCost * 2.2))
      );
      scheduleNext(nextDelay);
    };

    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('a, button, input, select, textarea'));
    };

    const updatePointerFromEvent = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointerPxX = e.clientX - rect.left;
      targetPointerPxY = e.clientY - rect.top;
      targetPointerNormX = (targetPointerPxX / rect.width) * 2 - 1;
      targetPointerNormY = (targetPointerPxY / rect.height) * 2 - 1;
      targetPointerInfluence = 1;
    };

    const spawnRippleAt = (x: number, y: number) => {
      const nowSec = getClockSec();
      ripples.push({ x, y, startedAtSec: nowSec, strength: 1.05 });
      if (ripples.length > 4) {
        ripples.shift();
      }
      totalRippleCount += 1;

      // If reduced motion is enabled, render a single crisp updated frame
      if (prefersReducedMotion) {
        drawFrame(nowSec + 0.08);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (isInteractiveTarget(e.target)) return;

      updatePointerFromEvent(e);
      pointerDown = true;
      activePointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOriginYaw = targetYawRad;
      dragOriginPitch = targetPitchRad;
      didDrag = false;
      setIsDraggingUi(true);

      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable in synthetic tests
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointerFromEvent(e);

      if (pointerDown && (activePointerId === null || e.pointerId === activePointerId)) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (!didDrag && Math.hypot(dx, dy) >= 6) {
          didDrag = true;
        }
        if (didDrag) {
          targetYawRad = clampOrbitAngle(
            dragOriginYaw + (dx / Math.max(width, 400)) * 1.15,
            MAX_YAW_RAD
          );
          targetPitchRad = clampOrbitAngle(
            dragOriginPitch + (dy / Math.max(height, 400)) * 0.72,
            MAX_PITCH_RAD
          );
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!pointerDown) return;
      const rect = stage.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (!didDrag && !isInteractiveTarget(e.target)) {
        spawnRippleAt(localX, localY);
      }

      pointerDown = false;
      activePointerId = null;
      didDrag = false;
      setIsDraggingUi(false);

      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Safe cleanup
      }
    };

    const handlePointerLeave = () => {
      if (!pointerDown) {
        targetPointerInfluence = 0;
        targetPointerNormX = 0;
        targetPointerNormY = 0;
      }
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      scrollRatio = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(rect.height, 1))
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (
          isVisible &&
          !prefersReducedMotion &&
          rafId === null &&
          timerId === null
        ) {
          scheduleNext(24);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(stage);

    resize();
    handleScroll();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    stage.addEventListener('pointerdown', handlePointerDown);
    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerup', handlePointerUp);
    stage.addEventListener('pointercancel', handlePointerUp);
    stage.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Immediate crisp first paint
    drawFrame(getClockSec());
    if (!prefersReducedMotion) {
      scheduleNext(24);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      stage.removeEventListener('pointerdown', handlePointerDown);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerup', handlePointerUp);
      stage.removeEventListener('pointercancel', handlePointerUp);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="GSC product hero"
      data-testid="gsc-hero"
      className="relative overflow-hidden bg-black text-[#F5F5F4]"
    >
      {/* Monumental Interactive Cosmic Star-Wave Stage */}
      <div
        ref={stageRef}
        data-testid="gsc-nebula-stage"
        className={cn(
          'relative flex min-h-[58dvh] select-none flex-col items-center justify-between px-5 pb-4 pt-20 sm:min-h-[62dvh] sm:pt-24 lg:min-h-[64dvh]',
          isDraggingUi ? 'cursor-grabbing' : 'cursor-grab'
        )}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-testid="gsc-nebula-canvas"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Upper centered serif protocol identifier */}
        <p className="pointer-events-none relative z-10 font-serif text-[1.4rem] font-light tracking-[-0.015em] text-[#F5F5F4]/92 sm:text-[1.75rem]">
          Global Shared Context{' '}
          <span className="italic font-light text-[#E7E5E4]/75">μ</span>
        </p>

        {/* Lower centered monumental serif product wordmark */}
        <div className="pointer-events-none relative z-10 mt-auto pt-28 text-center sm:pt-36">
          <h1 className="font-serif text-[clamp(4.5rem,12.5vw,9.5rem)] font-light leading-[0.88] tracking-[-0.035em] text-[#F5F5F4]">
            GSC
          </h1>
        </div>

        {/* Whisper-quiet bottom interaction cue */}
        <p className="pointer-events-none relative z-10 mt-4 font-mono text-[11px] tracking-[0.04em] text-white/35">
          Move to perturb · Click to pulse · Drag to orbit
        </p>
      </div>

      {/* Sub-hero Editorial Serif Thesis & Independent Dual CTAs */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 pb-20 pt-5 text-center sm:pb-28 sm:pt-6">
        <p className="font-serif text-[1.55rem] font-light leading-[1.3] tracking-[-0.02em] text-[#F5F5F4] sm:text-[2.2rem] [text-wrap:balance]">
          Memory that <em className="italic font-light text-white">compounds</em>{' '}
          across sessions, agents, and time
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#protocol-lab"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F5F5F4] px-7 py-2.5 font-sans text-sm font-medium text-black whitespace-nowrap transition-colors duration-150 hover:bg-white"
          >
            <span>Explore Protocol</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/developers/open-source"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.04] px-6 py-2.5 font-sans text-sm font-medium text-[#F5F5F4] whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.09]"
          >
            <span>CHORD on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
