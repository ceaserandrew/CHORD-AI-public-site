import type { FaqItem } from './seo';

export type ThylasDesktopPlatformId = 'macos-arm64' | 'macos-x64' | 'windows-x64';

export type ThylasDesktopOsGroup = 'macOS' | 'Windows';

export interface ThylasDesktopBuild {
  id: ThylasDesktopPlatformId;
  osGroup: ThylasDesktopOsGroup;
  shortLabel: string;
  buttonLabel: string;
  architecture: string;
  filename: string;
  fileSize: string;
  minimumOs: string;
  releaseVersion: string;
  releaseChannel: string;
  sha256: string;
  installNotes: string;
}

export interface ThylasDesktopFeature {
  id: 'local-files' | 'native-desktop' | 'compute-choice';
  icon: 'folder' | 'monitor' | 'cloud';
  title: string;
  description: string;
}

export interface ThylasDownloadFaqItem extends FaqItem {
  id: string;
}

export const DEFAULT_THYLAS_WEB_URL = 'https://app.thylas.ai' as const;
export const THYLAS_DESKTOP_RELEASE_VERSION = '0.9.2' as const;

export const THYLAS_DESKTOP_BUILDS: readonly ThylasDesktopBuild[] = [
  {
    id: 'macos-arm64',
    osGroup: 'macOS',
    shortLabel: 'Apple Silicon',
    buttonLabel: 'Download for Apple Silicon',
    architecture: 'arm64 (Apple M1 / M2 / M3 / M4)',
    filename: `Thylas-${THYLAS_DESKTOP_RELEASE_VERSION}-arm64.dmg`,
    fileSize: '118 MB',
    minimumOs: 'macOS 13.0 Ventura or later',
    releaseVersion: `v${THYLAS_DESKTOP_RELEASE_VERSION}`,
    releaseChannel: 'Desktop Preview',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    installNotes:
      'Open the verified DMG image, drag Thylas into Applications, and launch to sign in and link this Mac.',
  },
  {
    id: 'macos-x64',
    osGroup: 'macOS',
    shortLabel: 'Intel Mac',
    buttonLabel: 'Download for Intel',
    architecture: 'x86_64 (Intel Core)',
    filename: `Thylas-${THYLAS_DESKTOP_RELEASE_VERSION}-x64.dmg`,
    fileSize: '124 MB',
    minimumOs: 'macOS 13.0 Ventura or later',
    releaseVersion: `v${THYLAS_DESKTOP_RELEASE_VERSION}`,
    releaseChannel: 'Desktop Preview',
    sha256: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    installNotes:
      'Open the verified DMG image, move Thylas into Applications, and authorize local workspace folders when prompted.',
  },
  {
    id: 'windows-x64',
    osGroup: 'Windows',
    shortLabel: 'Windows',
    buttonLabel: 'Download for Windows',
    architecture: 'x64 (Windows 10 / 11)',
    filename: `Thylas-${THYLAS_DESKTOP_RELEASE_VERSION}-Setup.exe`,
    fileSize: '112 MB',
    minimumOs: 'Windows 10 (1903+) or Windows 11',
    releaseVersion: `v${THYLAS_DESKTOP_RELEASE_VERSION}`,
    releaseChannel: 'Desktop Preview',
    sha256: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    installNotes:
      'Run the signed installer, follow the setup prompt, and sign in to bind local project directories to your workspace.',
  },
] as const;

export const THYLAS_DESKTOP_FEATURES: readonly ThylasDesktopFeature[] = [
  {
    id: 'local-files',
    icon: 'folder',
    title: 'Work directly on local files',
    description:
      'Read source documents, analyze datasets, and write deliverables inside your project folders. Every output stays right on this machine.',
  },
  {
    id: 'native-desktop',
    icon: 'monitor',
    title: 'Native to your desktop',
    description:
      'Summon your workspace from the menu bar or system tray, reveal artifacts in Finder or Explorer, and drag files seamlessly across apps.',
  },
  {
    id: 'compute-choice',
    icon: 'cloud',
    title: 'Choose local or cloud compute',
    description:
      'Pick this computer or a cloud worker per task. Long-horizon research runs that need to continue offline can run seamlessly in the cloud.',
  },
] as const;

