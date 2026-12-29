/**
 * Typography stylesheet configuration for CHORD AI.
 *
 * Uses runtime browser loading via Google Fonts CSS2 (`display=swap`) rather
 * than Next.js build-time `next/font/google` downloads so container proxy
 * timeouts to `fonts.gstatic.com` can never break dev compilation or builds.
 *
 * To activate self-hosted licensed Anthropic Serif .woff2 files later:
 * 1. Place files in /public/fonts/anthropic-serif/
 * 2. Switch `editorialSerif` to `next/font/local` exporting `--font-editorial-serif`.
 */
export const GOOGLE_FONTS_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..600;1,9..40,400..600&family=IBM+Plex+Mono:wght@400;500&family=Source+Serif+4:ital,opsz,wght@0,8..60,300..600;1,8..60,300..600&display=swap';

export const fontVariableClasses = '';
