import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SITE_URL,
  AI_CRAWLER_USER_AGENTS,
  buildCareersPageGraph,
  buildGscPageGraph,
  buildHomePageGraph,
  buildPageMetadata,
  buildRootEntityGraph,
  buildThylasPageGraph,
  getCanonicalUrl,
  getSitemapUrls,
  resolveSiteUrl,
  serializeJsonLd,
} from './seo';
import {
  GSC_FAQS,
  HOME_FAQS,
  THYLAS_FAQS,
  buildLlmsFullTxt,
  buildLlmsTxt,
} from './geoContent';

test('resolveSiteUrl prefers valid APP_URL and strips trailing slashes', () => {
  assert.equal(resolveSiteUrl('https://preview.chord.ai/'), 'https://preview.chord.ai');
  assert.equal(resolveSiteUrl('https://chord.ai///'), 'https://chord.ai');
  assert.equal(resolveSiteUrl('http://localhost:3000/'), 'http://localhost:3000');
});

test('resolveSiteUrl safely falls back to https://chord.ai for missing or placeholder APP_URL', () => {
  assert.equal(resolveSiteUrl(''), DEFAULT_SITE_URL);
  assert.equal(resolveSiteUrl('   '), DEFAULT_SITE_URL);
  assert.equal(resolveSiteUrl('MY_APP_URL'), DEFAULT_SITE_URL);
  assert.equal(resolveSiteUrl('my_app_url'), DEFAULT_SITE_URL);
  assert.equal(resolveSiteUrl('javascript:alert(1)'), DEFAULT_SITE_URL);
  assert.equal(resolveSiteUrl('not-a-valid-url'), DEFAULT_SITE_URL);
});

test('getCanonicalUrl formats root and nested paths cleanly', () => {
  assert.equal(getCanonicalUrl('/', 'https://chord.ai'), 'https://chord.ai');
  assert.equal(
    getCanonicalUrl('/products/thylas/', 'https://chord.ai/'),
    'https://chord.ai/products/thylas'
  );
  assert.equal(
    getCanonicalUrl('/products/gsc?tab=sdk', 'MY_APP_URL'),
    'https://chord.ai/products/gsc'
  );
});

test('getSitemapUrls includes only live canonical routes and excludes /business alias and planning routes', () => {
  const entries = getSitemapUrls('https://chord.ai');
  const urls = entries.map((e) => e.url);

  assert.ok(urls.includes('https://chord.ai'));
  assert.ok(urls.includes('https://chord.ai/products/thylas'));
  assert.ok(urls.includes('https://chord.ai/products/gsc'));
  assert.ok(urls.includes('https://chord.ai/research'));
  assert.ok(urls.includes('https://chord.ai/developers/open-source'));
  assert.ok(urls.includes('https://chord.ai/enterprise'));
  assert.ok(urls.includes('https://chord.ai/company/careers'));

  assert.ok(!urls.includes('https://chord.ai/business'));
  assert.ok(!urls.includes('https://chord.ai/products'));
  assert.ok(!urls.includes('https://chord.ai/products/wam'));
  assert.ok(!urls.includes('https://chord.ai/developers/docs'));
});

test('buildPageMetadata marks In Planning routes as noindex, follow and live routes as index, follow', () => {
  const liveMeta = buildPageMetadata({
    title: 'Thylas — Structured AI Workspace',
    description: 'Standalone structured AI workspace from CHORD AI.',
    pathname: '/products/thylas',
  });
  assert.equal(liveMeta.alternates?.canonical, '/products/thylas');
  assert.deepEqual(
    typeof liveMeta.robots === 'object' && liveMeta.robots !== null
      ? { index: liveMeta.robots.index, follow: liveMeta.robots.follow }
      : null,
    { index: true, follow: true }
  );

  const planningMeta = buildPageMetadata({
    title: 'WAM — In Planning',
    description: 'Upcoming agent orchestration layer.',
    pathname: '/products/wam',
  });
  assert.deepEqual(
    typeof planningMeta.robots === 'object' && planningMeta.robots !== null
      ? { index: planningMeta.robots.index, follow: planningMeta.robots.follow }
      : null,
    { index: false, follow: true }
  );

  const planningOverviewMeta = buildPageMetadata({
    title: 'Products — In Planning',
    description: 'Unified products overview.',
    pathname: '/products',
  });
  assert.deepEqual(
    typeof planningOverviewMeta.robots === 'object' &&
      planningOverviewMeta.robots !== null
      ? {
          index: planningOverviewMeta.robots.index,
          follow: planningOverviewMeta.robots.follow,
        }
      : null,
    { index: false, follow: true }
  );
  assert.ok(Array.isArray(planningOverviewMeta.openGraph?.images));
  assert.equal(
    (planningOverviewMeta.openGraph?.images as Array<{ url: string }>)[0]?.url,
    '/opengraph-image'
  );
  assert.equal(liveMeta.openGraph?.images, undefined);
});

