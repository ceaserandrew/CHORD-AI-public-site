import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THYLAS_WEB_URL,
  THYLAS_DESKTOP_BUILDS,
  THYLAS_DESKTOP_FEATURES,
  THYLAS_DOWNLOAD_FAQS,
  detectRecommendedBuildId,
  getInstallerDownloadUrl,
  getThylasDesktopBuild,
  getThylasWebAppUrl,
  resolveSafeExternalUrl,
} from './thylasDownloadData';

test('THYLAS_DESKTOP_BUILDS covers macOS Apple Silicon, Intel, and Windows with valid SHA-256 digests and pure English copy', () => {
  const sha256Pattern = /^[a-f0-9]{64}$/;
  const cjk = /[\u4e00-\u9fff]/;

  assert.equal(THYLAS_DESKTOP_BUILDS.length, 3);
  assert.deepEqual(
    THYLAS_DESKTOP_BUILDS.map((b) => b.id),
    ['macos-arm64', 'macos-x64', 'windows-x64']
  );

  for (const build of THYLAS_DESKTOP_BUILDS) {
    assert.match(build.sha256, sha256Pattern);
    assert.equal(cjk.test(build.buttonLabel), false);
    assert.equal(cjk.test(build.installNotes), false);
    assert.equal(getThylasDesktopBuild(build.id).filename, build.filename);
  }

  assert.equal(THYLAS_DESKTOP_FEATURES.length, 3);
  assert.equal(THYLAS_DOWNLOAD_FAQS.length, 4);
  for (const faq of THYLAS_DOWNLOAD_FAQS) {
    assert.equal(cjk.test(faq.question), false);
    assert.equal(cjk.test(faq.answer), false);
  }
});

test('resolveSafeExternalUrl rejects unsafe schemes and placeholders while normalizing valid HTTPS URLs', () => {
  assert.equal(resolveSafeExternalUrl('https://app.thylas.ai/'), 'https://app.thylas.ai');
  assert.equal(resolveSafeExternalUrl('https://web.chord.ai/thylas'), 'https://web.chord.ai/thylas');
  assert.equal(resolveSafeExternalUrl('javascript:alert(1)'), null);
  assert.equal(resolveSafeExternalUrl('placeholder'), null);
  assert.equal(resolveSafeExternalUrl('not-a-url'), null);
  assert.equal(resolveSafeExternalUrl(''), null);
});

test('getThylasWebAppUrl and getInstallerDownloadUrl resolve overrides cleanly with deterministic fallbacks', () => {
  assert.equal(getThylasWebAppUrl(''), DEFAULT_THYLAS_WEB_URL);
  assert.equal(getThylasWebAppUrl('https://web.thylas.dev/'), 'https://web.thylas.dev');
  assert.equal(getThylasWebAppUrl('javascript:void(0)'), DEFAULT_THYLAS_WEB_URL);

  assert.equal(getInstallerDownloadUrl('macos-arm64', {}), null);
  assert.equal(
    getInstallerDownloadUrl('macos-arm64', {
      'macos-arm64': 'https://releases.chord.ai/thylas/Thylas-0.9.2-arm64.dmg',
    }),
    'https://releases.chord.ai/thylas/Thylas-0.9.2-arm64.dmg'
  );
  assert.equal(
    getInstallerDownloadUrl('windows-x64', { 'windows-x64': 'ftp://bad.example/file.exe' }),
    null
  );
});

test('detectRecommendedBuildId picks Windows on Windows UAs and Apple Silicon otherwise', () => {
  assert.equal(
    detectRecommendedBuildId('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
    'windows-x64'
  );
  assert.equal(
    detectRecommendedBuildId('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15'),
    'macos-arm64'
  );
  assert.equal(detectRecommendedBuildId(''), 'macos-arm64');
});
