'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import {
  BUSINESS_ANNOUNCEMENT,
  HERO_CASE_CARDS,
} from '@/lib/businessData';
import { cn } from '@/lib/utils';

import kestrelImg from '../../src/assets/images/biz_hero_kestrel_eng_1798448685628.jpg';
import alderImg from '../../src/assets/images/biz_hero_alder_advisory_1798448684270.jpg';
import meridianImg from '../../src/assets/images/biz_hero_meridian_floor_1798448682712.jpg';
import heliosImg from '../../src/assets/images/biz_hero_helios_bio_1798448687513.jpg';
import vanguardImg from '../../src/assets/images/biz_hero_vanguard_mobility_1798448687440.jpg';
import cosmosRibbonImg from '../../src/assets/images/biz_latest_chord_suite_1798448684113.jpg';

const CASE_IMAGES: Record<string, StaticImageData> = {
  kestrel: kestrelImg,
  alder: alderImg,
  meridian: meridianImg,
  helios: heliosImg,
  vanguard: vanguardImg,
};

const START_MENU_ITEMS = [
  {
    label: 'Explore Thylas Workspace',
    description: 'Structured dialogue and living artifacts for enterprise teams',
    href: '/products/thylas',
  },
  {
    label: 'Build with GSC Protocol',
    description: 'Integrate addressable memory via our TypeScript quickstart',
    href: '/developers/quickstart',
  },
  {
    label: 'Private VPC & Custom Deployment',
    description: 'Dedicated infrastructure, SSO, and data residency controls',
    href: '/enterprise/deployment',
  },
] as const;

