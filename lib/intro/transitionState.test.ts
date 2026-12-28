import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeHomeStageScrollTransform,
  computeSeamlessTransitionPlan,
  decayTransitionImpulse,
  isShared3DStageRoute,
  resolveSharedStageMode,
  resolveTransitionDirection,
  stepArrowVisibility,
} from './transitionState';

test('isShared3DStageRoute matches only / and /narrative', () => {
  assert.equal(isShared3DStageRoute('/'), true);
  assert.equal(isShared3DStageRoute('/narrative'), true);
  assert.equal(isShared3DStageRoute('/company/careers'), false);
  assert.equal(isShared3DStageRoute('/products/thylas'), false);
  assert.equal(isShared3DStageRoute('/research'), false);
  assert.equal(isShared3DStageRoute(null), false);
});

test('resolveSharedStageMode maps routes cleanly', () => {
  assert.equal(resolveSharedStageMode('/'), 'home');
  assert.equal(resolveSharedStageMode('/narrative'), 'narrative');
  assert.equal(resolveSharedStageMode('/company/careers'), 'inactive');
});

test('resolveTransitionDirection handles query strings and anchors', () => {
  assert.equal(resolveTransitionDirection('/', '/narrative'), 'home-to-narrative');
  assert.equal(
    resolveTransitionDirection('/', '/narrative?ref=hero#act-1'),
    'home-to-narrative'
  );
  assert.equal(resolveTransitionDirection('/narrative', '/'), 'narrative-to-home');
  assert.equal(resolveTransitionDirection('/narrative', '/#top'), 'narrative-to-home');
  assert.equal(resolveTransitionDirection('/', '/company/careers'), 'none');
  assert.equal(resolveTransitionDirection('/company/careers', '/narrative'), 'none');
});

test('home-to-narrative from top hero uses zero-veil direct handoff with subtle depth breath', () => {
  const plan = computeSeamlessTransitionPlan({
    fromPathname: '/',
    toHref: '/narrative',
    currentScrollY: 12,
    currentProgress: 0,
    reducedMotion: false,
  });

  assert.equal(plan.direction, 'home-to-narrative');
  assert.equal(plan.useOpticalVeil, false);
  assert.ok(plan.leadOutMs > 0 && plan.leadOutMs <= 200);
  assert.equal(plan.veilFadeOutMs, 0);
  assert.equal(plan.shouldResetProgress, true);
  assert.ok(plan.cameraImpulseZ < 0);
});

test('home-to-narrative when scrolled into editorial sections uses warm optical veil', () => {
  const plan = computeSeamlessTransitionPlan({
    fromPathname: '/',
    toHref: '/narrative',
    currentScrollY: 980,
    currentProgress: 0,
    reducedMotion: false,
  });

  assert.equal(plan.direction, 'home-to-narrative');
  assert.equal(plan.useOpticalVeil, true);
  assert.ok(plan.veilFadeOutMs > 0);
  assert.equal(plan.cameraImpulseZ, 0);
});

test('narrative-to-home near Act 01 uses zero-veil direct handoff', () => {
  const plan = computeSeamlessTransitionPlan({
    fromPathname: '/narrative',
    toHref: '/',
    currentScrollY: 40,
    currentProgress: 0.12,
    reducedMotion: false,
  });

  assert.equal(plan.direction, 'narrative-to-home');
  assert.equal(plan.useOpticalVeil, false);
  assert.equal(plan.shouldResetProgress, true);
  assert.ok(plan.cameraImpulseZ > 0);
});

test('narrative-to-home from deep Acts uses optical veil and resets progress', () => {
  const plan = computeSeamlessTransitionPlan({
    fromPathname: '/narrative',
    toHref: '/',
    currentScrollY: 8500,
    currentProgress: 6.4,
    reducedMotion: false,
  });

  assert.equal(plan.direction, 'narrative-to-home');
  assert.equal(plan.useOpticalVeil, true);
  assert.equal(plan.shouldResetProgress, true);
  assert.ok(plan.veilFadeOutMs >= 300);
});

test('reducedMotion skips delays, veil, and camera impulse while resetting progress', () => {
  const plan = computeSeamlessTransitionPlan({
    fromPathname: '/narrative',
    toHref: '/',
    currentScrollY: 4200,
    currentProgress: 5.0,
    reducedMotion: true,
  });

  assert.equal(plan.direction, 'narrative-to-home');
  assert.equal(plan.useOpticalVeil, false);
  assert.equal(plan.leadOutMs, 0);
  assert.equal(plan.veilFadeOutMs, 0);
  assert.equal(plan.cameraImpulseZ, 0);
  assert.equal(plan.shouldResetProgress, true);
});

test('computeHomeStageScrollTransform pins narrative, translates home, and pauses offscreen', () => {
  const narrative = computeHomeStageScrollTransform({
    mode: 'narrative',
    scrollY: 4800,
    viewportHeight: 900,
  });
  assert.deepEqual(narrative, { translateY: 0, isRenderActive: true });

  const homeTop = computeHomeStageScrollTransform({
    mode: 'home',
    scrollY: 0,
    viewportHeight: 900,
  });
  assert.deepEqual(homeTop, { translateY: -0, isRenderActive: true });

  const homeMid = computeHomeStageScrollTransform({
    mode: 'home',
    scrollY: 320,
    viewportHeight: 900,
  });
  assert.deepEqual(homeMid, { translateY: -320, isRenderActive: true });

  const homePastHero = computeHomeStageScrollTransform({
    mode: 'home',
    scrollY: 1600,
    viewportHeight: 900,
  });
  assert.equal(homePastHero.isRenderActive, false);
  assert.equal(homePastHero.translateY, -948);
});

test('stepArrowVisibility smoothly damps and snaps cleanly under reducedMotion', () => {
  const midFadeOut = stepArrowVisibility({
    current: 1,
    target: 0,
    dt: 0.05,
    reducedMotion: false,
  });
  assert.ok(midFadeOut > 0.3 && midFadeOut < 0.8);

  const instant = stepArrowVisibility({
    current: 1,
    target: 0,
    dt: 0.016,
    reducedMotion: true,
  });
  assert.equal(instant, 0);
});

test('decayTransitionImpulse decays smoothly toward zero', () => {
  const next = decayTransitionImpulse({
    current: -0.65,
    dt: 0.05,
    reducedMotion: false,
  });
  assert.ok(next < 0 && next > -0.65);

  assert.equal(
    decayTransitionImpulse({ current: -0.65, dt: 0.016, reducedMotion: true }),
    0
  );
});
