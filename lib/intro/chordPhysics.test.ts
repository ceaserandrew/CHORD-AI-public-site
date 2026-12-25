import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGENT_CLUSTERS,
  createInitialChords,
  pointToSegmentDistance,
  stepChords,
  tryPluckChord,
} from './chordPhysics';

test('createInitialChords generates 12 valid chords referencing existing clusters', () => {
  const chords = createInitialChords();
  assert.equal(chords.length, 12);
  for (const chord of chords) {
    assert.ok(chord.fromCluster >= 0 && chord.fromCluster < AGENT_CLUSTERS.length);
    assert.ok(chord.toCluster >= 0 && chord.toCluster < AGENT_CLUSTERS.length);
    assert.notEqual(chord.fromCluster, chord.toCluster);
  }
});

test('pointToSegmentDistance returns exact perpendicular distance', () => {
  assert.equal(pointToSegmentDistance(50, 10, 0, 0, 100, 0), 10);
  assert.equal(pointToSegmentDistance(120, 0, 0, 0, 100, 0), 20);
});

test('tryPluckChord imparts energy, starts travelling pulse, and decays smoothly to rest', () => {
  const chords = createInitialChords();
  const chord = chords[0];

  const plucked = tryPluckChord(chord, 50, 6, 8, 0, 0, 100, 0);
  assert.equal(plucked, true);
  assert.ok(Math.abs(chord.velocity) > 0);
  assert.equal(chord.pulseProgress, 0);

  // Cooldown prevents immediate re-pluck on same frame
  assert.equal(tryPluckChord(chord, 50, 6, 8, 0, 0, 100, 0), false);

  let maxDisp = 0;
  for (let i = 0; i < 240; i++) {
    stepChords(chords, 1 / 60);
    maxDisp = Math.max(maxDisp, Math.abs(chord.displacement));
    assert.ok(Number.isFinite(chord.displacement));
  }

  assert.ok(maxDisp > 2, 'chord should visibly oscillate after pluck');
  assert.ok(Math.abs(chord.displacement) < 0.25, 'chord should damp toward rest');
  assert.equal(chord.pulseProgress, -1, 'travelling pulse should complete');
});
