import type { Metadata } from 'next';
import { fetchChordGitHubHub } from '@/lib/githubServer';
import { DevelopersSubHeader } from '@/components/github/DevelopersSubHeader';
import { GitHubOpenSourceClient } from '@/components/github/GitHubOpenSourceClient';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Open Source & GitHub — Developers',
  description:
    'Live public index of CHORD-ai-org repositories on GitHub spanning Thylas, Global Shared Context (GSC), reusable agent skills, and Rym research documentation.',
};

export default async function GitHubOpenSourcePage() {
  const initialHub = await fetchChordGitHubHub();

  return (
    <div
      data-testid="github-open-source-page"
      className="bg-[#FAF9F6] text-[#0D0D0D]"
    >
      <DevelopersSubHeader />
      <GitHubOpenSourceClient initialHub={initialHub} />
    </div>
  );
}
