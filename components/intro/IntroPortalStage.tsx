'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import type { IntroActDetail } from '@/lib/intro/actsConfig';
import {
  PORTAL_COPY,
  PORTAL_LIVE_DESTINATIONS,
  PORTAL_UPCOMING_SURFACES,
} from '@/lib/intro/portalData';
import { cn } from '@/lib/utils';
import { SceneBioBrief } from './SceneBioBrief';

interface IntroPortalStageProps {
  act: IntroActDetail;
  tone: 'light' | 'dark';
  reducedMotion: boolean;
  bioOpen: boolean;
  onBioOpenChange: (open: boolean) => void;
  onEnterHome?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onReplayNarrative: () => void;
}

/**
 * Redesigned Act 12 ("Just Dive into IT.") Editorial Portal.
 * Mirrors the minimalist architectural language of CHORD AI's flagship pages
 * (Home Manifesto, Thylas, GSC, Business, and Careers):
 * - Warm archival #FAF9F6 gallery surface with 1px structural hairlines
 * - Source Serif 4 monumental display title + italic coda
 * - Crisp 2x2 flagship destination grid for live routes
 * - Quiet muted "In Planning" strip for upcoming surfaces (zero pill boxes)
 */
export function IntroPortalStage({
  act,
  tone,
  reducedMotion,
  bioOpen,
  onBioOpenChange,
  onEnterHome,
  onReplayNarrative,
}: IntroPortalStageProps) {
  return (
    <div
      data-testid="intro-portal-stage"
      className="pointer-events-auto mx-auto w-full max-w-[1080px] text-left"
    >
      {/* Top Editorial Header Band — Asymmetric 12-Column Lockup */}
      <div className="grid grid-cols-1 gap-6 border-b border-[#E6E5E0] pb-7 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-8">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#6E6E73] tabular-nums">
            {PORTAL_COPY.eyebrow}
          </p>

          <div className="mt-3">
            <SceneBioBrief
              actIndex={act.index}
              title={act.referenceSlogan}
              bioTag={act.bioTag}
              bioBrief={act.bioBrief}
              tone={tone}
              reducedMotion={reducedMotion}
              variant="editorial"
              onOpenChange={onBioOpenChange}
            />
          </div>

          <p
            className={cn(
              'mt-4 max-w-[54ch] font-sans text-sm leading-[1.68] text-[#4A4A50] transition-opacity duration-200 sm:text-[0.9375rem]',
              bioOpen ? 'opacity-20 md:opacity-100' : 'opacity-100'
            )}
          >
            {PORTAL_COPY.lead}
          </p>
        </div>

        {/* Primary & Secondary Actions */}
        <div
          className={cn(
            'flex flex-wrap items-center gap-3 transition-opacity duration-200 lg:col-span-4 lg:justify-end',
            bioOpen ? 'opacity-20 md:opacity-100' : 'opacity-100'
          )}
        >
          <Link
            href="/"
            onClick={onEnterHome}
            data-testid="portal-enter-home"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
          >
            <span>{PORTAL_COPY.primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={onReplayNarrative}
            data-testid="portal-replay-narrative"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#DCDCD7] bg-white px-4 py-2.5 font-sans text-xs font-medium text-[#4A4A50] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0D0D]/35 hover:text-[#0D0D0D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{PORTAL_COPY.replayCtaLabel}</span>
          </button>
        </div>
      </div>

      {/* Middle Band — 2x2 Flagship Live Destinations Grid */}
      <nav
        aria-label="Enter CHORD AI live surfaces"
        className={cn(
          'mt-7 transition-opacity duration-200',
          bioOpen ? 'opacity-20 md:opacity-100' : 'opacity-100'
        )}
      >
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-sans text-xs font-medium text-[#6E6E73]">
            Available now
          </h2>
          <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
            {String(PORTAL_LIVE_DESTINATIONS.length).padStart(2, '0')} live surfaces
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:gap-4">
          {PORTAL_LIVE_DESTINATIONS.map((item, idx) => {
            const isFeaturedLead =
              PORTAL_LIVE_DESTINATIONS.length % 2 === 1 && idx === 0;
            return (
              <li
                key={item.id}
                className={isFeaturedLead ? 'sm:col-span-2' : undefined}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'group flex h-full flex-col justify-between rounded-[16px] border border-[#E6E5E0] bg-white transition-all duration-150 hover:border-[#0D0D0D]/30 hover:shadow-[0_6px_24px_rgba(13,13,13,0.04)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]',
                    isFeaturedLead
                      ? 'px-5 py-4 sm:flex-row sm:items-center sm:gap-8 sm:px-6 sm:py-4.5'
                      : 'p-5 sm:p-6'
                  )}
                >
                  <div className={isFeaturedLead ? 'sm:flex sm:flex-1 sm:items-baseline sm:justify-between sm:gap-8' : undefined}>
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                          <span>{item.index}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-sans text-xs text-[#6E6E73]">
                            {item.category}
                          </span>
                        </div>
                        {!isFeaturedLead && (
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D0D0D]"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <h3
                        className={cn(
                          'font-serif font-normal leading-[1.16] tracking-[-0.02em] text-[#0D0D0D]',
                          isFeaturedLead
                            ? 'mt-1.5 text-[1.375rem] sm:text-[1.5rem]'
                            : 'mt-3 text-[1.45rem] sm:text-[1.625rem]'
                        )}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <p
                      className={cn(
                        'font-sans text-[0.8125rem] leading-[1.6] text-[#5C5C62] sm:text-sm',
                        isFeaturedLead ? 'mt-1.5 sm:mt-0 sm:max-w-[44ch]' : 'mt-2'
                      )}
                    >
                      {item.description}
                    </p>
                  </div>

                  {isFeaturedLead && (
                    <ArrowUpRight
                      className="mt-3 h-4 w-4 shrink-0 text-[#6E6E73] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D0D0D] sm:mt-0"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Hairline Band — Upcoming In Planning Strip + Signature Coda */}
      <div
        className={cn(
          'mt-7 border-t border-[#E6E5E0] pt-5 transition-opacity duration-200',
          bioOpen ? 'opacity-20 md:opacity-100' : 'opacity-100'
        )}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-sans text-xs font-medium text-[#6E6E73]">
              In Planning
            </span>
            <ul
              aria-label="Upcoming CHORD AI surfaces in planning"
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5"
            >
              {PORTAL_UPCOMING_SURFACES.map((surface) => (
                <li
                  key={surface.id}
                  className="cursor-default select-none font-sans text-xs text-[#9A9AA2]"
                >
                  <span className="font-medium text-[#8C8C94]">
                    {surface.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-serif text-sm italic text-[#2C2C30]">
              {PORTAL_COPY.coda}
            </span>
            <span
              aria-hidden="true"
              className="hidden text-[#CFCFD6] sm:inline"
            >
              ·
            </span>
            <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              {PORTAL_COPY.signatureAuthor} · {PORTAL_COPY.signatureDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
