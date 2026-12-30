import { renderChordOgCard } from '@/lib/ogCard';

export const alt = 'CHORD AI Founder Team Careers';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderChordOgCard({
    theme: 'light',
    eyebrow: 'Company · Founder Team Careers',
    title: 'Build From First Principles With the Founder Team.',
    subtitle:
      'Five founding positions across Remote and Chengdu in our pre-salary founding equity pool stage across cloud, art, agents, and meta-cognition.',
    pathLabel: '/company/careers',
    indexCode: 'TEAM // 06',
  });
}
