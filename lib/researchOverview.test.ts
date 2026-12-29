import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FORTHCOMING_REPORTS,
  RESEARCH_DOMAINS,
  RESEARCH_DOMAIN_FILTERS,
  RESEARCH_DUAL_ARM,
  countReportsByDomain,
  filterForthcomingReports,
  formatSlotCount,
  resolveResearchSystemLinks,
} from './researchOverview';

test('RESEARCH_DOMAINS defines 4 sequentially numbered foundational inquiry domains', () => {
  assert.equal(RESEARCH_DOMAINS.length, 4);
  assert.equal(RESEARCH_DUAL_ARM.length, 2);
  RESEARCH_DOMAINS.forEach((domain, idx) => {
    assert.equal(domain.index, String(idx + 1).padStart(2, '0'));
    assert.ok(domain.coreQuestions.length >= 3);
    assert.ok(domain.relatedSystems.length >= 2);
  });
});

test('filterForthcomingReports filters cleanly by domain and preserves honest placeholder statuses', () => {
  const all = filterForthcomingReports(FORTHCOMING_REPORTS, 'all');
  assert.equal(all.length, 6);

  for (const report of all) {
    assert.ok(
      report.status === 'Forthcoming' || report.status === 'In Preparation',
      `Unexpected report status ${report.status}`
    );
    assert.ok(report.plannedScope.length >= 3);
  }

  const agents = filterForthcomingReports(FORTHCOMING_REPORTS, 'agent-frameworks');
  assert.equal(agents.length, 2);
  assert.ok(agents.every((r) => r.domainId === 'agent-frameworks'));

  const hci = filterForthcomingReports(FORTHCOMING_REPORTS, 'hci-innovation');
  assert.equal(hci.length, 1);
  assert.equal(hci[0].code, 'CHORD-TR-02');
});

test('countReportsByDomain matches every filter tab and sums to total', () => {
  const counts = countReportsByDomain(FORTHCOMING_REPORTS);
  assert.equal(counts.all, FORTHCOMING_REPORTS.length);
  const sum =
    counts['agent-frameworks'] +
    counts['llms-world-models'] +
    counts['hci-innovation'] +
    counts['meta-cognition'];
  assert.equal(sum, counts.all);

  for (const filter of RESEARCH_DOMAIN_FILTERS) {
    assert.ok(counts[filter.id] >= 1);
  }
});

test('resolveResearchSystemLinks accurately distinguishes live flagship systems from In Planning ones', () => {
  const agentSystems = resolveResearchSystemLinks(RESEARCH_DOMAINS[0].relatedSystems);
  const byName = new Map(agentSystems.map((s) => [s.name, s]));
  assert.equal(byName.get('Thylas')?.isPlanned, false);
  assert.equal(byName.get('GSC')?.isPlanned, false);
  assert.equal(byName.get('WAM')?.isPlanned, true);

  const hciSystems = resolveResearchSystemLinks(RESEARCH_DOMAINS[2].relatedSystems);
  const hciByName = new Map(hciSystems.map((s) => [s.name, s]));
  assert.equal(hciByName.get('Thylas')?.isPlanned, false);
  assert.equal(hciByName.get('Rym')?.isPlanned, true);
});

test('formatSlotCount formats singular and plural tabular counts accurately', () => {
  assert.equal(formatSlotCount(6), '06 forthcoming slots');
  assert.equal(formatSlotCount(1), '01 forthcoming slot');
  assert.equal(formatSlotCount(0), '00 forthcoming slots');
});
