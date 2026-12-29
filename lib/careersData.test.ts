import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREERS_BENEFIT_CATEGORIES,
  CAREERS_CULTURE_CARDS,
  CAREERS_RECIPIENT_EMAIL,
  CAREER_ROLES,
  FOUNDER_TEAM_STAGE_NOTICE,
  INITIAL_ROLE_FILTERS,
  buildApplicationEmailPayload,
  buildApplicationMailtoHref,
  buildApplicationReference,
  countActiveFilters,
  filterCareerRoles,
  formatRoleDirectoryCountLabel,
  formatRoleLocationMeta,
  formatTabularCount,
  groupCareerRolesByTeam,
  isAllowedCareerRoleId,
  isValidOptionalUrl,
  resolveCareerRoleTitle,
  sanitizeSingleLineHeader,
  validateApplicationInput,
} from './careersData';

test('CAREER_ROLES contains exactly 5 Founder Team roles (4 Remote, 1 Chengdu)', () => {
  assert.equal(CAREER_ROLES.length, 5);
  assert.ok(CAREER_ROLES.every((role) => role.team === 'Founder Team'));
  assert.ok(
    CAREER_ROLES.every((role) => role.employmentType === 'Equity Pool · Pre-Salary')
  );

  const remoteRoles = filterCareerRoles(CAREER_ROLES, {
    query: '',
    team: 'All',
    location: 'Remote',
  });
  const chengduRoles = filterCareerRoles(CAREER_ROLES, {
    query: '',
    team: 'All',
    location: 'Chengdu',
  });

  assert.equal(remoteRoles.length, 4);
  assert.equal(chengduRoles.length, 1);
  assert.equal(chengduRoles[0].id, 'convergence-researcher');
  assert.equal(chengduRoles[0].title, 'Convergence Researcher');
  assert.equal(countActiveFilters(INITIAL_ROLE_FILTERS), 0);
  assert.match(FOUNDER_TEAM_STAGE_NOTICE.eyebrow, /Founder Team/i);
  assert.match(FOUNDER_TEAM_STAGE_NOTICE.body, /equity pool/i);
});

test('filterCareerRoles matches multi-token queries across Founder Team roles', () => {
  const cloudRoles = filterCareerRoles(CAREER_ROLES, {
    query: 'cloud third-party',
    team: 'Founder Team',
    location: 'Remote',
  });
  assert.equal(cloudRoles.length, 1);
  assert.equal(cloudRoles[0].id, 'cloud-deployment-specialist');

  const metaRoles = filterCareerRoles(CAREER_ROLES, {
    query: 'meta-cognition',
    team: 'All',
    location: 'All',
  });
  assert.equal(metaRoles.length, 1);
  assert.equal(metaRoles[0].id, 'meta-cognition-framework-researcher');

  const empty = filterCareerRoles(CAREER_ROLES, {
    query: 'quantum-nonexistent',
    team: 'Founder Team',
    location: 'Chengdu',
  });
  assert.equal(empty.length, 0);
});

test('groupCareerRolesByTeam groups into Founder Team and formats tabular counts', () => {
  const grouped = groupCareerRolesByTeam(CAREER_ROLES);
  assert.deepEqual(
    grouped.map((g) => g.team),
    ['Founder Team']
  );
  assert.equal(grouped[0].roles.length, 5);
  assert.equal(formatTabularCount(grouped[0].roles.length), '05');
});

test('isAllowedCareerRoleId and resolveCareerRoleTitle enforce role allowlist', () => {
  assert.equal(isAllowedCareerRoleId('convergence-researcher'), true);
  assert.equal(isAllowedCareerRoleId('general-interest'), true);
  assert.equal(isAllowedCareerRoleId('injected-arbitrary-role'), false);
  assert.equal(resolveCareerRoleTitle('convergence-researcher'), 'Convergence Researcher');
  assert.equal(resolveCareerRoleTitle('general-interest'), 'Founder Team — General Interest');
  assert.equal(resolveCareerRoleTitle('unknown-role'), null);
});

