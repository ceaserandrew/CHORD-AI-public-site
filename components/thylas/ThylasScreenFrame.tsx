'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import {
  getThylasScreen,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
import { cn } from '@/lib/utils';

export interface ThylasScreenFrameProps {
  activeScreenId: ThylasScreenId;
  tabIds?: readonly ThylasScreenId[];
  onSelectTab?: (screenId: ThylasScreenId) => void;
  onExpand?: (
    screenId: ThylasScreenId,
    groupIds: readonly ThylasScreenId[],
    trigger: HTMLButtonElement | null
  ) => void;
  priority?: boolean;
  sizes?: string;
  className?: string;
  ariaTablistLabel?: string;
}

export function ThylasScreenFrame({
  activeScreenId,
  tabIds,
  onSelectTab,
  onExpand,
  priority = false,
  sizes = '(min-width: 1280px) 1120px, 100vw',
  className,
  ariaTablistLabel = 'Switch Thylas view',
}: ThylasScreenFrameProps) {
  const screen = getThylasScreen(activeScreenId);
  const groupIds = tabIds && tabIds.length > 0 ? tabIds : [activeScreenId];
  const hasTabs = Boolean(tabIds && tabIds.length > 1 && onSelectTab);

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B0B0D] shadow-[0_24px_70px_rgba(0,0,0,0.65)]',
        className
      )}
    >
      {/* Whisper-quiet top tab rail rendered ONLY when switching between multiple views */}
      {hasTabs && tabIds && onSelectTab && (
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] bg-[#0C0C0F] px-4 sm:px-5">
          <div
            role="tablist"
            aria-label={ariaTablistLabel}
            className="flex min-w-0 max-w-full items-center gap-5 overflow-x-auto"
          >
            {tabIds.map((id) => {
              const item = getThylasScreen(id);
              const selected = id === activeScreenId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectTab(id)}
                  className={cn(
                    'relative inline-flex h-11 items-center font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    selected
                      ? 'text-[#F5F5F4]'
                      : 'text-[#71717A] hover:text-[#D4D4D8]'
                  )}
                >
                  <span>{item.shortLabel}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-px bg-[#F5F5F4] transition-opacity duration-150',
                      selected ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {onExpand && (
            <button
              type="button"
              onClick={(event) =>
                onExpand(activeScreenId, groupIds, event.currentTarget)
              }
              aria-label={`Inspect ${screen.label} screenshot full screen`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#71717A] transition-colors duration-150 hover:text-[#F5F5F4]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* High-Resolution Native Cropped Thylas Screenshot */}
      <div className="relative bg-[#09090B]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full"
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes={sizes}
              priority={priority}
              referrerPolicy="no-referrer"
              className="block h-auto w-full select-none"
            />
          </motion.div>
        </AnimatePresence>

        {/* Quiet Corner Expand Affordance for single-screen frames without a header bar */}
        {!hasTabs && onExpand && (
          <button
            type="button"
            onClick={(event) =>
              onExpand(activeScreenId, groupIds, event.currentTarget)
            }
            aria-label={`Inspect ${screen.label} screenshot full screen`}
            className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.12] bg-black/70 text-[#A1A1AA] backdrop-blur-sm transition-colors duration-150 hover:border-white/25 hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
