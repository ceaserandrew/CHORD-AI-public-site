import {
  GITHUB_API_ORG_URL,
  GITHUB_API_REPOS_URL,
  getCuratedFallbackPayload,
  normalizeGitHubPayload,
  type GitHubHubPayload,
} from './githubOpenSource';

const GITHUB_FETCH_TIMEOUT_MS = 4500;
const MEMORY_CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes
const REFRESH_COOLDOWN_MS = 1000 * 15; // 15 seconds between forced refreshes

interface CachedHubEntry {
  payload: GitHubHubPayload;
  cachedAt: number;
}

let cachedEntry: CachedHubEntry | null = null;

function buildGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'CHORD-AI-Website/1.0',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const serverToken = process.env.GITHUB_TOKEN?.trim();
  if (serverToken) {
    headers.Authorization = `Bearer ${serverToken}`;
  }

  return headers;
}

/**
 * Fetches live public organization and repository metadata from GitHub's
 * fixed CHORD-ai-org endpoints, with strict server-only token handling,
 * short timeout protection, and verified curated fallback.
 */
export async function fetchChordGitHubHub(options?: {
  forceFresh?: boolean;
}): Promise<GitHubHubPayload> {
  const now = Date.now();
  const forceFresh = options?.forceFresh === true;

  if (cachedEntry) {
    const age = now - cachedEntry.cachedAt;
    if (!forceFresh && age < MEMORY_CACHE_TTL_MS) {
      return cachedEntry.payload;
    }
    if (forceFresh && age < REFRESH_COOLDOWN_MS) {
      return cachedEntry.payload;
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GITHUB_FETCH_TIMEOUT_MS);

  try {
    const headers = buildGitHubHeaders();
    const fetchInit: RequestInit & { next?: { revalidate: number } } = forceFresh
      ? {
          headers,
          signal: controller.signal,
          cache: 'no-store',
        }
      : {
          headers,
          signal: controller.signal,
          next: { revalidate: 600 },
        };

    const [orgRes, reposRes] = await Promise.all([
      fetch(GITHUB_API_ORG_URL, fetchInit),
      fetch(GITHUB_API_REPOS_URL, fetchInit),
    ]);

    if (!orgRes.ok || !reposRes.ok) {
      if (cachedEntry && cachedEntry.payload.source === 'live') {
        return cachedEntry.payload;
      }
      const fallback = getCuratedFallbackPayload(
        new Date(now).toISOString(),
        orgRes.status === 403 || reposRes.status === 403
          ? 'GitHub public rate limit reached; displaying verified CHORD-ai-org snapshot.'
          : 'Live GitHub sync temporarily unavailable; displaying verified CHORD-ai-org snapshot.'
      );
      return fallback;
    }

    const [rawOrg, rawRepos] = await Promise.all([
      orgRes.json(),
      reposRes.json(),
    ]);

    const normalized = normalizeGitHubPayload(
      rawOrg,
      rawRepos,
      new Date(now).toISOString()
    );

    if (!normalized) {
      return getCuratedFallbackPayload(new Date(now).toISOString());
    }

    cachedEntry = { payload: normalized, cachedAt: now };
    return normalized;
  } catch {
    if (cachedEntry && cachedEntry.payload.source === 'live') {
      return cachedEntry.payload;
    }
    return getCuratedFallbackPayload(new Date(now).toISOString());
  } finally {
    clearTimeout(timer);
  }
}
