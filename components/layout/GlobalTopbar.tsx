'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import {
  MIDDLE_NAV_ITEMS,
  PRIMARY_NAV_ACTION,
  isRouteActive,
} from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { PageContainer } from './PageContainer';
import { MobileNavigation } from './MobileNavigation';

export function GlobalTopbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCollaborateActive = isRouteActive(pathname, PRIMARY_NAV_ACTION.href);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-border-hairline bg-canvas/90 backdrop-blur-md">
        <PageContainer className="flex h-full items-center justify-between gap-8">
          {/* Left section — CHORD AI wordmark */}
          <ChordWordmark href="/" tone="dark" />

          {/* Middle section — Research, Products, Organization, About */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full md:flex items-center gap-8"
          >
            {MIDDLE_NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex h-full items-center text-[0.9375rem] whitespace-nowrap shrink-0 transition-colors duration-150',
                    active
                      ? 'font-medium text-ink'
                      : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[1.5px] bg-ink transition-opacity duration-200',
                      active ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right section — Primary action (Collaborate) & mobile menu trigger */}
          <div className="flex items-center shrink-0">
            <Link
              href={PRIMARY_NAV_ACTION.href}
              aria-current={isCollaborateActive ? 'page' : undefined}
              className={cn(
                'hidden md:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                isCollaborateActive
                  ? 'bg-accent text-canvas'
                  : 'bg-ink text-canvas hover:bg-accent'
              )}
            >
              {PRIMARY_NAV_ACTION.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-subtle md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </PageContainer>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
