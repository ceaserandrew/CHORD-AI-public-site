'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, X } from 'lucide-react';
import { MAIN_NAV_ITEMS, isRouteActive } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-canvas md:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-border-hairline px-5">
            <ChordWordmark href="/" tone="dark" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-subtle"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8"
          >
            <ul className="divide-y divide-border-hairline border-b border-border-hairline">
              {MAIN_NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[56px] items-center justify-between py-4 font-serif text-2xl transition-colors',
                        active
                          ? 'text-accent font-medium'
                          : 'text-ink hover:text-accent'
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="font-sans text-xs text-ink-muted">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 border-t border-border-hairline pt-6">
              <Link
                href="/?replay=1"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Replay Intro</span>
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
