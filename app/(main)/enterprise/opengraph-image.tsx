import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'CHORD AI for Enterprise & Business';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'light',
    eyebrow: 'CHORD AI Group · Enterprise',
    title: 'Frontier Intelligence Built for Every Workflow.',
    subtitle:
      'Private and custom deployments, persistent shared context infrastructure, and governed agent operations for research-driven organizations.',
    pathLabel: '/enterprise',
    indexCode: 'ENT // 05',
  });
}
