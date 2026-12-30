import { NextResponse } from 'next/server';
import { buildLlmsFullTxt } from '@/lib/geoContent';

export const dynamic = 'force-dynamic';

export function GET() {
  const content = buildLlmsFullTxt();
  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control':
        'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
