import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_THYLAS_SCREEN_IDS,
  HERO_PREVIEW_TABS,
  THYLAS_CORE_CAPABILITIES,
  THYLAS_DELIVERABLES_GALLERY,
  THYLAS_ECOSYSTEM_CONNECTORS,
  THYLAS_GRANT_SCOPE_LANES,
  THYLAS_INBOX_RECORDS,
  THYLAS_RUNTIME_METRICS,
  THYLAS_SCREENS,
  THYLAS_USE_CASES,
  THYLAS_WORKFLOW_EXECUTION_STAGES,
  getThylasScreen,
  resolveGrantScopeLane,
  resolveLightboxIndex,
  resolveWorkflowStage,
} from './thylasShowcaseData';

test('THYLAS_SCREENS registers all 11 extracted high-resolution PNG screenshots on disk', () => {
  assert.equal(ALL_THYLAS_SCREEN_IDS.length, 11);

  for (const id of ALL_THYLAS_SCREEN_IDS) {
    const asset = getThylasScreen(id);
    assert.equal(asset.id, id);
    assert.ok(
      asset.shortLabel.length > 0 && asset.shortLabel.length <= 14,
      `Expected concise shortLabel for ${id}`
    );
    assert.ok(asset.width >= 2000, `Expected high-res width for ${id}`);
    assert.ok(asset.height >= 1000, `Expected high-res height for ${id}`);
    assert.ok(asset.src.startsWith('/images/thylas/'));

    const diskPath = path.join(process.cwd(), 'public', asset.src);
    assert.equal(
      fs.existsSync(diskPath),
      true,
      `Missing extracted screenshot asset on disk: ${diskPath}`
    );
  }
});

test('all showcase sections reference valid screen IDs and contain pure English copy', () => {
  const cjk = /[\u4e00-\u9fff]/;

  assert.equal(HERO_PREVIEW_TABS.length, 3);
  assert.equal(THYLAS_ECOSYSTEM_CONNECTORS.length, 8);
  assert.equal(THYLAS_CORE_CAPABILITIES.length, 3);
  assert.equal(THYLAS_WORKFLOW_EXECUTION_STAGES.length, 3);
  assert.equal(THYLAS_INBOX_RECORDS.length, 5);
  assert.equal(THYLAS_GRANT_SCOPE_LANES.length, 5);
  assert.equal(THYLAS_RUNTIME_METRICS.length, 5);
  assert.equal(THYLAS_DELIVERABLES_GALLERY.length, 3);
  assert.equal(THYLAS_USE_CASES.length, 6);

  for (const cap of THYLAS_CORE_CAPABILITIES) {
    assert.ok(cap.screenIds.includes(cap.defaultScreenId));
    assert.equal(cjk.test(cap.title), false);
    assert.equal(cjk.test(cap.description), false);
    for (const sid of cap.screenIds) {
      assert.ok(THYLAS_SCREENS[sid]);
    }
  }

  for (const stage of THYLAS_WORKFLOW_EXECUTION_STAGES) {
    assert.ok(THYLAS_SCREENS[stage.screenId]);
    assert.equal(cjk.test(stage.title), false);
  }

  for (const item of THYLAS_DELIVERABLES_GALLERY) {
    assert.ok(THYLAS_SCREENS[item.screenId]);
    assert.equal(cjk.test(item.title), false);
  }

  for (const uc of THYLAS_USE_CASES) {
    assert.equal(cjk.test(uc.domain), false);
    assert.equal(cjk.test(uc.headline), false);
  }
});

test('resolveLightboxIndex wraps forward and backward across screen groups cleanly', () => {
  assert.equal(resolveLightboxIndex(HERO_PREVIEW_TABS, 'overview', 1), 'research-workspace');
  assert.equal(resolveLightboxIndex(HERO_PREVIEW_TABS, 'whiteboard', 1), 'overview');
  assert.equal(resolveLightboxIndex(HERO_PREVIEW_TABS, 'overview', -1), 'whiteboard');
  assert.equal(resolveLightboxIndex(HERO_PREVIEW_TABS, 'inbox', 1), 'overview');
});

test('resolveGrantScopeLane and resolveWorkflowStage return matching entries', () => {
  const knowledgeLane = resolveGrantScopeLane('gsc-knowledge');
  assert.equal(knowledgeLane.tier, 'L2');
  assert.ok(knowledgeLane.grants.includes('propose_update'));

  const boardsLane = resolveGrantScopeLane('boards-workspace');
  assert.equal(boardsLane.tier, 'L0');

  const memtxStage = resolveWorkflowStage('memtx-gate');
  assert.equal(memtxStage.screenId, 'inbox');
  assert.equal(memtxStage.timestamp, '11:24 – 11:42');

  for (const connector of THYLAS_ECOSYSTEM_CONNECTORS) {
    assert.equal(connector.name.toLowerCase().includes('gsc'), false);
  }
});
