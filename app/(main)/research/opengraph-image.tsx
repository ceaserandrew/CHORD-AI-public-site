import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'CHORD AI Lab — Research Overview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'light',
    eyebrow: 'CHORD AI Lab · Research',
    title: 'Foundational Inquiry Across Agents, Models & Minds.',
    subtitle:
      'Investigating agent frameworks, internal mechanisms of LLMs and world models, human–computer interaction, and meta-cognition.',
    pathLabel: '/research',
    indexCode: 'LAB // 03',
  });
}
