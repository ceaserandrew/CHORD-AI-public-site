'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Maximize2 } from 'lucide-react';
import {
  HERO_PREVIEW_TABS,
  THYLAS_CORE_CAPABILITIES,
  THYLAS_ECOSYSTEM_CONNECTORS,
  getThylasScreen,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
import { getThylasWebAppUrl } from '@/lib/thylasDownloadData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { ThylasScreenFrame } from './ThylasScreenFrame';

interface ThylasHeroAndCapabilitiesProps {
  onExpandScreen: (
    screenId: ThylasScreenId,
    groupIds: readonly ThylasScreenId[],
    trigger: HTMLButtonElement | null
  ) => void;
}

export function ThylasHeroAndCapabilities({
  onExpandScreen,
}: ThylasHeroAndCapabilitiesProps) {
  const [heroTab, setHeroTab] = useState<ThylasScreenId>('overview');
  const [capabilityTabs, setCapabilityTabs] = useState<
    Record<string, ThylasScreenId>
  >(() =>
    Object.fromEntries(
      THYLAS_CORE_CAPABILITIES.map((cap) => [cap.id, cap.defaultScreenId])
    )
  );

  const heroScreen = getThylasScreen(heroTab);

  return (
    <>
      {/* Section 2: Serene Pitch-Black Editorial Hero + Sweeping Tilted Product Canvas */}
      <section
        aria-labelledby="thylas-hero-heading"
        data-testid="thylas-hero-section"
        className="relative overflow-hidden border-b border-white/[0.07] bg-[#050506] pt-14 sm:pt-20 lg:pt-[72px]"
      >
        {/* Full-bleed Ultra-Fine Dot-Matrix Field Fading Into Obsidian Black */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_78%_68%_at_30%_22%,#000_18%,transparent_86%)]"
        />

        {/* Upper-Left Minimal Headline & Two Calm Pill Actions */}
        <PageContainer width="wide" className="relative z-10">
          <div className="max-w-[860px]">
            <h1
              id="thylas-hero-heading"
              className="font-sans text-[clamp(1.875rem,3vw,2.75rem)] font-normal leading-[1.22] tracking-[-0.03em] text-[#F5F5F4]"
            >
              Thylas is a structured AI workspace
              <br className="hidden sm:inline" />{' '}
              for long-horizon research and synthesis
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products/thylas/download"
                data-testid="thylas-hero-download-cta"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#ECECEB] px-5 font-sans text-sm font-medium text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Desktop</span>
              </Link>

              <a
                href={getThylasWebAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="thylas-hero-webapp-cta"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-5 font-sans text-sm font-medium text-[#E4E4E7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/[0.22] hover:bg-white/[0.11] hover:text-white"
              >
                <span>Use Web App</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#capabilities"
                className="inline-flex h-10 items-center justify-center px-3 font-sans text-sm font-medium text-[#8E8E98] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F4]"
              >
                Explore workspace
              </a>
            </div>
          </div>
        </PageContainer>

        {/* Sweeping Tilted Product Showcase Emerging Across Lower Viewport */}
        <div className="relative mx-auto mt-10 max-w-[1440px] overflow-hidden px-4 sm:mt-14 sm:px-8 lg:mt-6 lg:h-[500px] lg:px-10">
          <div className="relative mx-auto w-full lg:w-[102%] lg:origin-top-left lg:translate-x-2 lg:translate-y-10 lg:-rotate-[6deg]">
            <div className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B0D] shadow-[0_36px_110px_rgba(0,0,0,0.92)]">
              {/* Ultra-Minimal macOS Window Bezel — Zero Text Chrome Noise */}
              <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] bg-[#0E0E11] px-4">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80"
                />
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80"
                />
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80"
                />
              </div>

              <div className="relative bg-[#09090B]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={heroScreen.id}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full"
                  >
                    <Image
                      src={heroScreen.src}
                      alt={heroScreen.alt}
                      width={heroScreen.width}
                      height={heroScreen.height}
                      priority
                      sizes="(min-width: 1280px) 1380px, 100vw"
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full select-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Cinematic Edge Vignette Scrims Blending Window Seamlessly Into #050506 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#050506] via-[#050506]/78 to-transparent sm:h-44 lg:h-52"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-44 bg-gradient-to-l from-[#050506] via-[#050506]/55 to-transparent lg:block"
          />
        </div>

        {/* Quiet Inline View Switcher Settled Cleanly at Base of Hero */}
        <PageContainer
          width="wide"
          className="relative z-20 flex items-center justify-between gap-4 py-5"
        >
          <div
            role="tablist"
            aria-label="Switch hero Thylas preview"
            className="flex min-w-0 max-w-full items-center gap-6 overflow-x-auto"
          >
            {HERO_PREVIEW_TABS.map((id) => {
              const item = getThylasScreen(id);
              const selected = id === heroTab;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setHeroTab(id)}
                  className={cn(
                    'relative inline-flex h-8 items-center font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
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

          <button
            type="button"
            onClick={(event) =>
              onExpandScreen(heroTab, HERO_PREVIEW_TABS, event.currentTarget)
            }
            aria-label={`Inspect ${heroScreen.label} screenshot full screen`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 font-sans text-xs text-[#71717A] whitespace-nowrap transition-colors duration-150 hover:text-[#F5F5F4]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Inspect</span>
          </button>
        </PageContainer>
      </section>

      {/* Section 3: Quiet Monochrome Native Connectors Strip */}
      <section
        aria-label="Native connectors"
        data-testid="thylas-ecosystem-strip"
        className="border-b border-white/[0.07] bg-[#050506] py-12 sm:py-14"
      >
        <PageContainer width="wide">
          <p className="text-center font-sans text-xs text-[#6E6E78]">
            Connects directly with your documents, repositories, and knowledge vaults
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:gap-x-12">
            {THYLAS_ECOSYSTEM_CONNECTORS.map((connector) => (
              <li
                key={connector.id}
                className="font-sans text-sm font-medium tracking-[-0.01em] text-[#8E8E98] transition-colors duration-150 hover:text-[#E4E4E7]"
              >
                {connector.name}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* Section 4: Core Product Capabilities (3 Vertically Stacked Full-Width Demonstrations) */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        data-testid="thylas-capabilities-section"
        className="scroll-mt-20 border-b border-white/[0.07] bg-[#050506] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[620px]">
            <h2
              id="capabilities-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.625rem)] font-normal leading-[1.16] tracking-[-0.03em] text-[#F5F5F4] [text-wrap:balance]"
            >
              A real working environment, not a disposable chat box.
            </h2>
            <p className="mt-4 font-sans text-base leading-[1.68] text-[#8A8A93]">
              Every surface below comes directly from Thylas—switch views or
              open any screen full size.
            </p>
          </div>

          <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28">
            {THYLAS_CORE_CAPABILITIES.map((cap) => {
              const activeScreenId =
                capabilityTabs[cap.id] ?? cap.defaultScreenId;
              return (
                <article
                  key={cap.id}
                  data-testid={`capability-block-${cap.id}`}
                  className="border-t border-white/[0.07] pt-12"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs text-[#6E6E78] tabular-nums">
                        {cap.index} · {cap.eyebrow}
                      </p>
                      <h3 className="mt-2.5 font-sans text-[clamp(1.375rem,2.2vw,1.875rem)] font-normal leading-[1.22] tracking-[-0.024em] text-[#F5F5F4] [text-wrap:balance]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="font-sans text-sm leading-[1.7] text-[#8A8A93] lg:col-span-5">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <ThylasScreenFrame
                      activeScreenId={activeScreenId}
                      tabIds={cap.screenIds}
                      onSelectTab={(nextId) =>
                        setCapabilityTabs((prev) => ({
                          ...prev,
                          [cap.id]: nextId,
                        }))
                      }
                      onExpand={onExpandScreen}
                      sizes="(min-width: 1280px) 1240px, 100vw"
                      ariaTablistLabel={`Switch ${cap.eyebrow} screens`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>
    </>
  );
}
