import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'CHORD AI — Frontier AI Research, Thylas & GSC';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'light',
    eyebrow: 'Frontier AI Research & Systems',
    title: 'Organic Kinetic Systems for Human–Agent Intelligence.',
    subtitle:
      'CHORD AI Lab and CHORD AI Group advancing agent frameworks, world models, Thylas workspaces, and Global Shared Context (GSC).',
    pathLabel: '/',
    indexCode: 'CHORD // 00',
  });
}
