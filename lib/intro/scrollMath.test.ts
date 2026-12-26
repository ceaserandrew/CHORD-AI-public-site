import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePlateauProgress,
  computeSloganVisibility,
  computeStutterPhase,
  dampProgress,
  interpolateActTheme,
  mapActToScrollY,
  mapScrollToProgress,
  shouldTriggerVoiceDwell,
} from './scrollMath';

test('mapScrollToProgress and mapActToScrollY round-trip cleanly across all 12 acts', () => {
  const maxScroll = 11000;
  assert.equal(mapScrollToProgress(0, maxScroll), 0);
  assert.equal(mapScrollToProgress(maxScroll, maxScroll), 11);
  assert.equal(mapScrollToProgress(maxScroll * 2, maxScroll), 11);
  assert.equal(mapScrollToProgress(-100, maxScroll), 0);

  for (let act = 0; act <= 11; act++) {
    const y = mapActToScrollY(act, maxScroll);
    assert.ok(Math.abs(mapScrollToProgress(y, maxScroll) - act) < 1e-9);
  }
});

test('computePlateauProgress is strictly monotonic from 0 to 1', () => {
  assert.equal(computePlateauProgress(0), 0);
  assert.equal(computePlateauProgress(1), 1);

  let prev = -1;
  for (let i = 0; i <= 100; i++) {
    const val = computePlateauProgress(i / 100);
    assert.ok(val > prev, `expected monotonic increase at step ${i}`);
    prev = val;
  }
});

test('dampProgress converges toward target without overshoot', () => {
  let p = 0;
  for (let i = 0; i < 60; i++) {
    p = dampProgress(p, 5, 1 / 60);
    assert.ok(p >= 0 && p <= 5);
  }
  assert.ok(p > 4.95);
});

test('computeStutterPhase activates only in Act 04->05 transition and respects reducedMotion', () => {
  assert.equal(computeStutterPhase(3.9, false).active, false);
  assert.equal(computeStutterPhase(4.12, false).active, true);
  assert.ok(computeStutterPhase(4.12, false).phaseOffset <= 0);
  assert.equal(computeStutterPhase(4.12, true).active, false);
  assert.equal(computeStutterPhase(4.5, false).active, false);
});

test('interpolateActTheme transitions smoothly across all 12 luminous vivid acts to the editorial portal', () => {
  const act1 = interpolateActTheme(0);
  assert.equal(act1.uiTone, 'light');
  assert.equal(act1.nearestAct, 0);

  const act8 = interpolateActTheme(7);
  assert.equal(act8.uiTone, 'light');
  assert.equal(act8.nearestAct, 7);

  const act12 = interpolateActTheme(11);
  assert.equal(act12.uiTone, 'light');
  assert.deepEqual(act12.bgColor, { r: 250, g: 249, b: 246 });
});

test('computeSloganVisibility peaks at act center and fades near act boundary', () => {
  const center = computeSloganVisibility(0);
  assert.equal(center.opacity, 1);

  const seam = computeSloganVisibility(0.49);
  assert.equal(seam.opacity, 0);
});

test('shouldTriggerVoiceDwell blocks fast scrolling, short dwells, and duplicate acts', () => {
  assert.equal(
    shouldTriggerVoiceDwell({
      voiceEnabled: true,
      localOffset: 0.05,
      velocity: 0.08,
      nearestAct: 3,
      lastSpokenAct: 2,
      dwellMs: 260,
    }),
    true
  );

  // Too fast (scrubbing past)
  assert.equal(
    shouldTriggerVoiceDwell({
      voiceEnabled: true,
      localOffset: 0.05,
      velocity: 0.9,
      nearestAct: 3,
      lastSpokenAct: 2,
      dwellMs: 300,
    }),
    false
  );

  // Dwell too short
  assert.equal(
    shouldTriggerVoiceDwell({
      voiceEnabled: true,
      localOffset: 0.05,
      velocity: 0.05,
      nearestAct: 3,
      lastSpokenAct: 2,
      dwellMs: 120,
    }),
    false
  );

  // Already spoke this act
  assert.equal(
    shouldTriggerVoiceDwell({
      voiceEnabled: true,
      localOffset: 0.05,
      velocity: 0.05,
      nearestAct: 3,
      lastSpokenAct: 3,
      dwellMs: 500,
    }),
    false
  );
});
