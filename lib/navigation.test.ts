import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTRO_ACTS_MANIFEST,
  LEGACY_ROUTE_REDIRECTS,
  LIVE_ROUTES,
  MAIN_NAV_ITEMS,
  NARRATIVE_ROUTE,
  TOPBAR_SECTIONS,
  getNavItemByPathname,
  getTopbarSectionByPathname,
  isExactRouteActive,
  isRouteActive,
  isRouteInPlanning,
  normalizePathname,
  resolveAdjacentPages,
  resolveBreadcrumbs,
  resolveSectionSubNav,
  searchSiteDirectory,
} from './navigation';
import {
  SUBROUTE_CATALOG,
  getAllCanonicalSubrouteHrefs,
  getSectionSlugs,
  getSubrouteEntry,
} from './routesCatalog';
import {
  INITIAL_TOPBAR_STATE,
  TOPBAR_HOVER_CLOSE_DELAY_MS,
  TOPBAR_HOVER_OPEN_DELAY_MS,
  reduceTopbarState,
} from './topbarState';

test('TOPBAR_SECTIONS defines all 5 English top-level sections and 23 canonical nested routes with zero hash anchors', () => {
  assert.deepEqual(
    TOPBAR_SECTIONS.map((s) => s.label),
    ['Research', 'Products', 'Developers', 'Enterprise', 'Company']
  );

  const allItems = TOPBAR_SECTIONS.flatMap((s) => s.items);
  assert.equal(allItems.length, 23);

  for (const item of allItems) {
    assert.ok(
      !item.href.includes('#'),
      `Expected canonical nested route without hash for ${item.id}, got ${item.href}`
    );
  }

  // Every single one of the 23 secondary navigation entries maps 1:1 to a real route in the catalog
  const catalogHrefs = new Set(getAllCanonicalSubrouteHrefs());
  for (const item of allItems) {
    assert.ok(
      catalogHrefs.has(item.href),
      `Missing catalog page definition for ${item.href}`
    );
  }

  assert.equal(SUBROUTE_CATALOG.length, 22);
  assert.equal(getSectionSlugs('research').length, 3);
  assert.equal(getSectionSlugs('products').length, 4);
  assert.equal(getSectionSlugs('developers').length, 5);
  assert.equal(getSectionSlugs('enterprise').length, 5);
  assert.equal(getSectionSlugs('company').length, 5);
  assert.equal(
    getSubrouteEntry('developers', 'open-source')?.href,
    '/developers/open-source'
  );
  assert.equal(MAIN_NAV_ITEMS.length, 5);
  assert.equal(NARRATIVE_ROUTE, '/narrative');
});

test('LEGACY_ROUTE_REDIRECTS declares 308 permanent redirects for all legacy paths', () => {
  const bySource = new Map(
    LEGACY_ROUTE_REDIRECTS.map((r) => [r.source, r])
  );
  assert.equal(bySource.get('/about')?.destination, '/company/about');
  assert.equal(bySource.get('/about')?.permanent, true);
  assert.equal(bySource.get('/organization')?.destination, '/company/mission');
  assert.equal(bySource.get('/collaborate')?.destination, '/company/contact');
  assert.equal(bySource.get('/intro')?.destination, '/narrative');
  assert.equal(bySource.get('/journey')?.destination, '/narrative');
});

test('normalizePathname strips trailing slashes and query strings', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/research/'), '/research');
  assert.equal(normalizePathname('/products/thylas?ref=hero'), '/products/thylas');
  assert.equal(normalizePathname('/developers/open-source/'), '/developers/open-source');
  assert.equal(normalizePathname('company/about'), '/company/about');
});

test('isRouteActive and isExactRouteActive distinguish nested routes from section roots', () => {
  assert.equal(isRouteActive('/research', '/research'), true);
  assert.equal(isRouteActive('/research/areas', '/research'), true);
  assert.equal(isExactRouteActive('/research/areas', '/research'), false);
  assert.equal(isExactRouteActive('/research/areas', '/research/areas'), true);
  assert.equal(isRouteActive('/products-archive', '/products'), false);
  assert.equal(isRouteActive('/research', '/'), false);
  assert.equal(isRouteActive('/', '/'), true);
});

test('getTopbarSectionByPathname and getNavItemByPathname resolve active sections for nested paths', () => {
  assert.equal(getTopbarSectionByPathname('/research/safety')?.id, 'research');
  assert.equal(getTopbarSectionByPathname('/products/thylas')?.id, 'products');
  assert.equal(getTopbarSectionByPathname('/developers/open-source')?.id, 'developers');
  assert.equal(getTopbarSectionByPathname('/enterprise/contact')?.id, 'enterprise');
  assert.equal(getTopbarSectionByPathname('/company/about')?.id, 'company');
  assert.equal(getNavItemByPathname('/products/wam')?.id, 'products');
  assert.equal(getTopbarSectionByPathname('/'), undefined);
});

test('resolveBreadcrumbs, resolveSectionSubNav, and resolveAdjacentPages build accurate in-page hierarchy', () => {
  assert.deepEqual(resolveBreadcrumbs('/products/thylas'), [
    { label: 'Home', href: '/', isCurrent: false },
    { label: 'Products', href: '/products', isCurrent: false },
    { label: 'Thylas', href: '/products/thylas', isCurrent: true },
  ]);

  assert.deepEqual(resolveBreadcrumbs('/research'), [
    { label: 'Home', href: '/', isCurrent: false },
    { label: 'Research', href: '/research', isCurrent: true },
  ]);

  const researchSubNav = resolveSectionSubNav('research', '/research/areas');
  assert.equal(researchSubNav.length, 4);
  assert.equal(researchSubNav[0].isActive, false);
  assert.equal(researchSubNav[1].label, 'Research Areas');
  assert.equal(researchSubNav[1].isActive, true);

  const productSubNav = resolveSectionSubNav('products', '/products/thylas');
  assert.equal(productSubNav[0].label, 'Overview');
  assert.equal(productSubNav[0].isActive, false);
  assert.equal(productSubNav[1].label, 'Thylas');
  assert.equal(productSubNav[1].isActive, true);

  const adj = resolveAdjacentPages('products', '/products/gsc');
  assert.equal(adj.prev?.href, '/products/thylas');
  assert.equal(adj.next?.href, '/products/wam');
});

