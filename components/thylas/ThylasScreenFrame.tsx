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
  showCaption?: boolean;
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
  showCaption = true,
  className,
  ariaTablistLabel = 'Switch Thylas view',
}: ThylasScreenFrameProps) {
  const screen = getThylasScreen(activeScreenId);
  const groupIds = tabIds && tabIds.length > 0 ? tabIds : [activeScreenId];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/[0.11] bg-[#0D0D10] shadow-[0_24px_64px_rgba(0,0,0,0.65)]',
        className
      )}
    >
      {/* 1px Subtle Optical Specular Top Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Application Window Header Bar */}
      <div className="flex flex-col gap-2 border-b border-white/[0.08] bg-[#121216] px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {/* Restrained Monochrome Window Controls */}
          <span
            aria-hidden="true"
            className="hidden shrink-0 items-center gap-1.5 sm:inline-flex"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          </span>
          <p className="min-w-0 truncate font-mono text-[11px] text-[#9E9EA8]">
            {screen.windowTitle}
          </p>
        </div>

        <div className="flex w-full min-w-0 items-center justify-between gap-2 sm:w-auto sm:shrink-0 sm:justify-end">
          {tabIds && tabIds.length > 1 && onSelectTab && (
            <div
              role="tablist"
              aria-label={ariaTablistLabel}
              className="inline-flex min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#09090B] p-0.5"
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
                      'min-h-[30px] rounded-md px-2.5 py-1 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      selected
                        ? 'bg-[#F5F5F4] text-[#09090B]'
                        : 'text-[#9E9EA8] hover:text-[#F5F5F4]'
                    )}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          {onExpand && (
            <button
              type="button"
              onClick={(event) =>
                onExpand(activeScreenId, groupIds, event.currentTarget)
              }
              aria-label={`Inspect ${screen.label} screenshot full screen`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#0B0B0E] text-[#A1A1AA] transition-colors duration-150 hover:border-white/20 hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* High-Resolution Native Cropped Thylas Screenshot */}
      <div className="relative bg-[#0B0B0E]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen.id}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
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
      </div>

      {/* Optional Quiet Bottom Caption Bar */}
      {showCaption && (
        <div className="flex flex-col gap-2 border-t border-white/[0.07] bg-[#101014] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="font-sans text-xs leading-relaxed text-[#A1A1AA]">
            <span className="font-medium text-[#E4E4E7]">{screen.module}</span>
            <span className="mx-2 text-[#52525B]" aria-hidden="true">
              ·
            </span>
            <span>{screen.caption}</span>
          </p>
        </div>
      )}
    </div>
  );
}
