'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  createStrataSpecks,
  findNearestOrbitalNode,
  projectAllOrbitalNodes,
  projectStrataPoint,
  TIER_ORBIT_SPEC,
  type GscStrataTier,
  type StrataSpectralTone,
} from '@/lib/gscStrata';

function buildSprite(tone: StrataSpectralTone): HTMLCanvasElement {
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
    grad.addColorStop(0.26, 'rgba(232, 245, 252, 0.86)');
    grad.addColorStop(0.58, 'rgba(155, 212, 245, 0.24)');
    grad.addColorStop(1, 'rgba(70, 145, 220, 0)');
  } else if (tone === 'opal') {
    grad.addColorStop(0, 'rgba(220, 255, 244, 0.98)');
    grad.addColorStop(0.28, 'rgba(94, 234, 212, 0.78)');
    grad.addColorStop(0.6, 'rgba(52, 211, 153, 0.22)');
    grad.addColorStop(1, 'rgba(16, 120, 96, 0)');
  } else if (tone === 'amber') {
    grad.addColorStop(0, 'rgba(255, 244, 214, 0.98)');
    grad.addColorStop(0.28, 'rgba(234, 179, 100, 0.74)');
    grad.addColorStop(0.6, 'rgba(194, 118, 44, 0.2)');
    grad.addColorStop(1, 'rgba(140, 72, 18, 0)');
  } else {
    grad.addColorStop(0, 'rgba(232, 248, 255, 0.96)');
    grad.addColorStop(0.28, 'rgba(125, 211, 252, 0.74)');
    grad.addColorStop(0.62, 'rgba(56, 138, 245, 0.18)');
    grad.addColorStop(1, 'rgba(24, 72, 165, 0)');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return off;
}

const TIERS: readonly GscStrataTier[] = ['org', 'project', 'session'];

const TIER_RING_STROKE: Record<GscStrataTier, string> = {
  org: 'rgba(125, 211, 252, 0.20)',
  project: 'rgba(94, 234, 212, 0.26)',
  session: 'rgba(245, 245, 244, 0.28)',
};

const TIER_RING_LABEL: Record<GscStrataTier, string> = {
  org: 'ORG',
  project: 'PROJECT',
  session: 'SESSION',
};

