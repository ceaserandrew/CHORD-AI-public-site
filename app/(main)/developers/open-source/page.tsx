import type { Metadata } from 'next';
import { fetchChordGitHubHub } from '@/lib/githubServer';
import { buildOpenSourcePageGraph, buildPageMetadata } from '@/lib/seo';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { DevelopersSubHeader } from '@/components/github/DevelopersSubHeader';
import { GitHubOpenSourceClient } from '@/components/github/GitHubOpenSourceClient';

export const revalidate = 600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Open Source & GitHub Repositories',
  description:
    'Browse live CHORD-ai-org open-source repositories on GitHub spanning Global Shared Context (GSC), Thylas, reusable agent skills, and research docs.',
  pathname: '/developers/open-source',
  keywords: [
    'CHORD-ai-org',
    'CHORD AI GitHub',
    'open source AI',
    'Global Shared Context',
    'Thylas',
    'agent skills',
  ],
});

export default async function GitHubOpenSourcePage() {
  const initialHub = await fetchChordGitHubHub();
  const openSourceGraph = buildOpenSourcePageGraph();

  return (
    <div
      data-testid="github-open-source-page"
      className="bg-[#FAF9F6] text-[#0D0D0D]"
    >
      <JsonLdScript id="chord-opensource-jsonld" data={openSourceGraph} />
      <DevelopersSubHeader />
      <GitHubOpenSourceClient initialHub={initialHub} />
    </div>
  );
}
