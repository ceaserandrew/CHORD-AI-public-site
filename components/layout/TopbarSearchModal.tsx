'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { isRouteInPlanning, searchSiteDirectory } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface TopbarSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TopbarSearchModal({ isOpen, onClose }: TopbarSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => searchSiteDirectory(query), [query]);

  const handleClose = () => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const navigateToResult = (href: string) => {
    handleClose();
    router.push(href);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
      return;
    }

    if (results.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results[selectedIndex] ?? results[0];
      if (target && !isRouteInPlanning(target.href)) {
        navigateToResult(target.href);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search CHORD AI"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/18 px-4 pt-[12vh] backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[600px] overflow-hidden rounded-lg border border-border-hairline bg-canvas shadow-[0_24px_60px_rgba(22,21,19,0.14)]"
          >
            <div className="flex items-center gap-3 border-b border-border-hairline px-5 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-ink-muted"
                aria-hidden="true"
              />
              <label htmlFor="chord-site-search" className="sr-only">
                Search CHORD AI sections and documentation
              </label>
              <input
                ref={inputRef}
                id="chord-site-search"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search Research, Thylas, GSC, WAM, Developers..."
                className="w-full bg-transparent text-[0.9375rem] text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto px-3 py-3">
              <p className="px-2.5 pb-2 text-xs text-ink-muted">
                {query.trim() ? 'Matching destinations' : 'Quick directory'}
              </p>

              {results.length === 0 ? (
                <div className="px-2.5 py-8 text-center text-sm text-ink-muted">
                  No matching destinations for &ldquo;{query.trim()}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Search results" className="space-y-0.5">
                  {results.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    const inPlanning = isRouteInPlanning(item.href);

                    if (inPlanning) {
                      return (
                        <li
                          key={item.id}
                          role="option"
                          aria-selected={false}
                          aria-disabled="true"
                        >
                          <div className="flex w-full cursor-default items-center justify-between gap-4 rounded-md px-2.5 py-2.5 text-left text-[#A1A1AA] select-none">
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2.5">
                                <span className="truncate text-sm font-medium text-[#A1A1AA]">
                                  {item.label}
                                </span>
                                <span className="shrink-0 text-xs text-[#B4B4BC]">
                                  {item.sectionLabel}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[#B4B4BC]">
                                {item.positioning}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs text-[#A1A1AA] whitespace-nowrap">
                              In Planning
                            </span>
                          </div>
                        </li>
                      );
                    }

                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => navigateToResult(item.href)}
                          className={cn(
                            'group flex w-full items-center justify-between gap-4 rounded-md px-2.5 py-2.5 text-left transition-colors duration-100',
                            isSelected
                              ? 'bg-surface-subtle text-ink'
                              : 'text-ink hover:bg-surface-subtle/70'
                          )}
                        >
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2.5">
                              <span className="truncate text-sm font-medium text-ink">
                                {item.label}
                              </span>
                              <span className="shrink-0 text-xs text-ink-muted">
                                {item.sectionLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-ink-secondary">
                              {item.positioning}
                            </p>
                          </div>
                          <ArrowRight
                            className={cn(
                              'h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150',
                              isSelected
                                ? 'translate-x-0.5 text-ink'
                                : 'opacity-50'
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
