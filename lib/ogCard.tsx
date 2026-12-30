import { ImageResponse } from 'next/og';
import { resolveSiteUrl } from './seo';

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_IMAGE_CONTENT_TYPE = 'image/png' as const;

export type OgCardTheme = 'light' | 'dark-obsidian' | 'dark-nebula';

export interface OgCardSpec {
  theme: OgCardTheme;
  eyebrow: string;
  title: string;
  subtitle: string;
  pathLabel: string;
  indexCode: string;
  protocolBadge?: string;
}

const THEME_TOKENS: Record<
  OgCardTheme,
  {
    bg: string;
    frameBorder: string;
    divider: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    muted: string;
    markFill: string;
    markStroke: string;
  }
> = {
  light: {
    bg: '#FAF6EE',
    frameBorder: 'rgba(13, 13, 13, 0.14)',
    divider: 'rgba(13, 13, 13, 0.12)',
    eyebrow: '#57534E',
    title: '#0D0D0D',
    subtitle: '#44403C',
    muted: '#78716C',
    markFill: '#0D0D0D',
    markStroke: 'rgba(13, 13, 13, 0.18)',
  },
  'dark-obsidian': {
    bg: '#050506',
    frameBorder: 'rgba(245, 245, 244, 0.14)',
    divider: 'rgba(245, 245, 244, 0.12)',
    eyebrow: '#A8A29E',
    title: '#F5F5F4',
    subtitle: '#A8A29E',
    muted: '#78716C',
    markFill: '#F5F5F4',
    markStroke: 'rgba(245, 245, 244, 0.2)',
  },
  'dark-nebula': {
    bg: '#000000',
    frameBorder: 'rgba(255, 255, 255, 0.14)',
    divider: 'rgba(255, 255, 255, 0.12)',
    eyebrow: '#93C5FD',
    title: '#FFFFFF',
    subtitle: '#CBD5E1',
    muted: '#94A3B8',
    markFill: '#FFFFFF',
    markStroke: 'rgba(147, 197, 253, 0.28)',
  },
};

function getDisplayHost(): string {
  try {
    const host = new URL(resolveSiteUrl()).host.toLowerCase();
    if (
      host.endsWith('.run.app') ||
      host.startsWith('localhost') ||
      host.startsWith('127.0.0.1') ||
      host.length > 32
    ) {
      return 'chord.ai';
    }
    return host;
  } catch {
    return 'chord.ai';
  }
}

export function renderChordOgCard(spec: OgCardSpec): ImageResponse {
  const tokens = THEME_TOKENS[spec.theme];
  const host = getDisplayHost();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          backgroundColor: tokens.bg,
          padding: '34px',
          fontFamily: 'sans-serif',
          overflow: 'hidden',
        }}
      >
        {spec.theme === 'dark-nebula' ? (
          <div
            style={{
              position: 'absolute',
              top: '-140px',
              right: '-90px',
              width: '680px',
              height: '680px',
              borderRadius: '9999px',
              display: 'flex',
              backgroundImage:
                'radial-gradient(circle, rgba(140, 184, 255, 0.28) 0%, rgba(140, 184, 255, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
            }}
          />
        ) : null}

        {spec.theme === 'dark-nebula' ? (
          <div
            style={{
              position: 'absolute',
              bottom: '-180px',
              left: '-110px',
              width: '600px',
              height: '600px',
              borderRadius: '9999px',
              display: 'flex',
              backgroundImage:
                'radial-gradient(circle, rgba(245, 185, 113, 0.22) 0%, rgba(245, 185, 113, 0.06) 44%, rgba(0, 0, 0, 0) 72%)',
            }}
          />
        ) : null}

        {spec.theme === 'dark-obsidian' ? (
          <div
            style={{
              position: 'absolute',
              top: '-160px',
              right: '-120px',
              width: '620px',
              height: '620px',
              borderRadius: '9999px',
              display: 'flex',
              backgroundImage:
                'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(5, 5, 6, 0) 68%)',
            }}
          />
        ) : null}

        {spec.theme === 'light' ? (
          <div
            style={{
              position: 'absolute',
              top: '-160px',
              right: '-120px',
              width: '620px',
              height: '620px',
              borderRadius: '9999px',
              display: 'flex',
              backgroundImage:
                'radial-gradient(circle, rgba(31, 58, 82, 0.07) 0%, rgba(250, 246, 238, 0) 68%)',
            }}
          />
        ) : null}

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: `1px solid ${tokens.frameBorder}`,
            padding: '44px 52px',
          }}
        >
          {/* Top editorial rail */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  backgroundColor: tokens.markFill,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  fontSize: '18px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: tokens.eyebrow,
                  fontWeight: 600,
                  display: 'flex',
                }}
              >
                {spec.eyebrow}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                fontSize: '17px',
                letterSpacing: '0.12em',
                color: tokens.muted,
              }}
            >
              {spec.protocolBadge ? (
                <div
                  style={{
                    color: tokens.eyebrow,
                    borderBottom: `1px solid ${tokens.markStroke}`,
                    paddingBottom: '2px',
                    display: 'flex',
                  }}
                >
                  {spec.protocolBadge}
                </div>
              ) : null}
              <div style={{ display: 'flex' }}>{spec.indexCode}</div>
            </div>
          </div>

          {/* Center headline & summary */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
              maxWidth: '940px',
              paddingTop: '12px',
              paddingBottom: '12px',
            }}
          >
            <div
              style={{
                fontSize: '60px',
                lineHeight: 1.08,
                fontWeight: 600,
                letterSpacing: '-0.03em',
                color: tokens.title,
                display: 'flex',
              }}
            >
              {spec.title}
            </div>
            <div
              style={{
                fontSize: '24px',
                lineHeight: 1.45,
                fontWeight: 400,
                color: tokens.subtitle,
                maxWidth: '880px',
                display: 'flex',
              }}
            >
              {spec.subtitle}
            </div>
          </div>

          {/* Bottom brand & canonical path rail */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              borderTop: `1px solid ${tokens.divider}`,
              paddingTop: '24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: tokens.title,
                  display: 'flex',
                }}
              >
                CHORD AI
              </div>
              <div
                style={{
                  width: '1px',
                  height: '18px',
                  backgroundColor: tokens.divider,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  fontSize: '18px',
                  color: tokens.muted,
                  display: 'flex',
                }}
              >
                {host}
              </div>
            </div>

            <div
              style={{
                fontSize: '18px',
                letterSpacing: '0.04em',
                color: tokens.eyebrow,
                display: 'flex',
              }}
            >
              {spec.pathLabel}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
