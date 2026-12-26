import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeForegroundTransforms,
  computePlateTransforms,
  INTRO_PLATES,
} from './plateChoreography';

function platesById(
  progress: number,
  extra?: Partial<{ reducedMotion: boolean; stutterDesaturate: number }>
) {
  const frames = computePlateTransforms({
    progress,
    pointerNormX: 0,
    pointerNormY: 0,
    voiceEnergy: 0,
    stutterDesaturate: extra?.stutterDesaturate ?? 0,
    reducedMotion: extra?.reducedMotion ?? false,
  });
  return Object.fromEntries(frames.map((f) => [f.id, f]));
}

function fgById(progress: number, reducedMotion = false) {
  const frames = computeForegroundTransforms({
    progress,
    pointerNormX: 0.5,
    pointerNormY: -0.5,
    voiceEnergy: 0,
    stutterDesaturate: 0,
    reducedMotion,
  });
  return Object.fromEntries(frames.map((f) => [f.id, f]));
}

test('Act 01 opens cleanly on vivid mosaic tiles while later worlds stay hidden', () => {
  const map = platesById(0);
  assert.equal(INTRO_PLATES.length, 6);
  assert.equal(map.mosaic.opacity, 1);
  assert.equal(map.mosaic.visible, true);
  assert.equal(map.flowers.visible, false);
  assert.equal(map.ferns.visible, false);
  assert.equal(map.spirals.visible, false);
  assert.equal(map.hexagons.visible, false);
  assert.equal(map.ripples.visible, false);
});

test('Each thematic act peaks on its matching vivid natural/craft scenic plate', () => {
  assert.equal(platesById(2).flowers.opacity, 1);
  assert.equal(platesById(3).ferns.opacity, 1);
  assert.equal(platesById(6).spirals.opacity, 1);
  assert.equal(platesById(7).hexagons.opacity, 1);
  assert.equal(platesById(9).ripples.opacity, 1);
});

test('Foreground 3D occlusion stage overlaps Act 03 flowers & parts outward on exit', () => {
  const peak = fgById(2.0).flowers;
  const exiting = fgById(2.68).flowers;
  assert.equal(peak.visible, true);
  assert.equal(peak.opacity, 1);
  assert.ok(exiting.partXPercent > peak.partXPercent);
  assert.ok(exiting.scale > peak.scale);
});

test('Act 12 Editorial Portal clears all background plates and foreground occluders to zero', () => {
  const bg = platesById(11);
  const fg = fgById(11);
  for (const plate of INTRO_PLATES) {
    assert.equal(bg[plate.id].opacity, 0, `${plate.id} bg must dissolve by Act 12`);
    assert.equal(bg[plate.id].visible, false);
    assert.equal(fg[plate.id].opacity, 0, `${plate.id} fg must dissolve by Act 12`);
    assert.equal(fg[plate.id].visible, false);
  }
});

test('reducedMotion disables pointer parallax, parting, and rotation jitter', () => {
  const frames = computePlateTransforms({
    progress: 2.0,
    pointerNormX: 0.9,
    pointerNormY: -0.9,
    voiceEnergy: 0.8,
    stutterDesaturate: 0,
    reducedMotion: true,
  });
  const flowers = frames.find((f) => f.id === 'flowers');
  assert.ok(flowers);
  assert.equal(flowers.rotateDeg, 0);
  assert.equal(flowers.translateXPercent, 0);
  assert.equal(flowers.translateYPercent, 0);

  const fg = fgById(2.0, true).flowers;
  assert.equal(fg.parallaxXPercent, 0);
  assert.equal(fg.parallaxYPercent, 0);
  assert.equal(fg.partXPercent, 0);
});
