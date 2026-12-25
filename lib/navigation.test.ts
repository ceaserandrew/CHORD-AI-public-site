import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTRO_ACTS_MANIFEST,
  MAIN_NAV_ITEMS,
  MIDDLE_NAV_ITEMS,
  PRIMARY_NAV_ACTION,
  getNavItemByPathname,
  isRouteActive,
  normalizePathname,
} from './navigation';

test('sitemap defines all five main routes with unique hrefs', () => {
  const hrefs = MAIN_NAV_ITEMS.map((item) => item.href);
  assert.deepEqual(hrefs, [
    '/research',
    '/products',
    '/organization',
    '/about',
    '/collaborate',
  ]);
  assert.equal(new Set(hrefs).size, hrefs.length);
  assert.equal(MIDDLE_NAV_ITEMS.length, 4);
  assert.equal(PRIMARY_NAV_ACTION.href, '/collaborate');
});

test('normalizePathname strips trailing slashes and query strings', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/research/'), '/research');
  assert.equal(normalizePathname('/products/chord-os/?ref=intro'), '/products/chord-os');
  assert.equal(normalizePathname('about'), '/about');
});

test('isRouteActive matches exact routes and nested detail routes without false positives', () => {
  assert.equal(isRouteActive('/research', '/research'), true);
  assert.equal(isRouteActive('/research/', '/research'), true);
  assert.equal(isRouteActive('/products/core-system', '/products'), true);
  assert.equal(isRouteActive('/products-archive', '/products'), false);
  assert.equal(isRouteActive('/research', '/'), false);
  assert.equal(isRouteActive('/', '/'), true);
});

test('getNavItemByPathname resolves active section metadata', () => {
  assert.equal(getNavItemByPathname('/organization')?.id, 'organization');
  assert.equal(getNavItemByPathname('/products/preview')?.id, 'products');
  assert.equal(getNavItemByPathname('/'), undefined);
});

test('INTRO_ACTS_MANIFEST contains 12 sequentially indexed chapters', () => {
  assert.equal(INTRO_ACTS_MANIFEST.length, 12);
  INTRO_ACTS_MANIFEST.forEach((act, idx) => {
    assert.equal(act.index, idx);
    assert.equal(act.code, String(idx + 1).padStart(2, '0'));
    assert.ok(act.referenceSlogan.length > 0);
    assert.ok(act.tone === 'light' || act.tone === 'dark');
  });
});
