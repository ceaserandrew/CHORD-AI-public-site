import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRAVITY_RADIUS_PX,
  MAX_PITCH_RAD,
  MAX_YAW_RAD,
  RIPPLE_DURATION_SEC,
  clampOrbitAngle,
  computeRippleEnvelope,
  createGscNebulaParticles,
  projectInteractiveNebulaParticle,
  type GscNebulaInteraction,
  type GscNebulaParticle,
} from './gscNebula';
import {
  createStrataSpecks,
  findNearestOrbitalNode,
  projectAllOrbitalNodes,
  projectStrataPoint,
} from './gscStrata';
import {
  GSC_ACCESS_PATHWAYS,
  GSC_CHAPTERS,
  GSC_CONTEXT_SHEET_MODES,
  GSC_GITHUB_REPO_URL,
  GSC_HERO_VISUAL_SLOT,
  GSC_MEMORY_NODES,
  GSC_OVERVIEW_METRICS,
  GSC_PROTOCOL_GUARANTEES,
  GSC_RELATED_RELEASES,
  GSC_RELEASE_ANCHORS,
  GSC_SCENARIOS,
  GSC_SCREENSHOT_SLOTS,
  GSC_SDK_EXAMPLES,
  GSC_TEMPORAL_MILESTONES,
  GSC_WORKBENCH_DURATION_SEC,
  GSC_WORKBENCH_STAGES,
  GSC_WORKBENCH_TRACKS,
  INITIAL_CONCURRENCY_STATE,
  computeAmnesiaComparison,
  computeHydratedContextStats,
  getGscScreenshotSlot,
  getMilestoneSnapshot,
  reduceConcurrencyState,
  resolveGscWorkbenchState,
} from './gscData';

const NEUTRAL_INTERACTION: GscNebulaInteraction = {
  pointerPxX: 720,
  pointerPxY: 380,
  pointerInfluence: 0,
  pointerNormX: 0,
  pointerNormY: 0,
  yawRad: 0,
  pitchRad: 0,
  scrollRatio: 0,
  ripples: [],
};

test('interactive GSC nebula generator is deterministic and produces finite 3D dome coordinates', () => {
  const a = createGscNebulaParticles(900, 20260719);
  const b = createGscNebulaParticles(900, 20260719);
  assert.deepEqual(a, b);
  assert.equal(a.length, 900);

  const tones = new Set(a.map((p) => p.tone));
  assert.ok(tones.has('white'));
  assert.ok(tones.has('ice'));
  assert.ok(tones.has('azure'));
  assert.ok(tones.has('amber'));

  const projected = projectInteractiveNebulaParticle(
    a[0],
    1.2,
    NEUTRAL_INTERACTION,
    1440,
    760
  );
  assert.ok(Number.isFinite(projected.sx) && Number.isFinite(projected.sy));
  assert.ok(projected.radius > 0 && projected.alpha > 0);
});

test('nebula cursor gravity perturbs nearby particles toward cursor and boosts energy', () => {
  const testParticle: GscNebulaParticle = {
    x: 0,
    y: -0.1,
    z: 0.25,
    radius: 1.5,
    alpha: 0.55,
    phase: 0,
    speed: 0.5,
    tone: 'ice',
    isBokeh: false,
  };

  const base = projectInteractiveNebulaParticle(
    testParticle,
    1.0,
    NEUTRAL_INTERACTION,
    1440,
    760
  );

  // Place cursor 70px to the right of particle (well inside GRAVITY_RADIUS_PX)
  const cursorX = base.sx + 70;
  const cursorY = base.sy;
  assert.ok(70 < GRAVITY_RADIUS_PX);

  const pulled = projectInteractiveNebulaParticle(
    testParticle,
    1.0,
    {
      ...NEUTRAL_INTERACTION,
      pointerPxX: cursorX,
      pointerPxY: cursorY,
      pointerInfluence: 1,
    },
    1440,
    760
  );

  assert.ok(pulled.sx > base.sx, 'cursor gravity should attract particle toward cursor X');
  assert.ok(pulled.energy > 0.2, 'cursor proximity should elevate particle energy');
  assert.ok(pulled.alpha > base.alpha, 'cursor proximity should brighten particle');
});

