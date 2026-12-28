import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_ANNOUNCEMENT,
  BUSINESS_DEPARTMENTS,
  BUSINESS_PLATFORM_PILLARS,
  ENTERPRISE_PARTNERS,
  EXPLORE_SEGMENTS,
  HERO_CASE_CARDS,
  LATEST_FEATURED_UPDATE,
  LATEST_SECONDARY_UPDATES,
  resolveDepartmentById,
  resolvePillarById,
  resolveThreadPreview,
  validateBusinessEmail,
} from './businessData';

test('business manifest defines complete hero cards, partners, news, departments, pillars, and segments', () => {
  assert.ok(BUSINESS_ANNOUNCEMENT.title.length > 0);
  assert.equal(HERO_CASE_CARDS.length, 5);
  assert.equal(HERO_CASE_CARDS.filter((c) => c.isCenter).length, 1);
  assert.equal(ENTERPRISE_PARTNERS.length, 6);
  assert.ok(LATEST_FEATURED_UPDATE.title.length > 0);
  assert.equal(LATEST_SECONDARY_UPDATES.length, 2);
  assert.equal(BUSINESS_DEPARTMENTS.length, 8);
  assert.equal(BUSINESS_PLATFORM_PILLARS.length, 3);
  assert.equal(EXPLORE_SEGMENTS.length, 4);
});

test('department and pillar resolvers return exact records and fall back safely', () => {
  const eng = resolveDepartmentById('engineering');
  assert.equal(eng.label, 'Engineering');
  assert.ok(eng.gscUri.startsWith('gsc://'));

  const sec = resolveDepartmentById('security');
  assert.equal(sec.label, 'Security');

  const gscPillar = resolvePillarById('gsc');
  assert.equal(gscPillar.label, 'GSC');
  assert.ok(gscPillar.threads.length >= 4);

  const thread = resolveThreadPreview('thylas', 'qbr-notes');
  assert.equal(thread.id, 'qbr-notes');

  const fallbackThread = resolveThreadPreview('wam', 'nonexistent-thread');
  assert.equal(fallbackThread.id, 'wam-migration');
});

test('validateBusinessEmail rejects blank or malformed inputs and normalizes valid emails', () => {
  const blank = validateBusinessEmail('   ');
  assert.equal(blank.valid, false);
  assert.ok(blank.error);

  const badFormat = validateBusinessEmail('not-an-email');
  assert.equal(badFormat.valid, false);
  assert.ok(badFormat.error);

  const missingTld = validateBusinessEmail('alex@company');
  assert.equal(missingTld.valid, false);

  const valid = validateBusinessEmail('  Alex.Chen@MeridianBank.com  ');
  assert.equal(valid.valid, true);
  assert.equal(valid.normalized, 'alex.chen@meridianbank.com');
  assert.equal(valid.error, undefined);
});
