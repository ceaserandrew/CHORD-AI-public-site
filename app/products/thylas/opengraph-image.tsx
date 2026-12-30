import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'Thylas — Structured AI Workspace by CHORD AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'dark-obsidian',
    eyebrow: 'Product · Standalone AI Workspace',
    title: 'Thylas',
    subtitle:
      'Long-horizon research workspaces uniting spatial evidence whiteboards, unattended background processes, durable artifacts, and review-gated coworkers.',
    pathLabel: '/products/thylas',
    indexCode: 'THYLAS // 01',
  });
}
