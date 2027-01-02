'use client';

import { useRef, useState } from 'react';
import {
  GITHUB_EDITORIAL_QUOTE,
  type ConcreteOpenSourceTrackId,
  type ForthcomingTrackSpec,
  type GitHubHubPayload,
  type OpenSourceRepository,
  type OpenSourceTrackId,
} from '@/lib/githubOpenSource';
import { ResearchEditorialQuoteCard } from '@/components/research/ResearchEditorialQuoteCard';
import { GitHubHeroOverview } from './GitHubHeroOverview';
import { RepositoryDirectorySection } from './RepositoryDirectorySection';
import { ForthcomingTracksSection } from './ForthcomingTracksSection';
import { EcosystemMappingSection } from './EcosystemMappingSection';
import { ContributionPathwaysSection } from './ContributionPathwaysSection';
import {
  RepositoryPreviewModal,
  type GitHubPreviewItem,
} from './RepositoryPreviewModal';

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
  const [activePreview, setActivePreview] = useState<GitHubPreviewItem | null>(
    null
  );
  const previewTriggerRef = useRef<HTMLButtonElement | null>(null);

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

  const scrollToDirectory = () => {
    if (typeof document !== 'undefined') {
      const target = document.getElementById('repository-directory');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSelectTrackFromEcosystem = (track: ConcreteOpenSourceTrackId) => {
    setActiveTrack(track);
    scrollToDirectory();
  };

  const handleResetTrackFromEcosystem = () => {
    setActiveTrack('all');
    scrollToDirectory();
  };

  const handleOpenRepoPreview = (
    repo: OpenSourceRepository,
    triggerEl: HTMLButtonElement
  ) => {
    previewTriggerRef.current = triggerEl;
    setActivePreview({ kind: 'repository', repo });
  };

  const handleOpenForthcomingPreview = (
    track: ForthcomingTrackSpec,
    triggerEl: HTMLButtonElement
  ) => {
    previewTriggerRef.current = triggerEl;
    setActivePreview({ kind: 'forthcoming', track });
  };

  const handleClosePreview = () => {
    setActivePreview(null);
    window.requestAnimationFrame(() => {
      previewTriggerRef.current?.focus();
    });
  };

  return (
    <>
      <GitHubHeroOverview
        hub={hub}
        isRefreshing={isRefreshing}
        refreshError={refreshError}
        onDismissError={() => setRefreshError(null)}
        onRefresh={handleRefresh}
      />

      <RepositoryDirectorySection
        repositories={hub.repositories}
        activeTrack={activeTrack}
        onTrackChange={setActiveTrack}
        onOpenPreview={handleOpenRepoPreview}
      />

      <ForthcomingTracksSection onOpenPreview={handleOpenForthcomingPreview} />

      <EcosystemMappingSection
        repositories={hub.repositories}
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrackFromEcosystem}
        onResetTrack={handleResetTrackFromEcosystem}
      />

      <ContributionPathwaysSection />

      <ResearchEditorialQuoteCard quote={GITHUB_EDITORIAL_QUOTE} />

      <RepositoryPreviewModal
        item={activePreview}
        onClose={handleClosePreview}
      />
    </>
  );
}