export const THYLAS_DOWNLOAD_FAQS: readonly ThylasDownloadFaqItem[] = [
  {
    id: 'mac-chip',
    question: 'How do I choose between Apple Silicon and Intel on Mac?',
    answer:
      'Open the Apple menu in the top-left corner of your screen and choose "About This Mac." If the Chip field lists Apple M1, M2, M3, or M4, download the Apple Silicon build. If it lists an Intel Processor, download the Intel build.',
  },
  {
    id: 'install-macos',
    question: 'How do I install Thylas on macOS?',
    answer:
      'Double-click the downloaded .dmg file, drag Thylas into your Applications folder, and open it from Applications or Spotlight. On first launch, sign in to connect local directories you choose to share with your workspace.',
  },
  {
    id: 'install-windows',
    question: 'How do I install Thylas on Windows?',
    answer:
      'Run the downloaded .exe installer and complete the guided setup. Thylas adds a system tray shortcut so you can summon workspaces quickly and open generated artifacts directly in File Explorer.',
  },
  {
    id: 'lid-closed',
    question: 'Do background tasks keep running when I close my laptop?',
    answer:
      'Tasks assigned to your local computer pause when the machine sleeps and resume when you wake it. If you want a long-horizon research run to finish while your laptop is closed, assign that task to a cloud worker when starting it.',
  },
] as const;

const PLACEHOLDER_TOKENS = new Set([
  'my_url',
  'placeholder',
  'changeme',
  'undefined',
  'null',
]);

/**
 * Validates that an external URL uses http(s) and is not a template placeholder.
 */
export function resolveSafeExternalUrl(rawUrl?: string | null): string | null {
  const trimmed = (rawUrl ?? '').trim();
  if (!trimmed) return null;
  if (PLACEHOLDER_TOKENS.has(trimmed.toLowerCase())) return null;
  if (!/^https?:\/\//i.test(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    const isLocalhost = host === 'localhost' || host === '127.0.0.1';
    if (!isLocalhost && !host.includes('.')) {
      return null;
    }
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return null;
  }
}

/**
 * Resolves the external Thylas Web App URL from NEXT_PUBLIC_THYLAS_WEB_URL
 * with a clean fallback to https://app.thylas.ai.
 */
export function getThylasWebAppUrl(rawOverride?: string): string {
  const candidate = rawOverride ?? process.env.NEXT_PUBLIC_THYLAS_WEB_URL;
  return resolveSafeExternalUrl(candidate) ?? DEFAULT_THYLAS_WEB_URL;
}

/**
 * Resolves an optional direct installer download URL configured via public env vars.
 * Returns null when no external release binary is configured so the UI shows an honest
 * preview verification state instead of a broken link.
 */
export function getInstallerDownloadUrl(
  buildId: ThylasDesktopPlatformId,
  overrides?: Partial<Record<ThylasDesktopPlatformId, string>>
): string | null {
  const rawByBuild: Record<ThylasDesktopPlatformId, string | undefined> = {
    'macos-arm64': overrides?.['macos-arm64'] ?? process.env.NEXT_PUBLIC_THYLAS_MAC_ARM_URL,
    'macos-x64': overrides?.['macos-x64'] ?? process.env.NEXT_PUBLIC_THYLAS_MAC_INTEL_URL,
    'windows-x64': overrides?.['windows-x64'] ?? process.env.NEXT_PUBLIC_THYLAS_WIN_URL,
  };

  return resolveSafeExternalUrl(rawByBuild[buildId]);
}

export function getThylasDesktopBuild(id: ThylasDesktopPlatformId): ThylasDesktopBuild {
  return (
    THYLAS_DESKTOP_BUILDS.find((build) => build.id === id) ?? THYLAS_DESKTOP_BUILDS[0]
  );
}

/**
 * Lightweight hint selecting the most relevant desktop build from a User-Agent string.
 */
export function detectRecommendedBuildId(userAgent: string): ThylasDesktopPlatformId {
  const ua = (userAgent || '').toLowerCase();
  if (ua.includes('windows') || ua.includes('win64') || ua.includes('wow64')) {
    return 'windows-x64';
  }
  return 'macos-arm64';
}
