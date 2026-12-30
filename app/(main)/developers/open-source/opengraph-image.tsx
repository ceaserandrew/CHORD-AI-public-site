import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'CHORD AI Open Source & GitHub Hub';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'light',
    eyebrow: 'Developers · Open Source',
    title: 'CHORD-ai-org on GitHub.',
    subtitle:
      'Live public catalog of open-source repositories spanning Global Shared Context (GSC), Thylas, reusable agent skills, and Rym documentation.',
    pathLabel: '/developers/open-source',
    indexCode: 'OSS // 04',
    protocolBadge: 'github.com/CHORD-ai-org',
  });
}