export function BusinessHeroSection() {
  const [activeCardId, setActiveCardId] = useState<string>('meridian');
  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!startMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setStartMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setStartMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [startMenuOpen]);

  const activeCard =
    HERO_CASE_CARDS.find((card) => card.id === activeCardId) ??
    HERO_CASE_CARDS[2];

  return (
    <section
      aria-label="CHORD AI Business hero"
      data-testid="business-hero"
      className="relative overflow-hidden bg-white pb-16 pt-4 text-[#0A0A0A] sm:pb-24 sm:pt-6"
    >
      {/* Slim Dark Cosmic Announcement Ribbon */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Link
          href={BUSINESS_ANNOUNCEMENT.href}
          data-testid="business-announcement-ribbon"
          className="group relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-xl bg-[#070B14] px-4 py-2.5 text-white transition-opacity duration-150 hover:opacity-95 sm:px-5"
        >
          <Image
            src={cosmosRibbonImg}
            alt=""
            fill
            sizes="(min-width: 1200px) 1200px, 100vw"
            referrerPolicy="no-referrer"
            className="pointer-events-none object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060913]/90 via-[#080D1B]/70 to-[#060913]/90"
          />

          <div className="relative z-10 flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px]">
            <span className="rounded bg-white px-1.5 py-0.5 font-sans text-[11px] font-semibold leading-none text-[#0A0A0A]">
              {BUSINESS_ANNOUNCEMENT.badgeText}
            </span>
            <span className="font-medium text-white">
              {BUSINESS_ANNOUNCEMENT.title}
            </span>
            <span className="hidden text-white/75 md:inline">
              {BUSINESS_ANNOUNCEMENT.subtitle}
            </span>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 font-sans text-xs font-medium text-white whitespace-nowrap shrink-0">
            <span>{BUSINESS_ANNOUNCEMENT.ctaLabel}</span>
            <ChevronRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>

      {/* Centered Editorial Display Statement & Dual CTA Pair */}
      <div className="mx-auto mt-14 max-w-4xl px-5 text-center sm:mt-20 sm:px-8">
        <h1 className="font-sans text-[clamp(2.35rem,5.2vw,4.15rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#0A0A0A] [text-wrap:balance]">
          <span className="inline-block rounded-2xl border border-[#E5E7EB] bg-white px-4 py-1 text-[#1FA3FF] shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-6">
            Frontier intelligence
          </span>
          <span className="mt-2 block">built for every workflow</span>
        </h1>

        <p className="mx-auto mt-5 max-w-[54ch] font-sans text-[15px] leading-[1.6] text-[#525252] sm:text-base">
          Bring verifiable human–agent workspaces, persistent shared context,
          and governed parallel orchestration to every team in your organization.
        </p>

        {/* Primary Dropdown CTA + Secondary Contact CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div ref={menuContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setStartMenuOpen((prev) => !prev)}
              aria-expanded={startMenuOpen}
              aria-haspopup="menu"
              data-testid="hero-start-building-btn"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0A0A0A] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#262626]"
            >
              <span>Start building</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  startMenuOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {startMenuOpen && (
              <div
                role="menu"
                data-testid="hero-start-menu"
                className="absolute left-1/2 top-full z-30 mt-2.5 w-[290px] -translate-x-1/2 rounded-2xl border border-[#E5E5E5] bg-white p-2 text-left shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
              >
                {START_MENU_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setStartMenuOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                  >
                    <p className="font-sans text-[13px] font-medium text-[#0A0A0A]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-sans text-xs leading-snug text-[#737373]">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/enterprise/contact"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#F3F4F6] px-6 py-2.5 font-sans text-sm font-medium text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5E7EB]"
          >
            Contact sales
          </Link>
        </div>
      </div>

      {/* 5-Card Fanned Tilted Enterprise Showcase */}
      <div className="mx-auto mt-14 max-w-[1440px] px-4 sm:mt-16 sm:px-6">
        {/* Desktop Fanned Composition */}
        <div
          data-testid="hero-fanned-deck"
          className="hidden items-end justify-center pt-4 lg:flex"
        >
          {HERO_CASE_CARDS.map((card, index) => {
            const isSelected = card.id === activeCard.id;
            const img = CASE_IMAGES[card.id];
            const zClass = isSelected
              ? 'z-30'
              : index === 2
                ? 'z-20'
                : index === 1 || index === 3
                  ? 'z-10'
                  : 'z-0';
            const overlapClass = index === 0 ? '' : '-ml-8 xl:-ml-6';
            const widthClass =
              index === 2
                ? 'w-[340px] xl:w-[400px]'
                : index === 1 || index === 3
                  ? 'w-[265px] xl:w-[300px]'
                  : 'w-[240px] xl:w-[270px]';
            const verticalOffsetClass =
              index === 2
                ? '-translate-y-4'
                : index === 1 || index === 3
                  ? 'translate-y-1'
                  : 'translate-y-5';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardId(card.id)}
                aria-pressed={isSelected}
                aria-label={`Inspect ${card.company} enterprise case study`}
                style={{
                  transform: `rotate(${isSelected ? 0 : card.tiltDeg}deg)`,
                }}
                className={cn(
                  'group relative cursor-pointer overflow-hidden rounded-[22px] border-4 border-white bg-[#111318] text-left shadow-[0_14px_34px_rgba(0,0,0,0.12)] transition-transform duration-200 ease-out hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FA3FF]',
                  zClass,
                  overlapClass,
                  widthClass,
                  verticalOffsetClass,
                  isSelected && 'ring-1 ring-[#0A0A0A]/15'
                )}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={img}
                    alt={`${card.company} enterprise workflow in ${card.sector}`}
                    fill
                    sizes="(min-width: 1280px) 400px, 300px"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Measured contrast scrim for crisp white company wordmark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/22 to-black/10"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                    <span className="font-sans text-xl font-semibold tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] xl:text-2xl">
                      {card.company}
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-medium text-white/85">
                    <span>{card.sector}</span>
                    <span className="font-mono tabular-nums">{card.metric}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Horizontal Scrollable Showcase */}
        <div className="flex gap-4 overflow-x-auto pb-2 lg:hidden">
          {HERO_CASE_CARDS.map((card) => {
            const isSelected = card.id === activeCard.id;
            const img = CASE_IMAGES[card.id];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardId(card.id)}
                aria-pressed={isSelected}
                aria-label={`Inspect ${card.company} enterprise case study`}
                className={cn(
                  'relative w-[275px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border bg-[#111318] text-left transition-all',
                  isSelected
                    ? 'border-[#0A0A0A] shadow-md'
                    : 'border-[#E5E5E5]'
                )}
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={img}
                    alt={`${card.company} enterprise workflow in ${card.sector}`}
                    fill
                    sizes="275px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
                    <span className="font-sans text-lg font-semibold tracking-[-0.02em] text-white">
                      {card.company}
                    </span>
                  </div>
                  <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-[11px] text-white/85">
                    <span>{card.sector}</span>
                    <span className="font-mono tabular-nums">{card.metric}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Case Study Quiet Editorial Readout Bar */}
        <div
          data-testid="hero-active-case-caption"
          className="mx-auto mt-8 flex max-w-[920px] flex-col items-center justify-between gap-3 border-t border-[#EAEAEA] pt-5 text-center sm:flex-row sm:text-left"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:justify-start sm:text-[13px]">
            <span className="font-semibold text-[#0A0A0A]">
              {activeCard.company}
            </span>
            <span aria-hidden="true" className="text-[#D4D4D4]">
              ·
            </span>
            <span className="text-[#525252]">{activeCard.headline}</span>
          </div>
          <Link
            href={activeCard.href}
            className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0A0A0A] whitespace-nowrap shrink-0 hover:text-[#1FA3FF]"
          >
            <span>Read case brief</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