export function GscHeroStrata() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const hudUriRef = useRef<HTMLSpanElement | null>(null);
  const hudMetaRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!canvas || !stage || !section) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const allSpecks = createStrataSpecks(720, 20260606);
    const sprites: Record<StrataSpectralTone, HTMLCanvasElement> = {
      white: buildSprite('white'),
      opal: buildSprite('opal'),
      ice: buildSprite('ice'),
      amber: buildSprite('amber'),
    };

    const backdropCanvas = document.createElement('canvas');
    const backdropCtx = backdropCanvas.getContext('2d');

    let width = 1440;
    let height = 780;
    let dpr = 1;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let cursorClientX = -1000;
    let cursorClientY = -1000;
    let cursorInside = false;
    let scrollRatio = 0;
    let rafId: number | null = null;
    let timerId: number | null = null;
    let isVisible = true;
    let disposed = false;
    const startTime = performance.now();

    const bakeBackdrop = () => {
      if (!backdropCtx) return;
      backdropCanvas.width = Math.round(width * dpr);
      backdropCanvas.height = Math.round(height * dpr);
      backdropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      backdropCtx.globalCompositeOperation = 'source-over';
      backdropCtx.globalAlpha = 1;
      backdropCtx.fillStyle = '#000000';
      backdropCtx.fillRect(0, 0, width, height);

      // Subtle obsidian optical mist — opal emerald & glacier ice refraction
      const cx = width * 0.5;
      const cy = height * 0.455;
      const mistRadius = Math.min(width, height) * 0.62;

      const opalMist = backdropCtx.createRadialGradient(
        cx,
        cy,
        mistRadius * 0.04,
        cx,
        cy,
        mistRadius
      );
      opalMist.addColorStop(0, 'rgba(94, 234, 212, 0.14)');
      opalMist.addColorStop(0.32, 'rgba(56, 152, 198, 0.09)');
      opalMist.addColorStop(0.68, 'rgba(12, 28, 42, 0.04)');
      opalMist.addColorStop(1, 'rgba(0, 0, 0, 0)');
      backdropCtx.fillStyle = opalMist;
      backdropCtx.fillRect(0, 0, width, height);

      // Whisper-fine vertical optical meridian axis
      const axisGrad = backdropCtx.createLinearGradient(
        cx,
        height * 0.14,
        cx,
        height * 0.78
      );
      axisGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      axisGrad.addColorStop(0.5, 'rgba(210, 238, 255, 0.08)');
      axisGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      backdropCtx.fillStyle = axisGrad;
      backdropCtx.fillRect(cx - 0.5, height * 0.14, 1, height * 0.64);
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(440, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bakeBackdrop();
    };

    const drawRingEllipse = (
      tier: GscStrataTier,
      timeSec: number,
      clampedScroll: number
    ) => {
      const spec = TIER_ORBIT_SPEC[tier];
      const minDim = Math.min(width * 0.92, height * 1.18);
      const rx = minDim * spec.radiusFraction;
      const tiltRatio = 0.34 + pointerY * 0.032 + clampedScroll * 0.04;
      const ry = rx * tiltRatio;
      const cx = width * 0.5 + pointerX * 14;
      const cy =
        height * 0.455 +
        pointerY * 9 +
        height * (spec.baseElevation + spec.scrollSpread * clampedScroll) -
        clampedScroll * 18;

      ctx.save();
      ctx.strokeStyle = TIER_RING_STROKE[tier];
      ctx.lineWidth = tier === 'project' ? 1.15 : 0.9;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Secondary inner hairline ring for precision observatory glass aesthetic
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.965, ry * 0.965, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Fine astronomical degree ticks along the ring circumference
      const tickCount = tier === 'org' ? 48 : tier === 'project' ? 36 : 24;
      const spinOffset = timeSec * spec.angularRate * 0.35;
      ctx.strokeStyle =
        tier === 'project'
          ? 'rgba(94, 234, 212, 0.24)'
          : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 0.75;
      for (let i = 0; i < tickCount; i++) {
        const theta = (i / tickCount) * Math.PI * 2 + spinOffset;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const isMajor = i % 6 === 0;
        const innerFactor = isMajor ? 0.972 : 0.986;
        const outerFactor = isMajor ? 1.022 : 1.008;
        ctx.beginPath();
        ctx.moveTo(cx + cosT * rx * innerFactor, cy + sinT * ry * innerFactor);
        ctx.lineTo(cx + cosT * rx * outerFactor, cy + sinT * ry * outerFactor);
        ctx.stroke();
      }

      // Subtle architectural tier label at right equator of each ring
      if (width >= 640) {
        ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle =
          tier === 'project'
            ? 'rgba(94, 234, 212, 0.56)'
            : 'rgba(161, 161, 170, 0.48)';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(TIER_RING_LABEL[tier], cx + rx + 12, cy);
      }
      ctx.restore();
    };

    const drawFrame = (timeSec: number) => {
      const clampedScroll = Math.max(0, Math.min(1, scrollRatio));

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.drawImage(backdropCanvas, 0, 0, width, height);

      // Draw the three tilted concentric orbital strata rings
      for (let i = 0; i < TIERS.length; i++) {
        drawRingEllipse(TIERS[i], timeSec, clampedScroll);
      }

      // Project all addressable orbital nodes
      const nodes = projectAllOrbitalNodes({
        timeSec,
        pointerX,
        pointerY,
        scrollRatio: clampedScroll,
        width,
        height,
      });
      const nodeById = new Map(nodes.map((n) => [n.id, n]));

      // Determine cursor-locked orbital node (fallback to canonical project invariant node when idle)
      let lockedNode =
        cursorInside
          ? findNearestOrbitalNode({
              nodes,
              cursorX: cursorClientX,
              cursorY: cursorClientY,
              maxDistancePx: 170,
            })
          : null;

      if (!lockedNode) {
        lockedNode = nodeById.get('proj-core') ?? nodes[0] ?? null;
      }

      // Draw delicate vertical refractive light filaments linking child -> parent across tiers
      ctx.save();
      for (let i = 0; i < nodes.length; i++) {
        const child = nodes[i];
        if (!child.parentId) continue;
        const parent = nodeById.get(child.parentId);
        if (!parent) continue;

        const isHighlighted =
          lockedNode &&
          (lockedNode.id === child.id || lockedNode.id === parent.id);

        const grad = ctx.createLinearGradient(
          child.sx,
          child.sy,
          parent.sx,
          parent.sy
        );
        grad.addColorStop(
          0,
          isHighlighted
            ? 'rgba(94, 234, 212, 0.72)'
            : 'rgba(125, 211, 252, 0.22)'
        );
        grad.addColorStop(
          1,
          isHighlighted
            ? 'rgba(245, 245, 244, 0.42)'
            : 'rgba(245, 245, 244, 0.08)'
        );

        ctx.strokeStyle = grad;
        ctx.lineWidth = isHighlighted ? 1.3 : 0.75;
        ctx.beginPath();
        ctx.moveTo(child.sx, child.sy);
        // Gentle optical curve between tiers
        const midX = (child.sx + parent.sx) * 0.5;
        const midY = (child.sy + parent.sy) * 0.5 - 10;
        ctx.quadraticCurveTo(midX, midY, parent.sx, parent.sy);
        ctx.stroke();
      }
      ctx.restore();

      // Render luminous orbital dust specks along the three rings
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < allSpecks.length; i++) {
        const s = allSpecks[i];
        const angle = s.baseAngle + timeSec * s.angularSpeed;
        const proj = projectStrataPoint({
          tier: s.tier,
          angle,
          radialOffset: s.radialOffset,
          verticalJitter: s.verticalJitter,
          pointerX,
          pointerY,
          scrollRatio: clampedScroll,
          width,
          height,
        });

        if (
          proj.sx < -24 ||
          proj.sx > width + 24 ||
          proj.sy < -24 ||
          proj.sy > height + 24
        ) {
          continue;
        }

        const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 1.45 + s.phase);
        const drawR = s.radius * proj.scale * 2.35;
        ctx.globalAlpha = Math.min(1, s.alpha * proj.alpha * twinkle);
        ctx.drawImage(
          sprites[s.tone],
          proj.sx - drawR,
          proj.sy - drawR,
          drawR * 2,
          drawR * 2
        );
      }

      // Render addressable orbital anchor nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isLocked = lockedNode?.id === n.id;
        const tone: StrataSpectralTone =
          n.tier === 'project'
            ? 'opal'
            : n.tier === 'session'
              ? 'white'
              : 'ice';
        const glowR = isLocked ? 15 : 8.5;
        ctx.globalAlpha = isLocked ? 0.96 : 0.72;
        ctx.drawImage(
          sprites[tone],
          n.sx - glowR,
          n.sy - glowR,
          glowR * 2,
          glowR * 2
        );

        // Crisp physical center dot
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = isLocked ? 1 : 0.82;
        ctx.fillStyle = isLocked ? '#FFFFFF' : '#E4E4E7';
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, isLocked ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'lighter';
      }

      // Central core focal prism dispersion
      const coreX = width * 0.5 + pointerX * 14;
      const coreY = height * 0.455 + pointerY * 9 - clampedScroll * 18;
      const corePulse = 0.92 + 0.08 * Math.sin(timeSec * 1.1);
      const coreR = Math.min(width, height) * 0.13;
      ctx.globalAlpha = 0.58 * corePulse;
      const coreGrad = ctx.createRadialGradient(
        coreX,
        coreY,
        0,
        coreX,
        coreY,
        coreR
      );
      coreGrad.addColorStop(0, 'rgba(244, 255, 251, 0.92)');
      coreGrad.addColorStop(0.24, 'rgba(94, 234, 212, 0.42)');
      coreGrad.addColorStop(0.62, 'rgba(125, 211, 252, 0.12)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(coreX - coreR, coreY - coreR, coreR * 2, coreR * 2);

      // Draw optical targeting reticle on locked orbital node & update imperative HUD
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      if (lockedNode) {
        const rx = lockedNode.sx;
        const ry = lockedNode.sy;
        ctx.save();
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.65)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rx, ry, 11, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle four hairline reticle ticks
        const inner = 13;
        const outer = 18;
        ctx.strokeStyle = 'rgba(245, 245, 244, 0.45)';
        ctx.beginPath();
        ctx.moveTo(rx - outer, ry);
        ctx.lineTo(rx - inner, ry);
        ctx.moveTo(rx + inner, ry);
        ctx.lineTo(rx + outer, ry);
        ctx.moveTo(rx, ry - outer);
        ctx.lineTo(rx, ry - inner);
        ctx.moveTo(rx, ry + inner);
        ctx.lineTo(rx, ry + outer);
        ctx.stroke();
        ctx.restore();

        // Update imperative DOM HUD without triggering React re-renders
        if (hudRef.current && hudUriRef.current && hudMetaRef.current) {
          hudUriRef.current.textContent = lockedNode.uri;
          hudMetaRef.current.textContent = `rev ${lockedNode.rev} · ${lockedNode.status}`;
          hudRef.current.dataset.lockedUri = lockedNode.uri;
          hudRef.current.dataset.lockedTier = lockedNode.tier;
        }
      }

      // Clean obsidian bottom mask into sub-hero editorial band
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

      const nextDelay = Math.max(36, Math.min(180, Math.round(frameCost * 2.5)));
      scheduleNext(nextDelay);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      cursorClientX = e.clientX - rect.left;
      cursorClientY = e.clientY - rect.top;
      cursorInside =
        cursorClientX >= 0 &&
        cursorClientX <= rect.width &&
        cursorClientY >= 0 &&
        cursorClientY <= rect.height;
      targetPointerX = (cursorClientX / rect.width) * 2 - 1;
      targetPointerY = (cursorClientY / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      cursorInside = false;
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      scrollRatio = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(rect.height * 0.8, 1))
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
    section.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });

    // Immediate crisp first frame
    drawFrame(1.6);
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
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  const handleExploreProtocol = () => {
    const target = document.getElementById('protocol-lab');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="GSC Global Shared Context hero"
      data-testid="gsc-hero"
      className="relative overflow-hidden bg-black text-[#F5F5F4]"
    >
      {/* Monumental Optical Memory Strata Stage */}
      <div
        ref={stageRef}
        className="relative flex min-h-[76dvh] flex-col items-center justify-between px-5 pb-6 pt-24 sm:min-h-[80dvh] sm:pt-28 lg:min-h-[84dvh]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-testid="gsc-strata-canvas"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Upper centered serif system identifier */}
        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <p className="font-serif text-[1.65rem] font-light tracking-[-0.015em] text-[#F5F5F4]/95 sm:text-[2.1rem]">
            GSC <span className="italic font-light text-[#5EEAD4]/85">γ</span>
          </p>

          {/* Imperative cursor-locked optical URI readout (unboxed hairline metadata) */}
          <div
            ref={hudRef}
            data-testid="gsc-hero-reticle-hud"
            data-locked-uri="gsc://project/thylas-core/invariants"
            data-locked-tier="project"
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-[0.02em] text-[#A1A1AA] tabular-nums"
          >
            <span
              ref={hudUriRef}
              className="text-[#5EEAD4]"
            >
              gsc://project/thylas-core/invariants
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span ref={hudMetaRef} className="text-[#A1A1AA]">
              rev 42 · verified
            </span>
          </div>
        </div>

        {/* Lower centered monumental Anthropic Serif product wordmark */}
        <div className="relative z-10 mt-auto pt-44 text-center sm:pt-56">
          <h1 className="font-serif text-[clamp(4.75rem,13.5vw,10.25rem)] font-light leading-[0.9] tracking-[-0.035em] text-[#F5F5F4]">
            GSC
          </h1>
        </div>
      </div>

      {/* Sub-hero Editorial Serif Thesis & Single Focal Alabaster Pill CTA */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 pb-28 pt-7 text-center sm:pb-36 sm:pt-11">
        <p className="font-serif text-[1.65rem] font-light leading-[1.3] tracking-[-0.02em] text-[#F5F5F4] sm:text-[2.35rem] [text-wrap:balance]">
          Memory should{' '}
          <em className="italic font-light text-white">compound</em> across
          time, not evaporate at the end of a prompt.
        </p>
        <div className="mt-9 flex items-center justify-center">
          <button
            type="button"
            onClick={handleExploreProtocol}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#F5F5F4] px-7 py-2.5 font-sans text-sm font-medium text-black whitespace-nowrap transition-colors duration-150 hover:bg-white"
          >
            <span>Explore the Protocol</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
