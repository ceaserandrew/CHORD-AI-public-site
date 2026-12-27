import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREERS_BENEFIT_CATEGORIES,
  CAREERS_CULTURE_CARDS,
  CAREER_ROLES,
  INITIAL_ROLE_FILTERS,
  buildApplicationReference,
  countActiveFilters,
  filterCareerRoles,
  formatRoleDirectoryCountLabel,
  formatRoleLocationMeta,
  formatTabularCount,
  groupCareerRolesByTeam,
  isValidOptionalUrl,
  validateApplicationInput,
} from './careersData';

test('filterCareerRoles returns all placeholder roles when filters are default', () => {
  const result = filterCareerRoles(CAREER_ROLES, INITIAL_ROLE_FILTERS);
  assert.equal(result.length, CAREER_ROLES.length);
  assert.equal(countActiveFilters(INITIAL_ROLE_FILTERS), 0);
});

test('filterCareerRoles filters by team, location, and multi-token query using logical AND', () => {
  const researchOnly = filterCareerRoles(CAREER_ROLES, {
    query: '',
    team: 'Research',
    location: 'All',
  });
  assert.equal(researchOnly.length, 2);
  assert.ok(researchOnly.every((role) => role.team === 'Research'));

  const londonEngineering = filterCareerRoles(CAREER_ROLES, {
    query: 'storage context',
    team: 'Engineering',
    location: 'London',
  });
  assert.equal(londonEngineering.length, 1);
  assert.equal(
    londonEngineering[0].id,
    'distributed-systems-engineer-context-storage'
  );
  assert.equal(
    countActiveFilters({
      query: 'storage context',
      team: 'Engineering',
      location: 'London',
    }),
    3
  );
});

test('filterCareerRoles returns empty array for non-matching combination', () => {
  const result = filterCareerRoles(CAREER_ROLES, {
    query: 'quantum-nonexistent',
    team: 'Operations',
    location: 'Remote',
  });
  assert.equal(result.length, 0);
});

test('groupCareerRolesByTeam preserves canonical team order and omits empty groups', () => {
  const remoteRoles = filterCareerRoles(CAREER_ROLES, {
    query: '',
    team: 'All',
    location: 'Remote',
  });
  const grouped = groupCareerRolesByTeam(remoteRoles);
  assert.deepEqual(
    grouped.map((g) => g.team),
    ['Engineering', 'Product & Design']
  );
  assert.equal(formatTabularCount(remoteRoles.length), '02');
});

test('validateApplicationInput rejects empty or malformed fields with explicit errors', () => {
  const emptyResult = validateApplicationInput({
    fullName: '',
    email: '',
    portfolioUrl: '',
    note: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.note);
  assert.equal(emptyResult.errors.portfolioUrl, undefined);

  const malformedResult = validateApplicationInput({
    fullName: 'Ada Lovelace',
    email: 'ada-at-invalid',
    portfolioUrl: 'not a valid url',
    note: 'Interested in structured reasoning systems and verification tooling.',
  });
  assert.equal(malformedResult.valid, false);
  assert.ok(malformedResult.errors.email);
  assert.ok(malformedResult.errors.portfolioUrl);
  assert.equal(isValidOptionalUrl('https://github.com/chord-ai'), true);
  assert.equal(isValidOptionalUrl('github.com/chord-ai'), true);
  assert.equal(isValidOptionalUrl('bad url'), false);
});

test('validateApplicationInput accepts valid submissions and generates deterministic references', () => {
  const validResult = validateApplicationInput({
    fullName: 'Ada Lovelace',
    email: 'ada@analytical.org',
    portfolioUrl: 'https://github.com/adalovelace',
    note: 'I have spent five years designing formal verification and interactive workspace systems.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});

  const ref1 = buildApplicationReference('staff-product-designer-thylas', 1);
  const ref2 = buildApplicationReference('staff-product-designer-thylas', 1);
  assert.equal(ref1, ref2);
  assert.match(ref1, /^CHRD-01\d{3}$/);
});

test('formatRoleLocationMeta avoids duplicate Remote · Remote labels', () => {
  assert.equal(
    formatRoleLocationMeta({
      location: 'Remote',
      workModel: 'Remote',
      employmentType: 'Full-time',
    }),
    'Remote · Full-time'
  );
  assert.equal(
    formatRoleLocationMeta({
      location: 'San Francisco',
      workModel: 'Hybrid',
      employmentType: 'Full-time',
    }),
    'San Francisco · Hybrid'
  );
});

test('culture stack cards, 3-column benefits categories, and minimal count labels are complete', () => {
  assert.equal(CAREERS_CULTURE_CARDS.length, 4);
  assert.equal(CAREERS_BENEFIT_CATEGORIES.length, 3);
  assert.deepEqual(
    CAREERS_BENEFIT_CATEGORIES.map((c) => c.charmKey),
    ['amber', 'coral', 'emerald']
  );
  assert.equal(formatRoleDirectoryCountLabel(8, 8, 0), '8 roles');
  assert.equal(formatRoleDirectoryCountLabel(1, 8, 2), '1 of 8 role');
  assert.equal(formatRoleDirectoryCountLabel(3, 8, 1), '3 of 8 roles');
});
