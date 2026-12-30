import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'Global Shared Context (GSC) — Addressable Memory Protocol by CHORD AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'dark-nebula',
    eyebrow: 'Product · Standalone Memory Protocol',
    title: 'Global Shared Context',
    subtitle:
      'Addressable gsc:// memory fabric with append-only version lineage, optimistic branch concurrency, and typed SDKs for humans and agents.',
    pathLabel: '/products/gsc',
    indexCode: 'GSC // 02',
    protocolBadge: 'gsc://',
  });
}
