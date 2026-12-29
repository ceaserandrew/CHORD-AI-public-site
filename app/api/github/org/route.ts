import { NextRequest, NextResponse } from 'next/server';
import { fetchChordGitHubHub } from '@/lib/githubServer';

export async function GET(request: NextRequest) {
  const refreshParam = request.nextUrl.searchParams.get('refresh');
  const forceFresh = refreshParam === '1' || refreshParam === 'true';

  const payload = await fetchChordGitHubHub({ forceFresh });

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      'Cache-Control': forceFresh
        ? 'no-store'
        : 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
