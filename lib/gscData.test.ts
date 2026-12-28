import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createStrataSpecks,
  findNearestOrbitalNode,
  projectAllOrbitalNodes,
  projectStrataPoint,
} from './gscStrata';
import {
  GSC_CHAPTERS,
  GSC_MEMORY_NODES,
  GSC_SDK_EXAMPLES,
  GSC_TEMPORAL_MILESTONES,
  INITIAL_CONCURRENCY_STATE,
  computeAmnesiaComparison,
  computeHydratedContextStats,
  getMilestoneSnapshot,
  reduceConcurrencyState,
} from './gscData';

test('optical strata speck generator is deterministic and projects finite screen coordinates', () => {
  const a = createStrataSpecks(120, 20260606);
  const b = createStrataSpecks(120, 20260606);
  assert.deepEqual(a, b);
  assert.equal(a.length, 120);

  const p0 = projectStrataPoint({
    tier: 'session',
    angle: 0.5,
    pointerX: 0,
    pointerY: 0,
    scrollRatio: 0,
    width: 1440,
    height: 900,
  });
  const pScroll = projectStrataPoint({
    tier: 'session',
    angle: 0.5,
    pointerX: 0,
    pointerY: 0,
    scrollRatio: 1,
    width: 1440,
    height: 900,
  });
  assert.ok(Number.isFinite(p0.sx) && Number.isFinite(p0.sy));
  // Session inner ring lifts upward during scroll stratification
  assert.ok(pScroll.sy < p0.sy);
});

test('orbital node projection and cursor nearest-node hit solver lock onto exact nodes', () => {
  const nodes = projectAllOrbitalNodes({
    timeSec: 1.2,
    pointerX: 0,
    pointerY: 0,
    scrollRatio: 0,
    width: 1440,
    height: 900,
  });
  assert.ok(nodes.length >= 10);

  const target = nodes[3];
  const hit = findNearestOrbitalNode({
    nodes,
    cursorX: target.sx + 4,
    cursorY: target.sy - 3,
    maxDistancePx: 80,
  });
  assert.equal(hit?.id, target.id);

  const miss = findNearestOrbitalNode({
    nodes,
    cursorX: -5000,
    cursorY: -5000,
    maxDistancePx: 80,
  });
  assert.equal(miss, null);
});

test('amnesia tax model scales monotonically and demonstrates dramatic GSC savings over 30 sessions', () => {
  const s1 = computeAmnesiaComparison('schema-migration', 1);
  const s30 = computeAmnesiaComparison('schema-migration', 30);

  assert.equal(s1.curve.length, 30);
  assert.ok(s30.rawTokens > s1.rawTokens * 10);
  assert.ok(s30.gscTokens < s30.rawTokens * 0.05);
  assert.ok(s30.tokenSavingsPct > 95);
  assert.ok(s30.rawDriftPct > s1.rawDriftPct);
  assert.ok(s30.gscDriftPct < 2.0);
});

test('scope lens hydration calculator sums exact pinned node tokens and compression ratio', () => {
  const defaultPinned = GSC_MEMORY_NODES.filter((n) => n.defaultPinned).map(
    (n) => n.id
  );
  const stats = computeHydratedContextStats(defaultPinned);
  assert.equal(stats.pinnedNodes.length, defaultPinned.length);
  assert.ok(stats.totalGscTokens > 0);
  assert.ok(stats.totalRawEquivalentTokens > stats.totalGscTokens);
  assert.ok(stats.compressionRatio > 20);

  const empty = computeHydratedContextStats([]);
  assert.equal(empty.totalGscTokens, 0);
  assert.equal(empty.compressionRatio, 0);
});

test('temporal compounding milestones advance reuse and clamp out-of-range indices', () => {
  assert.equal(GSC_TEMPORAL_MILESTONES.length, 5);
  const first = getMilestoneSnapshot(-3);
  const last = getMilestoneSnapshot(99);
  assert.equal(first.index, 0);
  assert.equal(last.index, 4);
  assert.ok(last.reusedKnowledgePct > first.reusedKnowledgePct);
  assert.ok(last.supersededCount > first.supersededCount);
});

test('multi-agent concurrency reducer isolates conflicts, commits atomically, and resets cleanly', () => {
  const conflict = reduceConcurrencyState(INITIAL_CONCURRENCY_STATE, {
    type: 'SIMULATE_CONFLICT',
  });
  assert.equal(conflict.phase, 'conflict-detected');
  assert.equal(conflict.revision, 42);
  assert.equal(
    conflict.actors.filter((a) => a.status === 'branching').length,
    2
  );

  const switched = reduceConcurrencyState(conflict, {
    type: 'SELECT_BRANCH',
    branch: 'wam-arch',
  });
  assert.equal(switched.selectedBranch, 'wam-arch');

  const merged = reduceConcurrencyState(switched, { type: 'APPROVE_COMMIT' });
  assert.equal(merged.phase, 'merged');
  assert.equal(merged.revision, 43);
  assert.ok(merged.actors.every((a) => a.status === 'synced'));

  const reset = reduceConcurrencyState(merged, { type: 'RESET' });
  assert.equal(reset.phase, 'idle');
  assert.equal(reset.revision, 42);
});

test('GSC curatorial chapters and SDK examples are complete and non-empty', () => {
  assert.equal(GSC_CHAPTERS.length, 5);
  assert.equal(GSC_SDK_EXAMPLES.length, 3);
  for (const ex of GSC_SDK_EXAMPLES) {
    assert.ok(ex.code.includes('gsc'));
    assert.ok(ex.responseJson.startsWith('{'));
  }
});
