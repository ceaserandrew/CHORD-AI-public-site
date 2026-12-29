import Link from 'next/link';
import { Globe } from 'lucide-react';
import { isRouteInPlanning } from '@/lib/navigation';
import { FOOTER_SOCIAL_LINKS, UNIFIED_FOOTER_COLUMNS } from '@/lib/thylasData';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { SocialBrandIcon } from '@/components/brand/SocialBrandIcons';
import { cn } from '@/lib/utils';
import { PageContainer } from './PageContainer';

export interface FooterProps {
  surface?: 'canvas' | 'white' | 'dark';
}

/**
 * Unified 5-column multi-group global footer modeled on the editorial reference,
 * adapting seamlessly across pure obsidian dark (#000000), white gallery (#FFFFFF),
 * and warm archival canvas (#FAF9F6).
 */
export function Footer({ surface = 'canvas' }: FooterProps) {
  const isDark = surface === 'dark';
  const isWhite = surface === 'white';

  const shellClass = isDark
    ? 'border-t border-white/[0.08] bg-black text-[#F5F5F4]'
    : isWhite
      ? 'border-t border-[#ECECEF] bg-white text-[#0D0D0D]'
      : 'border-t border-border-hairline bg-canvas text-ink';

  const headingClass = isDark
    ? 'text-[#7A7A85]'
    : isWhite
      ? 'text-[#6E6E73]'
      : 'text-ink-muted';

  const linkClass = isDark
    ? 'text-[#D4D4D8] hover:text-white'
    : isWhite
      ? 'text-[#1D1D1F] hover:opacity-65'
      : 'text-ink-secondary hover:text-ink';

  const socialIconClass = isDark
    ? 'text-[#A1A1AA] hover:text-white'
    : isWhite
      ? 'text-[#1D1D1F]/70 hover:text-[#0D0D0D]'
      : 'text-ink-muted hover:text-ink';

  const dividerClass = isDark
    ? 'border-white/[0.08]'
    : isWhite
      ? 'border-[#ECECEF]'
      : 'border-border-hairline';

  const subtleClass = isDark
    ? 'text-[#7A7A85]'
    : isWhite
      ? 'text-[#6E6E73]'
      : 'text-ink-muted';

  return (
    <footer
      data-testid="unified-footer"
      data-surface={surface}
      className={cn('relative z-20', shellClass)}
    >
      <PageContainer
        width={isDark || isWhite ? 'wide' : 'default'}
        className="pb-12 pt-16 sm:pb-14 sm:pt-20 lg:pt-24"
      >
        {/* 5-Column Multi-Group Link Directory */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">
          {UNIFIED_FOOTER_COLUMNS.map((column) => (
            <div key={column.id} className="space-y-9">
              {column.groups.map((group) => (
                <div key={group.heading} className="space-y-3.5">
                  <h2
                    className={cn(
                      'font-sans text-[13px] font-medium tracking-[-0.01em]',
                      headingClass
                    )}
                  >
                    {group.heading}
                  </h2>
                  <ul className="space-y-2.5">
                    {group.links.map((item) => {
                      const inPlanning = isRouteInPlanning(item.href);
                      if (inPlanning) {
                        return (
                          <li key={`${group.heading}-${item.href}-${item.label}`}>
                            <span
                              aria-disabled="true"
                              className={cn(
                                'inline-flex cursor-default flex-wrap items-baseline gap-x-1.5 font-sans text-sm leading-snug select-none',
                                isDark ? 'text-[#52525B]' : 'text-[#A1A1AA]'
                              )}
                            >
                              <span>{item.label}</span>
                              <span className="text-[11px]">· In Planning</span>
                            </span>
                          </li>
                        );
                      }

                      return (
                        <li key={`${group.heading}-${item.href}-${item.label}`}>
                          <Link
                            href={item.href}
                            className={cn(
                              'font-sans text-sm leading-snug transition-colors duration-150',
                              linkClass
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Brand, Third-Party Social SVGs, Copyright & Language Bar */}
        <div
          className={cn(
            'mt-16 flex flex-col gap-6 border-t pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between',
            dividerClass
          )}
        >
          <div className="flex flex-wrap items-center gap-6">
            <ChordWordmark href="/" tone={isDark ? 'light' : 'dark'} />
            <nav
              aria-label="Social channels"
              data-testid="footer-social-links"
              className="flex items-center gap-1"
            >
              {FOOTER_SOCIAL_LINKS.map((item) =>
                item.external ? (
                  <a
                    key={item.platform}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className={cn(
                      'inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150',
                      socialIconClass
                    )}
                  >
                    <SocialBrandIcon
                      platform={item.platform}
                      className="h-[17px] w-[17px]"
                    />
                  </a>
                ) : (
                  <Link
                    key={item.platform}
                    href={item.href}
                    aria-label={item.label}
                    className={cn(
                      'inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150',
                      socialIconClass
                    )}
                  >
                    <SocialBrandIcon
                      platform={item.platform}
                      className="h-[17px] w-[17px]"
                    />
                  </Link>
                )
              )}
            </nav>
          </div>

          <p className={cn('font-sans text-xs', subtleClass)}>
            CHORD AI © {new Date().getFullYear()}
          </p>

          <div
            className={cn(
              'inline-flex items-center gap-2 font-sans text-xs',
              subtleClass
            )}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>English · Global</span>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
