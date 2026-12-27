import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampUnit,
  createNebulaParticles,
  projectNebulaParticle,
} from './thylasNebula';
import {
  ACCESS_PATHWAYS,
  FOOTER_SOCIAL_LINKS,
  GSC_SCOPE_LAYERS,
  THYLAS_CHAPTERS,
  UNIFIED_FOOTER_COLUMNS,
  VERIFICATION_INVARIANTS,
  WORKBENCH_DURATION_SEC,
  WORKBENCH_STAGES,
  WORKBENCH_TRACKS,
  WORKSPACE_ARTIFACT_MODES,
  formatTimelineClock,
  isValidUnifiedRoute,
  resolveWorkbenchState,
} from './thylasData';

test('nebula particle generator is deterministic and projects finite screen coordinates', () => {
  const runA = createNebulaParticles(240, 12345);
  const runB = createNebulaParticles(240, 12345);
  assert.equal(runA.length, 240);
  assert.deepEqual(runA[0], runB[0]);
  assert.deepEqual(runA[239], runB[239]);

  assert.equal(clampUnit(2.5), 1);
  assert.equal(clampUnit(-4), -1);
  assert.equal(clampUnit(Number.NaN), 0);

  for (const p of runA) {
    const projected = projectNebulaParticle(p, 3.2, 0.4, -0.2, 0.25, 1440, 900);
    assert.equal(Number.isFinite(projected.sx), true);
    assert.equal(Number.isFinite(projected.sy), true);
    assert.ok(projected.radius > 0);
    assert.ok(projected.alpha > 0 && projected.alpha <= 1);
  }
});

test('workbench timeline resolves monotonically across all 5 stages and clamps boundaries', () => {
  assert.equal(formatTimelineClock(0), '0:00');
  assert.equal(formatTimelineClock(9.8), '0:09');
  assert.equal(formatTimelineClock(28), '0:28');
  assert.equal(formatTimelineClock(999), '0:28');

  const start = resolveWorkbenchState(-5);
  assert.equal(start.timeSec, 0);
  assert.equal(start.stage.index, 0);
  assert.equal(start.progressPercent, 0);

  const mid = resolveWorkbenchState(11.6);
  assert.equal(mid.stage.index, 2);
  assert.ok(mid.activeEventIds.includes('hi-2'));
  assert.ok(mid.activeEventIds.includes('vg-1'));

  const end = resolveWorkbenchState(WORKBENCH_DURATION_SEC + 10);
  assert.equal(end.timeSec, WORKBENCH_DURATION_SEC);
  assert.equal(end.stage.index, WORKBENCH_STAGES.length - 1);
  assert.equal(end.progressPercent, 100);
});

test('thylas product chapters, workbench tracks, and interactive tabs are complete and pure English', () => {
  const cjk = /[\u4e00-\u9fff]/;
  assert.equal(THYLAS_CHAPTERS.length, 6);
  assert.equal(WORKBENCH_TRACKS.length, 6);
  assert.equal(WORKSPACE_ARTIFACT_MODES.length, 3);
  assert.equal(GSC_SCOPE_LAYERS.length, 3);
  assert.equal(VERIFICATION_INVARIANTS.length, 3);
  assert.equal(ACCESS_PATHWAYS.length, 3);

  for (const ch of THYLAS_CHAPTERS) {
    assert.equal(cjk.test(ch.label), false);
    assert.equal(cjk.test(ch.heading), false);
  }
});

test('unified 5-column footer, social brand links, and Thylas pathways resolve cleanly', () => {
  assert.equal(UNIFIED_FOOTER_COLUMNS.length, 5);
  assert.deepEqual(
    FOOTER_SOCIAL_LINKS.map((s) => s.platform),
    ['x', 'youtube', 'linkedin', 'github', 'discord', 'instagram']
  );

  for (const social of FOOTER_SOCIAL_LINKS) {
    assert.ok(social.label.length > 0);
    if (social.external) {
      assert.ok(social.href.startsWith('https://'));
    } else {
      assert.equal(isValidUnifiedRoute(social.href), true);
    }
  }

  for (const pathway of ACCESS_PATHWAYS) {
    assert.equal(
      isValidUnifiedRoute(pathway.href),
      true,
      `Invalid pathway href: ${pathway.href}`
    );
  }

  for (const col of UNIFIED_FOOTER_COLUMNS) {
    assert.ok(col.groups.length >= 1);
    for (const group of col.groups) {
      assert.ok(group.links.length >= 1);
      for (const link of group.links) {
        assert.equal(
          isValidUnifiedRoute(link.href),
          true,
          `Invalid footer href: ${link.href}`
        );
      }
    }
  }
});