test('nebula click ripple pulse expands radially, pushes particles outward, and decays to null', () => {
  const ripple = { x: 720, y: 380, startedAtSec: 2.0, strength: 1.0 };

  const early = computeRippleEnvelope(ripple, 2.2);
  const later = computeRippleEnvelope(ripple, 2.8);
  const expired = computeRippleEnvelope(ripple, 2.0 + RIPPLE_DURATION_SEC + 0.1);

  assert.ok(early && later);
  assert.ok(later.radiusPx > early.radiusPx);
  assert.ok(later.intensity < early.intensity);
  assert.equal(expired, null);

  const testParticle: GscNebulaParticle = {
    x: 0.12,
    y: -0.05,
    z: 0.2,
    radius: 1.4,
    alpha: 0.5,
    phase: 0.5,
    speed: 0.4,
    tone: 'white',
    isBokeh: false,
  };

  const base = projectInteractiveNebulaParticle(
    testParticle,
    2.2,
    NEUTRAL_INTERACTION,
    1440,
    760
  );

  // Spawn ripple directly left of particle at exact wavefront distance
  const ringDist = early.radiusPx;
  const pushed = projectInteractiveNebulaParticle(
    testParticle,
    2.2,
    {
      ...NEUTRAL_INTERACTION,
      ripples: [{ x: base.sx - ringDist, y: base.sy, startedAtSec: 2.0, strength: 1.0 }],
    },
    1440,
    760
  );

  assert.ok(pushed.sx > base.sx + 10, 'ripple wavefront should push particle radially outward');
  assert.ok(pushed.energy > 0.5, 'ripple wavefront should boost particle energy');
});

test('nebula 3D drag orbit micro-rotation clamps angles and shifts front/back particles in opposite directions', () => {
  assert.equal(clampOrbitAngle(5, MAX_YAW_RAD), MAX_YAW_RAD);
  assert.equal(clampOrbitAngle(-5, MAX_PITCH_RAD), -MAX_PITCH_RAD);

  const frontParticle: GscNebulaParticle = {
    x: 0,
    y: 0,
    z: 0.65,
    radius: 1.5,
    alpha: 0.6,
    phase: 0,
    speed: 0.5,
    tone: 'azure',
    isBokeh: false,
  };
  const backParticle: GscNebulaParticle = { ...frontParticle, z: -0.65 };

  const frontNeutral = projectInteractiveNebulaParticle(
    frontParticle,
    1.0,
    NEUTRAL_INTERACTION,
    1440,
    760
  );
  const frontRotated = projectInteractiveNebulaParticle(
    frontParticle,
    1.0,
    { ...NEUTRAL_INTERACTION, yawRad: 0.35 },
    1440,
    760
  );
  const backNeutral = projectInteractiveNebulaParticle(
    backParticle,
    1.0,
    NEUTRAL_INTERACTION,
    1440,
    760
  );
  const backRotated = projectInteractiveNebulaParticle(
    backParticle,
    1.0,
    { ...NEUTRAL_INTERACTION, yawRad: 0.35 },
    1440,
    760
  );

  assert.ok(frontRotated.sx > frontNeutral.sx);
  assert.ok(backRotated.sx < backNeutral.sx);
});

