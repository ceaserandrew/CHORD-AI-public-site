'use client';

import { useState } from 'react';
import type {
  ConcreteOpenSourceTrackId,
  GitHubHubPayload,
  OpenSourceTrackId,
} from '@/lib/githubOpenSource';
import { GitHubHeroOverview } from './GitHubHeroOverview';
import { RepositoryDirectorySection } from './RepositoryDirectorySection';
import { EcosystemMappingSection } from './EcosystemMappingSection';
import { ContributionPathwaysSection } from './ContributionPathwaysSection';

interface GitHubOpenSourceClientProps {
  initialHub: GitHubHubPayload;
}

export function GitHubOpenSourceClient({
  initialHub,
}: GitHubOpenSourceClientProps) {
  const [hub, setHub] = useState<GitHubHubPayload>(initialHub);
  const [activeTrack, setActiveTrack] = useState<OpenSourceTrackId>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshError(null);

    try {
      const response = await fetch('/api/github/org?refresh=1', {
        method: 'GET',
        cache: 'no-store',
      });

      if (!response.ok) {
        setRefreshError(
          'Unable to sync fresh GitHub metadata right now. Keeping current catalog.'
        );
        return;
      }

      const nextPayload = (await response.json()) as GitHubHubPayload;
      if (
        nextPayload &&
        nextPayload.organization &&
        Array.isArray(nextPayload.repositories)
      ) {
        setHub(nextPayload);
      } else {
        setRefreshError(
          'Received an unexpected catalog payload. Keeping current repository index.'
        );
      }
    } catch {
      setRefreshError(
        'Network error while refreshing GitHub catalog. Keeping current view.'
      );
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSelectTrackFromEcosystem = (track: ConcreteOpenSourceTrackId) => {
    setActiveTrack(track);
    if (typeof document !== 'undefined') {
      const target = document.getElementById('repository-directory');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <GitHubHeroOverview
        hub={hub}
        isRefreshing={isRefreshing}
        refreshError={refreshError}
        onRefresh={handleRefresh}
      />

      <RepositoryDirectorySection
        repositories={hub.repositories}
        activeTrack={activeTrack}
        onTrackChange={setActiveTrack}
      />

      <EcosystemMappingSection
        repositories={hub.repositories}
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrackFromEcosystem}
      />

      <ContributionPathwaysSection />
    </>
  );
}
