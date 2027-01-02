import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONNECTED_DEVELOPER_CARDS,
  CURATED_REPOSITORIES,
  GITHUB_EDITORIAL_QUOTE,
  GITHUB_ORG_LOGIN,
  GITHUB_ORG_URL,
  buildGitCloneCommand,
  classifyRepositoryTrack,
  computeTrackCounts,
  filterAndSortRepositories,
  formatArchivalDate,
  getCuratedFallbackPayload,
  normalizeGitHubPayload,
  sanitizeExternalUrl,
} from './githubOpenSource';

test('sanitizeExternalUrl enforces https and optional host allowlist while blocking unsafe schemes', () => {
  assert.equal(
    sanitizeExternalUrl('https://github.com/CHORD-ai-org/Thylas', ['github.com']),
    'https://github.com/CHORD-ai-org/Thylas'
  );
  assert.equal(
    sanitizeExternalUrl('javascript:alert(1)'),
    null
  );
  assert.equal(
    sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'),
    null
  );
  assert.equal(
    sanitizeExternalUrl('http://github.com/CHORD-ai-org'),
    null
  );
  assert.equal(
    sanitizeExternalUrl('https://evil.example.com/CHORD-ai-org', ['github.com']),
    null
  );
  assert.equal(sanitizeExternalUrl(null), null);
  assert.equal(sanitizeExternalUrl('   '), null);
});

test('buildGitCloneCommand returns safe HTTPS clone string and rejects path traversal slugs', () => {
  assert.equal(
    buildGitCloneCommand('Thylas'),
    'git clone https://github.com/CHORD-ai-org/Thylas.git'
  );
  assert.equal(
    buildGitCloneCommand('.github'),
    'git clone https://github.com/CHORD-ai-org/.github.git'
  );
  assert.equal(
    buildGitCloneCommand('../malicious; rm -rf /'),
    `git clone ${GITHUB_ORG_URL}.git`
  );
});

test('classifyRepositoryTrack assigns CHORD-ai-org repositories to deterministic ecosystem tracks', () => {
  assert.equal(classifyRepositoryTrack({ name: 'Thylas' }), 'workspaces-agents');
  assert.equal(classifyRepositoryTrack({ name: 'Huabu' }), 'workspaces-agents');
  assert.equal(classifyRepositoryTrack({ name: 'WAM' }), 'workspaces-agents');
  assert.equal(classifyRepositoryTrack({ name: 'GSC' }), 'context-infrastructure');
  assert.equal(
    classifyRepositoryTrack({ name: 'GSC-Browser-Extension' }),
    'context-infrastructure'
  );
  assert.equal(
    classifyRepositoryTrack({ name: 'GSC-MCP-for-Codex' }),
    'context-infrastructure'
  );
  assert.equal(
    classifyRepositoryTrack({ name: 'chord-ai-skills' }),
    'skills-tooling'
  );
  assert.equal(classifyRepositoryTrack({ name: 'KNOCK' }), 'skills-tooling');
  assert.equal(classifyRepositoryTrack({ name: 'Rym-Docs' }), 'research-ecosystem');
});

test('normalizeGitHubPayload validates org login, strips private repos, enriches empty descriptions, and sanitizes URLs', () => {
  const normalized = normalizeGitHubPayload(
    {
      login: GITHUB_ORG_LOGIN,
      name: null,
      description: null,
      html_url: 'https://github.com/CHORD-ai-org',
      public_repos: 3,
      followers: 2,
      created_at: '2026-11-05T11:23:37Z',
    },
    [
      {
        id: 101,
        name: 'Thylas',
        full_name: 'CHORD-ai-org/Thylas',
        private: false,
        description: 'Unified agent workspace',
        html_url: 'https://github.com/CHORD-ai-org/Thylas',
        homepage: 'javascript:alert(1)',
        clone_url: 'https://github.com/CHORD-ai-org/Thylas.git',
        language: 'TypeScript',
        license: { spdx_id: 'MIT' },
        stargazers_count: 5,
        forks_count: 1,
        open_issues_count: 0,
        topics: ['agents', 'workspace'],
        default_branch: 'main',
        pushed_at: '2026-12-29T09:46:30Z',
        archived: false,
      },
      {
        id: 102,
        name: 'Rym-Docs',
        full_name: 'CHORD-ai-org/Rym-Docs',
        private: false,
        description: null,
        html_url: 'https://github.com/CHORD-ai-org/Rym-Docs',
        clone_url: 'https://github.com/CHORD-ai-org/Rym-Docs.git',
        language: null,
        license: { spdx_id: 'NOASSERTION' },
        stargazers_count: 1,
        forks_count: 0,
        pushed_at: '2026-11-05T11:37:06Z',
        archived: false,
      },
      {
        id: 103,
        name: 'secret-internal',
        private: true,
        pushed_at: '2026-12-29T10:00:00Z',
      },
    ],
    '2026-12-29T12:00:00Z'
  );

  assert.ok(normalized);
  assert.equal(normalized.source, 'live');
  assert.equal(normalized.repositories.length, 2);
  assert.equal(normalized.organization.totalStars, 6);
  assert.equal(normalized.repositories[0].name, 'Thylas');
  assert.equal(normalized.repositories[0].homepage, null);
  assert.equal(normalized.repositories[1].name, 'Rym-Docs');
  assert.equal(normalized.repositories[1].isCuratedDescription, true);
  assert.equal(normalized.repositories[1].license, null);

  assert.equal(
    normalizeGitHubPayload({ login: 'someone-else' }, [], '2026-12-29T12:00:00Z'),
    null
  );
  assert.equal(
    normalizeGitHubPayload(null, null, '2026-12-29T12:00:00Z'),
    null
  );
});

