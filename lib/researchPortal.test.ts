import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RESEARCH_AREA_DETAILS,
  RESEARCH_AREA_DIRECTORY_CARDS,
  RESEARCH_OVERVIEW_QUOTE,
  RESEARCH_PUBLICATIONS,
  RESEARCH_SAFETY_QUOTE,
  SAFETY_INVARIANTS,
  filterPublications,
  formatInvariantCitation,
  formatReportCitation,
  getAllResearchAreaSlugs,
  getPublicationsByArea,
  getRelatedDirectoryCardsForArea,
  getResearchAreaBySlug,
  mapInvariantToRow,
  mapPublicationToRow,
} from './researchPortal';

test('RESEARCH_AREA_DETAILS resolves all 4 CHORD AI Lab domains with two-paragraph overviews', () => {
  assert.equal(RESEARCH_AREA_DETAILS.length, 4);
  assert.deepEqual(getAllResearchAreaSlugs(), [
    'agent-frameworks',
    'llms-world-models',
    'hci-innovation',
    'meta-cognition',
  ]);

  for (const area of RESEARCH_AREA_DETAILS) {
    assert.equal(getResearchAreaBySlug(area.slug)?.title, area.title);
    assert.equal(area.introParagraphs.length, 2);
    assert.ok(area.introParagraphs[0].length > 60);
    assert.ok(area.introParagraphs[1].length > 60);
    assert.ok(area.coreQuestions.length >= 3);
  }

  assert.equal(getResearchAreaBySlug('nonexistent-area'), undefined);
});

test('RESEARCH_PUBLICATIONS maps honestly to CHORD-TR-01..06 and supports domain + keyword filtering', () => {
  assert.equal(RESEARCH_PUBLICATIONS.length, 6);
  assert.deepEqual(
    RESEARCH_PUBLICATIONS.map((item) => item.code),
    [
      'CHORD-TR-01',
      'CHORD-TR-02',
      'CHORD-TR-03',
      'CHORD-TR-04',
      'CHORD-TR-05',
      'CHORD-TR-06',
    ]
  );

  for (const pub of RESEARCH_PUBLICATIONS) {
    assert.ok(pub.status === 'Forthcoming' || pub.status === 'In Preparation');
    assert.equal(pub.year, '02026');
  }

  const agentReports = getPublicationsByArea('agent-frameworks');
  assert.equal(agentReports.length, 2);

  const filteredByDomain = filterPublications(RESEARCH_PUBLICATIONS, 'hci-innovation', '');
  assert.equal(filteredByDomain.length, 1);
  assert.equal(filteredByDomain[0].code, 'CHORD-TR-02');

  const filteredByKeyword = filterPublications(RESEARCH_PUBLICATIONS, 'all', 'epistemic');
  assert.equal(filteredByKeyword.length, 1);
  assert.equal(filteredByKeyword[0].code, 'CHORD-TR-04');

  const noMatch = filterPublications(RESEARCH_PUBLICATIONS, 'all', 'zzz-nonexistent-term');
  assert.equal(noMatch.length, 0);
});

test('formatReportCitation and formatInvariantCitation output clean structured references', () => {
  const pubCitation = formatReportCitation(RESEARCH_PUBLICATIONS[0]);
  assert.ok(pubCitation.startsWith('@techreport{chord2026_chord_tr_01,'));
  assert.ok(pubCitation.includes('CHORD-TR-01'));
  assert.ok(pubCitation.includes('CHORD AI Lab'));

  const invCitation = formatInvariantCitation(SAFETY_INVARIANTS[0]);
  assert.ok(invCitation.startsWith('@misc{chord2026_chord_sr_01,'));
  assert.ok(invCitation.includes('CHORD-SR-01'));

  const pubRow = mapPublicationToRow(RESEARCH_PUBLICATIONS[0]);
  assert.equal(pubRow.code, 'CHORD-TR-01');
  assert.equal(pubRow.preview.citationText, pubCitation);

  const invRow = mapInvariantToRow(SAFETY_INVARIANTS[0]);
  assert.equal(invRow.code, 'CHORD-SR-01');
  assert.equal(invRow.preview.citationText, invCitation);
});

test('SAFETY_INVARIANTS, directory cards, and quotes uphold CHORD brand independence and valid links', () => {
  assert.equal(SAFETY_INVARIANTS.length, 5);
  assert.equal(RESEARCH_AREA_DIRECTORY_CARDS.length, 6);

  for (const card of RESEARCH_AREA_DIRECTORY_CARDS) {
    assert.ok(card.href.startsWith('/research/'));
  }

  const related = getRelatedDirectoryCardsForArea('agent-frameworks');
  assert.ok(related.every((card) => card.href !== '/research/areas/agent-frameworks'));
  assert.ok(related.some((card) => card.href === '/research/safety'));

  assert.ok(RESEARCH_OVERVIEW_QUOTE.leadText.length > 20);
  assert.ok(RESEARCH_SAFETY_QUOTE.leadText.length > 20);

  const combinedText = JSON.stringify({
    areas: RESEARCH_AREA_DETAILS,
    pubs: RESEARCH_PUBLICATIONS,
    safety: SAFETY_INVARIANTS,
  });
  assert.ok(!combinedText.includes('Thylas requires GSC'));
  assert.ok(!combinedText.includes('GSC requires Thylas'));
});
