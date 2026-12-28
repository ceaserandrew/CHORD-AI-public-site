import { NARRATIVE_ROUTE } from '@/lib/navigation';

export type SharedStageMode = 'home' | 'narrative' | 'inactive';

export type SeamlessTransitionDirection =
  | 'home-to-narrative'
  | 'narrative-to-home'
  | 'none';

export type SeamlessTransitionPhase =
  | 'idle'
  | 'exiting-to-narrative'
  | 'exiting-to-home';

export interface SeamlessTransitionPlan {
  direction: SeamlessTransitionDirection;
  useOpticalVeil: boolean;
  leadOutMs: number;
  veilFadeOutMs: number;
  shouldResetProgress: boolean;
  cameraImpulseZ: number;
}

/**
 * Progress threshold under which /narrative -> / can hand off directly
 * without an atmospheric veil because the live 3D camera is still inside sunlit Act 01.
 */
export const DIRECT_HANDOFF_PROGRESS_MAX = 0.35;

/**
 * ScrollY threshold (px) under which / -> /narrative can hand off directly
 * without an atmospheric veil because the Act 01 3D mosaic hero fills the viewport.
 */
export const DIRECT_HANDOFF_SCROLL_Y_MAX = 80;

/**
 * Returns true when the given pathname shares the persistent 3D WebGL stage.
 */
export function isShared3DStageRoute(pathname: string | null | undefined): boolean {
  return pathname === '/' || pathname === NARRATIVE_ROUTE;
}

/**
 * Maps a Next.js pathname to the active persistent 3D stage mode.
 */
export function resolveSharedStageMode(
  pathname: string | null | undefined
): SharedStageMode {
  if (pathname === '/') return 'home';
  if (pathname === NARRATIVE_ROUTE) return 'narrative';
  return 'inactive';
}

/**
 * Determines whether a navigation between two routes qualifies for the
 * seamless shared-stage transition choreography.
 */
export function resolveTransitionDirection(
  fromPathname: string | null | undefined,
  toHref: string
): SeamlessTransitionDirection {
  const normalizedTarget = toHref.split('?')[0]?.split('#')[0] ?? toHref;
  if (fromPathname === '/' && normalizedTarget === NARRATIVE_ROUTE) {
    return 'home-to-narrative';
  }
  if (fromPathname === NARRATIVE_ROUTE && normalizedTarget === '/') {
    return 'narrative-to-home';
  }
  return 'none';
}

/**
 * Computes the exact choreography plan (direct zero-veil handoff vs. warm-ivory
 * atmospheric dissolve, timing, progress reset, and subtle 3D camera breath)
 * for any / <-> /narrative transition.
 */
export function computeSeamlessTransitionPlan(params: {
  fromPathname: string | null | undefined;
  toHref: string;
  currentScrollY: number;
  currentProgress: number;
  reducedMotion: boolean;
}): SeamlessTransitionPlan {
  const {
    fromPathname,
    toHref,
    currentScrollY,
    currentProgress,
    reducedMotion,
  } = params;

  const direction = resolveTransitionDirection(fromPathname, toHref);

  if (direction === 'none') {
    return {
      direction: 'none',
      useOpticalVeil: false,
      leadOutMs: 0,
      veilFadeOutMs: 0,
      shouldResetProgress: false,
      cameraImpulseZ: 0,
    };
  }

  if (reducedMotion) {
    return {
      direction,
      useOpticalVeil: false,
      leadOutMs: 0,
      veilFadeOutMs: 0,
      shouldResetProgress: true,
      cameraImpulseZ: 0,
    };
  }

  if (direction === 'home-to-narrative') {
    const isAtHero = currentScrollY <= DIRECT_HANDOFF_SCROLL_Y_MAX;
    return {
      direction,
      useOpticalVeil: !isAtHero,
      leadOutMs: isAtHero ? 150 : 210,
      veilFadeOutMs: isAtHero ? 0 : 320,
      shouldResetProgress: true,
      cameraImpulseZ: isAtHero ? -0.65 : 0,
    };
  }

  const isNearActOne = currentProgress <= DIRECT_HANDOFF_PROGRESS_MAX;
  return {
    direction,
    useOpticalVeil: !isNearActOne,
    leadOutMs: isNearActOne ? 140 : 220,
    veilFadeOutMs: isNearActOne ? 0 : 340,
    shouldResetProgress: true,
    cameraImpulseZ: isNearActOne ? 0.45 : 0,
  };
}

/**
 * Computes the vertical scroll offset (px) and active rendering flag for the
 * persistent fixed 3D stage wrapper when on "/" vs "/narrative".
 */
export function computeHomeStageScrollTransform(params: {
  mode: SharedStageMode;
  scrollY: number;
  viewportHeight: number;
}): {
  translateY: number;
  isRenderActive: boolean;
} {
  const { mode, scrollY, viewportHeight } = params;
  if (mode === 'inactive') {
    return { translateY: 0, isRenderActive: false };
  }
  if (mode === 'narrative') {
    return { translateY: 0, isRenderActive: true };
  }

  const safeVh = Math.max(620, viewportHeight);
  const clampedScroll = Math.max(0, scrollY);
  const offscreenLimit = safeVh + 48;

  return {
    translateY: -Math.min(clampedScroll, offscreenLimit),
    isRenderActive: clampedScroll < offscreenLimit,
  };
}

/**
 * Frame-rate independent damping for the in-scene 3D crimson arrow visibility
 * (1 on "/" hero, 0 on "/narrative").
 */
export function stepArrowVisibility(params: {
  current: number;
  target: number;
  dt: number;
  reducedMotion: boolean;
}): number {
  const { current, target, dt, reducedMotion } = params;
  const clampedTarget = Math.max(0, Math.min(1, target));
  if (reducedMotion) return clampedTarget;

  const safeDt = Math.min(0.05, Math.max(0.001, dt));
  const lambda = clampedTarget < current ? 11.5 : 8.0;
  const next = current + (clampedTarget - current) * (1 - Math.exp(-lambda * safeDt));

  if (Math.abs(next - clampedTarget) < 0.004) {
    return clampedTarget;
  }
  return next;
}

/**
 * Exponentially decays a one-shot 3D camera depth transition impulse back to 0.
 */
export function decayTransitionImpulse(params: {
  current: number;
  dt: number;
  reducedMotion: boolean;
}): number {
  const { current, dt, reducedMotion } = params;
  if (reducedMotion || Math.abs(current) < 0.002) {
    return 0;
  }
  const safeDt = Math.min(0.05, Math.max(0.001, dt));
  return current * Math.exp(-5.8 * safeDt);
}