test('filterAndSortRepositories and computeTrackCounts handle tracks, search, sort order, and empty results', () => {
  const counts = computeTrackCounts(CURATED_REPOSITORIES);
  assert.equal(counts.all, CURATED_REPOSITORIES.length);
  assert.equal(
    counts['workspaces-agents'] +
      counts['context-infrastructure'] +
      counts['skills-tooling'] +
      counts['research-ecosystem'],
    counts.all
  );

  const gscRepos = filterAndSortRepositories(CURATED_REPOSITORIES, {
    track: 'context-infrastructure',
    query: '',
    sortBy: 'updated',
  });
  assert.equal(gscRepos.length, 4);
  assert.ok(gscRepos.every((r) => r.track === 'context-infrastructure'));

  const searched = filterAndSortRepositories(CURATED_REPOSITORIES, {
    track: 'all',
    query: 'python skills',
    sortBy: 'updated',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].name, 'chord-ai-skills');

  const byStars = filterAndSortRepositories(CURATED_REPOSITORIES, {
    track: 'all',
    query: '',
    sortBy: 'stars',
  });
  assert.equal(byStars[0].name, 'KNOCK');

  const byName = filterAndSortRepositories(CURATED_REPOSITORIES, {
    track: 'all',
    query: '',
    sortBy: 'name',
  });
  assert.equal(byName[0].name, '.github');

  const empty = filterAndSortRepositories(CURATED_REPOSITORIES, {
    track: 'all',
    query: 'no-such-repository-xyz',
    sortBy: 'updated',
  });
  assert.equal(empty.length, 0);
});

test('getCuratedFallbackPayload and formatArchivalDate return deterministic output', () => {
  const fallback = getCuratedFallbackPayload('2026-12-29T00:00:00Z');
  assert.equal(fallback.source, 'curated-fallback');
  assert.equal(fallback.organization.login, 'CHORD-ai-org');
  assert.equal(fallback.organization.htmlUrl, 'https://github.com/CHORD-ai-org');
  assert.equal(fallback.repositories.length, 14);

  assert.equal(formatArchivalDate('2026-12-29T09:46:30Z'), 'Dec 29, 2026');
  assert.equal(formatArchivalDate('2026-11-05T11:37:06Z'), 'Nov 5, 2026');
  assert.equal(formatArchivalDate('invalid'), '—');
});

test('connected developer directory cards and editorial quote are well-formed', () => {
  assert.ok(CONNECTED_DEVELOPER_CARDS.length >= 4);
  for (const card of CONNECTED_DEVELOPER_CARDS) {
    assert.ok(card.id.length > 0);
    assert.ok(card.title.length > 0);
    if (card.external) {
      assert.ok(sanitizeExternalUrl(card.href, ['github.com']));
    } else {
      assert.ok(card.href.startsWith('/'));
    }
  }
  assert.ok(GITHUB_EDITORIAL_QUOTE.leadText.length > 20);
  assert.ok(GITHUB_EDITORIAL_QUOTE.continuationText.length > 20);
  assert.equal(GITHUB_EDITORIAL_QUOTE.monogram, 'CA');
});
