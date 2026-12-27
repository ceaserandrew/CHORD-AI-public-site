'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  createNebulaParticles,
  projectNebulaParticle,
  type NebulaHueTone,
} from '@/lib/thylasNebula';

function buildSprite(tone: NebulaHueTone): HTMLCanvasElement {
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

const BACKDROP_PAD = 48;

export function ThylasHeroNebula() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const allParticles = createNebulaParticles(1440, 20260401);
    const staticParticles = allParticles.filter((_, idx) => idx % 5 !== 0);
    const liveParticles = allParticles.filter((_, idx) => idx % 5 === 0);

    const sprites: Record<NebulaHueTone, HTMLCanvasElement> = {
      white: buildSprite('white'),
      ice: buildSprite('ice'),
      azure: buildSprite('azure'),
      amber: buildSprite('amber'),
    };

    const backdropCanvas = document.createElement('canvas');
    const backdropCtx = backdropCanvas.getContext('2d');

    let width = 1440;
    let height = 760;
    let dpr = 1;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollRatio = 0;
    let rafId: number | null = null;
    let timerId: number | null = null;
    let isVisible = true;
    let disposed = false;
    const startTime = performance.now();

    const bakeBackdrop = () => {
      if (!backdropCtx) return;
      const bw = width + BACKDROP_PAD * 2;
      const bh = height + BACKDROP_PAD * 2;
      backdropCanvas.width = Math.round(bw * dpr);
      backdropCanvas.height = Math.round(bh * dpr);
      backdropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      backdropCtx.globalCompositeOperation = 'source-over';
      backdropCtx.globalAlpha = 1;
      backdropCtx.fillStyle = '#000000';
      backdropCtx.fillRect(0, 0, bw, bh);

      // Subtle atmospheric sapphire crest mist behind particles
      const crestCenterX = bw * 0.5;
      const crestCenterY = bh * 0.36;
      const nebulaGlow = backdropCtx.createRadialGradient(
        crestCenterX,
        crestCenterY + height * 0.1,
        width * 0.02,
        crestCenterX,
        crestCenterY + height * 0.12,
        width * 0.48
      );
      nebulaGlow.addColorStop(0, 'rgba(92, 178, 255, 0.24)');
      nebulaGlow.addColorStop(0.35, 'rgba(42, 108, 210, 0.12)');
      nebulaGlow.addColorStop(0.7, 'rgba(10, 26, 62, 0.05)');
      nebulaGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      backdropCtx.fillStyle = nebulaGlow;
      backdropCtx.fillRect(0, 0, bw, bh);

      // Bake the deep-field crest stars once so each frame blits in 1 drawImage
      backdropCtx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < staticParticles.length; i++) {
        const p = projectNebulaParticle(
          staticParticles[i],
          1.4,
          0,
          0,
          0,
          width,
          height
        );
        const sx = p.sx + BACKDROP_PAD;
        const sy = p.sy + BACKDROP_PAD;
        if (sx < -32 || sx > bw + 32 || sy < -32 || sy > bh + 32) continue;

        const drawRadius = p.isBokeh ? p.radius * 3.05 : p.radius * 2.45;
        backdropCtx.globalAlpha = p.alpha;
        backdropCtx.drawImage(
          sprites[p.tone],
          sx - drawRadius,
          sy - drawRadius,
          drawRadius * 2,
          drawRadius * 2
        );
      }
      backdropCtx.globalAlpha = 1;
      backdropCtx.globalCompositeOperation = 'source-over';
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(420, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bakeBackdrop();
    };

    const drawFrame = (timeSec: number) => {
      const parallaxX = Math.max(
        -BACKDROP_PAD + 6,
        Math.min(BACKDROP_PAD - 6, pointerX * 16)
      );
      const parallaxY = Math.max(
        -BACKDROP_PAD + 6,
        Math.min(BACKDROP_PAD - 6, pointerY * 9 - scrollRatio * 20)
      );

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.drawImage(
        backdropCanvas,
        -BACKDROP_PAD + parallaxX,
        -BACKDROP_PAD + parallaxY,
        width + BACKDROP_PAD * 2,
        height + BACKDROP_PAD * 2
      );

      // Animate lightweight foreground twinkling & breathing particles
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < liveParticles.length; i++) {
        const p = projectNebulaParticle(
          liveParticles[i],
          timeSec,
          pointerX,
          pointerY,
          scrollRatio,
          width,
          height
        );

        if (
          p.sx < -36 ||
          p.sx > width + 36 ||
          p.sy < -36 ||
          p.sy > height + 36
        ) {
          continue;
        }

        const drawRadius = p.isBokeh ? p.radius * 3.15 : p.radius * 2.55;
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(
          sprites[p.tone],
          p.sx - drawRadius,
          p.sy - drawRadius,
          drawRadius * 2,
          drawRadius * 2
        );
      }

      // Signature apex optical bloom at top crest (soft photographic dispersion)
      const flarePulse = 0.93 + 0.07 * Math.sin(timeSec * 1.25);
      const flareX = width * 0.5 + pointerX * 20;
      const flareY = height * 0.315 + pointerY * 11 - scrollRatio * 24;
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
      ctx.globalAlpha = 0.85 * flarePulse;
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

      // Whisper-fine horizontal atmospheric glint (subtle, never a harsh crosshair)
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

      // Clean obsidian bottom fade into tagline band
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      const bottomMask = ctx.createLinearGradient(0, height * 0.72, 0, height);
      bottomMask.addColorStop(0, 'rgba(0, 0, 0, 0)');
      bottomMask.addColorStop(1, 'rgba(0, 0, 0, 1)');
      ctx.fillStyle = bottomMask;
      ctx.fillRect(0, height * 0.72, width, height * 0.28);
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

    const tick = (now: number) => {
      rafId = null;
      if (disposed || !isVisible) return;

      const t0 = performance.now();
      pointerX += (targetPointerX - pointerX) * 0.08;
      pointerY += (targetPointerY - pointerY) * 0.08;
      drawFrame((now - startTime) * 0.001);
      const frameCost = performance.now() - t0;

      // Yield cleanly between frames (~28fps ideal, slower if software rasterizer is busy)
      const nextDelay = Math.max(36, Math.min(180, Math.round(frameCost * 2.5)));
      scheduleNext(nextDelay);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      scrollRatio = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReducedMotion && rafId === null && timerId === null) {
          scheduleNext(36);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(section);

    resize();
    handleScroll();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Always paint an immediate crisp first frame
    drawFrame(1.4);
    if (!prefersReducedMotion) {
      scheduleNext(48);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Thylas product hero"
      data-testid="thylas-hero"
      className="relative overflow-hidden bg-black text-[#F5F5F4]"
    >
      {/* Monumental Cosmic Star-Wave Stage */}
      <div className="relative flex min-h-[74dvh] flex-col items-center justify-between px-5 pb-6 pt-24 sm:min-h-[78dvh] sm:pt-28 lg:min-h-[82dvh]">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-testid="thylas-nebula-canvas"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Upper centered serif system identifier */}
        <p className="relative z-10 font-serif text-[1.65rem] font-light tracking-[-0.015em] text-[#F5F5F4]/95 sm:text-[2.1rem]">
          Thylas <span className="italic font-light text-[#E7E5E4]/80">τ</span>
        </p>

        {/* Lower centered monumental Anthropic Serif product wordmark */}
        <div className="relative z-10 mt-auto pt-40 text-center sm:pt-52">
          <h1 className="font-serif text-[clamp(4.75rem,13.5vw,10.25rem)] font-light leading-[0.9] tracking-[-0.035em] text-[#F5F5F4]">
            Thylas
          </h1>
        </div>
      </div>

      {/* Sub-hero Editorial Serif Thesis & Single Focal White Pill CTA */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 pb-28 pt-7 text-center sm:pb-36 sm:pt-11">
        <p className="font-serif text-[1.65rem] font-light leading-[1.3] tracking-[-0.02em] text-[#F5F5F4] sm:text-[2.35rem] [text-wrap:balance]">
          Structure shapes <em className="italic font-light text-white">thought</em> in
          human–agent work
        </p>
        <div className="mt-9 flex items-center justify-center">
          <Link
            href="/developers/quickstart"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F5F5F4] px-7 py-2.5 font-sans text-sm font-medium text-black whitespace-nowrap transition-colors duration-150 hover:bg-white"
          >
            <span>Try Thylas</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
