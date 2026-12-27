import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NARRATIVE_ARROW_BASE_POS,
  computeArrowHoverKinematics,
} from './narrativeArrow3d';

test('narrative 3D arrow sits in front of Act 01 slogan plane below headline', () => {
  assert.equal(NARRATIVE_ARROW_BASE_POS.x, 0);
  assert.ok(NARRATIVE_ARROW_BASE_POS.y < -1.2);
  assert.ok(NARRATIVE_ARROW_BASE_POS.z > 1.0);
});

test('arrow kinematics smoothly damps hover surge and lifts scale/emissive', () => {
  const rest = computeArrowHoverKinematics({
    currentHover: 0,
    targetHover: 0,
    time: 0,
    dt: 0.016,
    reducedMotion: false,
  });
  assert.equal(rest.scale, 1);
  assert.ok(rest.emissiveIntensity > 0);

  const mid = computeArrowHoverKinematics({
    currentHover: 0,
    targetHover: 1,
    time: 0,
    dt: 0.05,
    reducedMotion: false,
  });
  assert.ok(mid.hover > 0 && mid.hover < 1);
  assert.ok(mid.offsetX > rest.offsetX);
  assert.ok(mid.offsetZ > rest.offsetZ);
  assert.ok(mid.scale > rest.scale);
  assert.ok(mid.emissiveIntensity > rest.emissiveIntensity);
});

test('reducedMotion snaps hover state cleanly without idle oscillation', () => {
  const snapped = computeArrowHoverKinematics({
    currentHover: 0,
    targetHover: 1,
    time: 2.5,
    dt: 0.016,
    reducedMotion: true,
  });
  assert.equal(snapped.hover, 1);
  assert.equal(snapped.offsetY, 0.05);
  assert.equal(snapped.scale, 1.09);
});
