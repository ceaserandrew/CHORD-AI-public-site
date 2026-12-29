'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import {
  NARRATIVE_ROUTE,
  TOPBAR_SECTIONS,
  isRouteInPlanning,
  isTopbarSectionActive,
  type TopbarSection,
} from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { ChordWordmark } from '@/components/brand/ChordWordmark';
import { useOptionalSharedNarrativeStage } from '@/components/intro/SharedNarrativeStageProvider';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const sharedStage = useOptionalSharedNarrativeStage();
  const [expandedId, setExpandedId] = useState<TopbarSection['id'] | null>(
    'products'
  );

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
          className="fixed inset-0 z-50 flex flex-col bg-canvas lg:hidden"
        >
          <div className="flex h-14 items-center justify-between border-b border-border-hairline px-5">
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
            className="flex flex-1 flex-col overflow-y-auto px-5 py-6"
          >
            <ul className="divide-y divide-border-hairline border-b border-border-hairline">
              {TOPBAR_SECTIONS.map((section) => {
                const isExpanded = expandedId === section.id;
                const isCurrent = isTopbarSectionActive(pathname, section);

                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : section.id)
                      }
                      className="flex min-h-[54px] w-full items-center justify-between py-3.5 text-left"
                    >
                      <span
                        className={cn(
                          'font-sans text-xl font-medium tracking-[-0.015em]',
                          isCurrent ? 'text-accent' : 'text-ink'
                        )}
                      >
                        {section.label}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-ink-muted transition-transform duration-200',
                          isExpanded ? 'rotate-180 text-ink' : ''
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="space-y-1 pb-5 pl-1">
                        {section.id === 'enterprise' && (
                          <li>
                            <Link
                              href="/enterprise"
                              onClick={onClose}
                              className="flex flex-col py-2 text-ink transition-colors hover:text-accent"
                            >
                              <span className="text-[0.9375rem] font-medium">
                                CHORD for Business
                              </span>
                              <span className="text-xs text-ink-muted">
                                Enterprise overview and workflow platform
                              </span>
                            </Link>
                          </li>
                        )}
                        {section.items.map((item) => {
                          const inPlanning = isRouteInPlanning(item.href);
                          if (inPlanning) {
                            return (
                              <li key={item.id}>
                                <div
                                  aria-disabled="true"
                                  className="flex cursor-default flex-col py-2 text-[#A1A1AA] select-none"
                                >
                                  <span className="flex items-baseline gap-2 text-[0.9375rem] font-medium">
                                    <span>{item.label}</span>
                                    <span className="text-xs font-normal">
                                      In Planning
                                    </span>
                                  </span>
                                  <span className="text-xs text-[#B4B4BC]">
                                    {item.positioning}
                                  </span>
                                </div>
                              </li>
                            );
                          }

                          return (
                            <li key={item.id}>
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="flex flex-col py-2 text-ink transition-colors hover:text-accent"
                              >
                                <span className="text-[0.9375rem] font-medium">
                                  {item.label}
                                </span>
                                <span className="text-xs text-ink-muted">
                                  {item.positioning}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-2">
              <Link
                href={NARRATIVE_ROUTE}
                onClick={(event) => {
                  onClose();
                  sharedStage?.navigateSeamlessly(NARRATIVE_ROUTE, event);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Enter the Narrative</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