test('validateApplicationInput rejects empty, overlong, or unsafe URL inputs', () => {
  const emptyResult = validateApplicationInput({
    fullName: '',
    email: '',
    locationTimezone: '',
    portfolioUrl: '',
    note: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.note);
  assert.equal(emptyResult.errors.portfolioUrl, undefined);

  const unsafeUrlResult = validateApplicationInput({
    fullName: 'Lin Wei',
    email: 'lin@example.org',
    locationTimezone: 'Chengdu (UTC+8)',
    portfolioUrl: 'javascript:alert(1)',
    note: 'Excited to contribute to convergence research and agent protocols.',
  });
  assert.equal(unsafeUrlResult.valid, false);
  assert.ok(unsafeUrlResult.errors.portfolioUrl);

  assert.equal(isValidOptionalUrl('https://github.com/chord-ai'), true);
  assert.equal(isValidOptionalUrl('github.com/chord-ai'), true);
  assert.equal(isValidOptionalUrl('javascript:alert(1)'), false);
  assert.equal(isValidOptionalUrl('data:text/html,<script>'), false);
  assert.equal(isValidOptionalUrl('bad url'), false);
});

test('buildApplicationEmailPayload and mailto builder target zhaoceaser@gmail.com and strip header CRLF', () => {
  assert.equal(CAREERS_RECIPIENT_EMAIL, 'zhaoceaser@gmail.com');
  assert.equal(sanitizeSingleLineHeader('Ada\r\nBcc: evil@attacker.com'), 'Ada Bcc: evil@attacker.com');

  const input = {
    fullName: 'Ada\r\nLovelace',
    email: 'ada@analytical.org',
    locationTimezone: 'Chengdu / UTC+8',
    portfolioUrl: 'https://github.com/adalovelace',
    note: 'I have spent five years researching convergence design and collaborative systems.',
  };

  const validation = validateApplicationInput(input);
  assert.equal(validation.valid, true);

  const ref = buildApplicationReference('convergence-researcher', 1);
  assert.match(ref, /^CHRD-01\d{3}$/);

  const payload = buildApplicationEmailPayload({
    roleTitle: 'Convergence Researcher',
    referenceCode: ref,
    input,
    submittedAt: '2026-12-28T00:00:00.000Z',
  });

  assert.equal(payload.recipient, 'zhaoceaser@gmail.com');
  assert.equal(payload.subject.includes('\r'), false);
  assert.equal(payload.subject.includes('\n'), false);
  assert.match(payload.subject, /Convergence Researcher/);
  assert.match(payload.text, /Chengdu \/ UTC\+8/);
  assert.match(payload.text, /Equity Pool/);

  const mailto = buildApplicationMailtoHref(payload);
  assert.ok(mailto.startsWith('mailto:zhaoceaser@gmail.com?subject='));
  assert.ok(mailto.includes('&body='));
});

test('formatRoleLocationMeta and directory count helpers match Founder Team display', () => {
  assert.equal(
    formatRoleLocationMeta({
      location: 'Remote',
      workModel: 'Remote',
      employmentType: 'Equity Pool · Pre-Salary',
    }),
    'Remote · Equity Pool'
  );
  assert.equal(
    formatRoleLocationMeta({
      location: 'Chengdu',
      workModel: 'On-site',
      employmentType: 'Equity Pool · Pre-Salary',
    }),
    'Chengdu · On-site · Equity Pool'
  );

  assert.equal(CAREERS_CULTURE_CARDS.length, 4);
  assert.equal(CAREERS_BENEFIT_CATEGORIES.length, 3);
  assert.deepEqual(
    CAREERS_BENEFIT_CATEGORIES.map((c) => c.charmKey),
    ['amber', 'coral', 'emerald']
  );
  assert.equal(formatRoleDirectoryCountLabel(5, 5, 0), '5 roles');
  assert.equal(formatRoleDirectoryCountLabel(1, 5, 1), '1 of 5 role');
});