test('serializeJsonLd escapes closing script tags to prevent XSS', () => {
  const serialized = serializeJsonLd({
    name: '</script><script>alert(1)</script>',
  });
  assert.ok(!serialized.includes('</script>'));
  assert.ok(serialized.includes('\\u003c/script>'));
  const reparsed = JSON.parse(serialized);
  assert.equal(reparsed.name, '</script><script>alert(1)</script>');
});

test('JSON-LD graphs link Organization, Products, Careers JobPostings, and FAQs accurately', () => {
  const root = buildRootEntityGraph('https://chord.ai');
  const rootGraph = root['@graph'] as Array<Record<string, unknown>>;
  assert.ok(rootGraph.some((node) => node['@type'] === 'Organization'));
  assert.ok(rootGraph.some((node) => node['@type'] === 'WebSite'));

  const home = buildHomePageGraph(HOME_FAQS, 'https://chord.ai');
  const homeGraph = home['@graph'] as Array<Record<string, unknown>>;
  assert.ok(homeGraph.some((node) => node['@type'] === 'FAQPage'));

  const thylas = buildThylasPageGraph(THYLAS_FAQS, 'https://chord.ai');
  const thylasGraph = thylas['@graph'] as Array<Record<string, unknown>>;
  assert.ok(thylasGraph.some((node) => node['@type'] === 'SoftwareApplication'));
  assert.ok(thylasGraph.some((node) => node['@type'] === 'BreadcrumbList'));

  const gsc = buildGscPageGraph(GSC_FAQS, 'https://chord.ai');
  const gscGraph = gsc['@graph'] as Array<Record<string, unknown>>;
  assert.ok(gscGraph.some((node) => node['@type'] === 'SoftwareSourceCode'));
  assert.ok(gscGraph.some((node) => node['@type'] === 'TechArticle'));

  const careers = buildCareersPageGraph('https://chord.ai');
  const careersGraph = careers['@graph'] as Array<Record<string, unknown>>;
  const jobPostings = careersGraph.filter((node) => node['@type'] === 'JobPosting');
  assert.equal(jobPostings.length, 5);
});

test('llms.txt and llms-full.txt use resolved origin and strictly separate Thylas and GSC', () => {
  const llms = buildLlmsTxt('https://chord.ai');
  const llmsFull = buildLlmsFullTxt('https://chord.ai');

  assert.ok(llms.startsWith('# CHORD AI'));
  assert.ok(llms.includes('https://chord.ai/products/thylas'));
  assert.ok(llms.includes('https://chord.ai/products/gsc'));
  assert.ok(llms.includes('https://chord.ai/llms-full.txt'));
  assert.ok(llms.includes('completely independent products'));

  assert.ok(llmsFull.includes('Thylas does **not** require GSC'));
  assert.ok(llmsFull.includes('GSC does **not** require Thylas'));
  assert.ok(llmsFull.includes('Cloud Deployment Specialist'));
  assert.ok(llmsFull.includes('Convergence Researcher'));
  assert.ok(llmsFull.includes('https://github.com/CHORD-ai-org'));

  assert.ok(AI_CRAWLER_USER_AGENTS.includes('OAI-SearchBot'));
  assert.ok(AI_CRAWLER_USER_AGENTS.includes('PerplexityBot'));
  assert.ok(AI_CRAWLER_USER_AGENTS.includes('ClaudeBot'));
});
