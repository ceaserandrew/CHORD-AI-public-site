import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACT_Z_SPACING,
  CAMERA_LEAD_Z,
  computeCameraRig,
  computeWorldSloganOpacity,
  getActWorldZ,
  isZoneVisibleForCamera,
} from './cameraFlight';

test('getActWorldZ places all 12 acts sequentially along -Z', () => {
  assert.equal(getActWorldZ(0), 0);
  assert.equal(getActWorldZ(2), -2 * ACT_Z_SPACING);
  assert.equal(getActWorldZ(11), -11 * ACT_Z_SPACING);
});

test('computeCameraRig leads focal plane by CAMERA_LEAD_Z and reacts to pointer parallax', () => {
  const centered = computeCameraRig({
    progress: 2, // Act 03 Flower Garden
    pointerNormX: 0,
    pointerNormY: 0,
    time: 0,
    reducedMotion: false,
  });
  assert.equal(centered.focalZ, -2 * ACT_Z_SPACING);
  assert.equal(centered.cameraPos[2], centered.focalZ + CAMERA_LEAD_Z);
  assert.equal(centered.portalClearAlpha, 0);

  const tiltedRight = computeCameraRig({
    progress: 2,
    pointerNormX: 1,
    pointerNormY: -0.5,
    time: 0,
    reducedMotion: false,
  });
  assert.ok(tiltedRight.cameraPos[0] > centered.cameraPos[0] + 1);
  assert.ok(tiltedRight.cameraPos[1] > centered.cameraPos[1]);
});

test('reducedMotion disables pointer parallax and drift while preserving Z flight', () => {
  const rig = computeCameraRig({
    progress: 7, // Act 08 Hexagons
    pointerNormX: 0.9,
    pointerNormY: -0.8,
    time: 4.2,
    reducedMotion: true,
  });
  assert.equal(rig.cameraPos[0], 0);
  assert.equal(rig.cameraPos[2], -7 * ACT_Z_SPACING + CAMERA_LEAD_Z);
});

test('Act 12 Editorial Portal reaches full clear alpha and hides 3D slogan mesh', () => {
  const rig = computeCameraRig({
    progress: 11,
    pointerNormX: 0,
    pointerNormY: 0,
    time: 0,
    reducedMotion: false,
  });
  assert.equal(rig.portalClearAlpha, 1);
  assert.equal(computeWorldSloganOpacity(11, 11), 0);
  assert.equal(computeWorldSloganOpacity(2, 2), 1);
  assert.equal(computeWorldSloganOpacity(2, 4), 0);
});

test('isZoneVisibleForCamera activates nearby zones and culls far zones', () => {
  const camZ = getActWorldZ(2) + CAMERA_LEAD_Z;
  assert.equal(isZoneVisibleForCamera(getActWorldZ(2), camZ), true);
  assert.equal(isZoneVisibleForCamera(getActWorldZ(3), camZ), true);
  assert.equal(isZoneVisibleForCamera(getActWorldZ(8), camZ), false);
});
