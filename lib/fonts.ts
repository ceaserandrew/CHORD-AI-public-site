import { DM_Sans, IBM_Plex_Mono, Source_Serif_4 } from 'next/font/google';

/**
 * Editorial Serif (Anthropic Serif aesthetic).
 *
 * Uses Source Serif 4 (variable optical-size serif, opsz 8..60) as the
 * license-safe immediate match for Anthropic Serif's warm humanist proportions.
 *
 * To activate licensed Anthropic Serif .woff2 files later:
 * 1. Place files in /public/fonts/anthropic-serif/
 * 2. Swap this export to `next/font/local` keeping `variable: '--font-editorial-serif'`.
 */
export const editorialSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-editorial-serif',
  display: 'swap',
});

export const uiSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ui-sans',
  display: 'swap',
});

export const technicalMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-technical-mono',
  display: 'swap',
});

export const fontVariableClasses = `${editorialSerif.variable} ${uiSans.variable} ${technicalMono.variable}`;