test('optical strata speck generator remains deterministic and projects finite coordinates', () => {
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
  assert.ok(pScroll.sy < p0.sy);

  const nodes = projectAllOrbitalNodes({
    timeSec: 1.2,
    pointerX: 0,
    pointerY: 0,
    scrollRatio: 0,
    width: 1440,
    height: 900,
  });
  const target = nodes[3];
  const hit = findNearestOrbitalNode({
    nodes,
    cursorX: target.sx + 4,
    cursorY: target.sy - 3,
    maxDistancePx: 80,
  });
  assert.equal(hit?.id, target.id);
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

test('6-track GSC lifecycle workbench resolves stages, clamps time, and identifies active track events', () => {
  assert.equal(GSC_WORKBENCH_TRACKS.length, 6);
  assert.equal(GSC_WORKBENCH_STAGES.length, 5);

  const start = resolveGscWorkbenchState(-5);
  assert.equal(start.timeSec, 0);
  assert.equal(start.stage.id, 'stage-write');

  const conflict = resolveGscWorkbenchState(11.4);
  assert.equal(conflict.stage.id, 'stage-conflict');
  assert.ok(conflict.activeEventIds.includes('cg-1'));

  const end = resolveGscWorkbenchState(999);
  assert.equal(end.timeSec, GSC_WORKBENCH_DURATION_SEC);
  assert.equal(end.stage.id, 'stage-promote');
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

test('GSC 6-chapter editorial structure, screenshot slots, and strict independence from Thylas', () => {
  assert.equal(GSC_CHAPTERS.length, 6);
  assert.equal(GSC_CONTEXT_SHEET_MODES.length, 3);
  assert.equal(GSC_SCREENSHOT_SLOTS.length, 3);
  assert.equal(getGscScreenshotSlot('revision-diff').figureNumber, 'Fig. 02');
  assert.equal(GSC_SDK_EXAMPLES.length, 3);
  assert.equal(GSC_ACCESS_PATHWAYS[0]?.href, '/developers/open-source');

  // Strict narrative independence: zero Thylas mentions inside GSC protocol data
  const serializedGscData = JSON.stringify({
    GSC_CHAPTERS,
    GSC_SCREENSHOT_SLOTS,
    GSC_CONTEXT_SHEET_MODES,
    GSC_SCENARIOS,
    GSC_WORKBENCH_STAGES,
    GSC_MEMORY_NODES,
    GSC_TEMPORAL_MILESTONES,
    INITIAL_CONCURRENCY_STATE,
    GSC_PROTOCOL_GUARANTEES,
    GSC_SDK_EXAMPLES,
    GSC_ACCESS_PATHWAYS,
  }).toLowerCase();

  assert.equal(
    serializedGscData.includes('thylas'),
    false,
    'GSC protocol data must remain strictly independent from Thylas'
  );
});

test('GSC OpenAI-style release page placeholders, metrics, anchors, and related cards remain valid and asset-placeholder pure', () => {
  assert.equal(GSC_GITHUB_REPO_URL, 'https://github.com/CHORD-ai-org/GSC');
  assert.equal(GSC_HERO_VISUAL_SLOT.figureNumber, 'Fig. 00');
  assert.equal(GSC_HERO_VISUAL_SLOT.aspectRatio, '16:9');
  assert.equal(GSC_HERO_VISUAL_SLOT.src, null);

  assert.equal(GSC_RELEASE_ANCHORS.length, 6);
  assert.equal(GSC_OVERVIEW_METRICS.length, 3);

  assert.equal(GSC_RELATED_RELEASES.length, 3);
  for (const card of GSC_RELATED_RELEASES) {
    assert.ok(card.href.startsWith('/'), `related link ${card.href} must be an internal route`);
    assert.equal(card.src, null, `related card ${card.id} must remain a clean placeholder`);
  }

  for (const slot of GSC_SCREENSHOT_SLOTS) {
    assert.equal(slot.src, null, `screenshot slot ${slot.id} must remain a clean placeholder`);
  }

  const serializedReleaseData = JSON.stringify({
    GSC_HERO_VISUAL_SLOT,
    GSC_RELEASE_ANCHORS,
    GSC_OVERVIEW_METRICS,
    GSC_RELATED_RELEASES,
  }).toLowerCase();

  assert.equal(
    serializedReleaseData.includes('thylas'),
    false,
    'GSC release metadata must remain strictly independent from Thylas'
  );
});