test('searchSiteDirectory returns canonical routes including open-source and narrative', () => {
  const defaults = searchSiteDirectory('');
  assert.ok(defaults.length >= 6);
  assert.ok(defaults.every((item) => !item.href.includes('#')));
  assert.ok(defaults.some((item) => item.href === '/narrative'));

  const thylasHits = searchSiteDirectory('thylas');
  assert.equal(thylasHits.length, 1);
  assert.equal(thylasHits[0].href, '/products/thylas');
  assert.equal(thylasHits[0].positioning, 'AI Dialogue System');

  const openSourceHits = searchSiteDirectory('open source');
  assert.ok(openSourceHits.some((item) => item.href === '/developers/open-source'));

  assert.equal(searchSiteDirectory('zzzz-no-match').length, 0);
});

test('topbar state machine enforces hover timing constants and overlay mutual exclusion', () => {
  assert.equal(TOPBAR_HOVER_OPEN_DELAY_MS, 90);
  assert.equal(TOPBAR_HOVER_CLOSE_DELAY_MS, 140);

  let s = reduceTopbarState(INITIAL_TOPBAR_STATE, {
    type: 'OPEN_SECTION',
    sectionId: 'research',
  });
  assert.equal(s.activeSectionId, 'research');
  assert.equal(s.searchOpen, false);

  s = reduceTopbarState(s, { type: 'OPEN_SECTION', sectionId: 'products' });
  assert.equal(s.activeSectionId, 'products');

  s = reduceTopbarState(s, { type: 'OPEN_SEARCH' });
  assert.equal(s.activeSectionId, null);
  assert.equal(s.searchOpen, true);

  s = reduceTopbarState(s, { type: 'TOGGLE_SECTION', sectionId: 'developers' });
  assert.equal(s.searchOpen, false);
  assert.equal(s.activeSectionId, 'developers');

  s = reduceTopbarState(s, { type: 'TOGGLE_SECTION', sectionId: 'developers' });
  assert.equal(s.activeSectionId, null);

  s = reduceTopbarState(s, { type: 'OPEN_MOBILE' });
  assert.equal(s.mobileOpen, true);
  s = reduceTopbarState(s, { type: 'DISMISS_ALL' });
  assert.deepEqual(s, INITIAL_TOPBAR_STATE);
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

test('isRouteInPlanning classifies live flagship routes vs unbuilt subpages accurately', () => {
  assert.ok(LIVE_ROUTES.includes('/'));
  assert.ok(LIVE_ROUTES.includes('/products/thylas'));
  assert.ok(LIVE_ROUTES.includes('/products/gsc'));
  assert.ok(LIVE_ROUTES.includes('/enterprise'));
  assert.ok(LIVE_ROUTES.includes('/business'));
  assert.ok(LIVE_ROUTES.includes('/company/careers'));
  assert.ok(LIVE_ROUTES.includes('/company/careers/apply'));
  assert.ok(LIVE_ROUTES.includes('/research'));
  assert.ok(LIVE_ROUTES.includes('/developers/open-source'));
  assert.ok(LIVE_ROUTES.includes('/narrative'));

  assert.equal(isRouteInPlanning('/'), false);
  assert.equal(isRouteInPlanning('/research'), false);
  assert.equal(isRouteInPlanning('/research/'), false);
  assert.equal(isRouteInPlanning('/products/thylas'), false);
  assert.equal(isRouteInPlanning('/products/gsc?tab=scopes'), false);
  assert.equal(isRouteInPlanning('/developers/open-source'), false);
  assert.equal(isRouteInPlanning('/enterprise/'), false);
  assert.equal(isRouteInPlanning('/business'), false);
  assert.equal(isRouteInPlanning('/company/careers'), false);
  assert.equal(isRouteInPlanning('/company/careers/apply'), false);
  assert.equal(isRouteInPlanning('/company/careers/apply?role=convergence-researcher'), false);
  assert.equal(isRouteInPlanning('/narrative'), false);
  assert.equal(isRouteInPlanning('https://github.com/CHORD-ai-org'), false);
  assert.equal(isRouteInPlanning('mailto:zhaoceaser@gmail.com'), false);

  assert.equal(isRouteInPlanning('/research/areas'), false);
  assert.equal(isRouteInPlanning('/research/areas/agent-frameworks'), false);
  assert.equal(isRouteInPlanning('/research/reports'), false);
  assert.equal(isRouteInPlanning('/research/safety'), false);
  assert.equal(isRouteInPlanning('/products/wam'), true);
  assert.equal(isRouteInPlanning('/products/ecosystem'), true);
  assert.equal(isRouteInPlanning('/developers'), true);
  assert.equal(isRouteInPlanning('/developers/docs'), true);
  assert.equal(isRouteInPlanning('/developers/api'), true);
  assert.equal(isRouteInPlanning('/developers/quickstart'), true);
  assert.equal(isRouteInPlanning('/developers/community'), true);
  assert.equal(isRouteInPlanning('/enterprise/solutions'), true);
  assert.equal(isRouteInPlanning('/company/about'), true);
  assert.equal(isRouteInPlanning('/company/news'), true);
});
