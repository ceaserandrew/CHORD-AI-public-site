import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOME_SHOWCASE_DATA,
  getAllHomeShowcaseHrefs,
  getAllHomeShowcaseItems,
  isValidCanonicalHomeHref,
} from './homeShowcase';

test('four homepage bands match reference cardinalities (1+2, 6, 3, 4 = 16)', () => {
  assert.equal(HOME_SHOWCASE_DATA.featuredSecondary.length, 2);
  assert.equal(HOME_SHOWCASE_DATA.latestNews.length, 6);
  assert.equal(HOME_SHOWCASE_DATA.stories.length, 3);
  assert.equal(HOME_SHOWCASE_DATA.latestResearch.length, 4);

  const allItems = getAllHomeShowcaseItems();
  assert.equal(allItems.length, 16);

  const uniqueIds = new Set(allItems.map((item) => item.id));
  assert.equal(uniqueIds.size, 16);
});

test('all homepage showcase cards and section headers resolve to valid canonical routes', () => {
  const hrefs = getAllHomeShowcaseHrefs();
  assert.equal(hrefs.length, 19);

  for (const href of hrefs) {
    assert.equal(
      isValidCanonicalHomeHref(href),
      true,
      `Expected canonical route without hash anchors, got: ${href}`
    );
  }
});

test('all homepage showcase copy stays pure English with non-empty metadata', () => {
  const cjkPattern = /[\u4e00-\u9fff]/;

  for (const item of getAllHomeShowcaseItems()) {
    assert.ok(item.title.trim().length > 0, `Missing title for ${item.id}`);
    assert.ok(item.category.trim().length > 0, `Missing category for ${item.id}`);
    assert.ok(item.date.trim().length > 0, `Missing date for ${item.id}`);
    assert.equal(cjkPattern.test(item.title), false, `Unexpected CJK in title: ${item.title}`);
    assert.equal(cjkPattern.test(item.category), false, `Unexpected CJK in category: ${item.category}`);
    assert.equal(cjkPattern.test(item.date), false, `Unexpected CJK in date: ${item.date}`);
  }
});

test('visual asset mix uses all 6 generated image keys without duplicates', () => {
  const imageKeys = getAllHomeShowcaseItems()
    .map((item) => (item.visual.kind === 'image' ? item.visual.imageKey : null))
    .filter((key): key is NonNullable<typeof key> => key !== null);

  assert.equal(imageKeys.length, 6);
  assert.equal(new Set(imageKeys).size, 6);
});
