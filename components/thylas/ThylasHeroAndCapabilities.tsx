'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import {
  HERO_PREVIEW_TABS,
  THYLAS_CORE_CAPABILITIES,
  THYLAS_ECOSYSTEM_CONNECTORS,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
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

  return (
    <>
      {/* Section 2: Asymmetric Two-Column Hero (40% Text / 60% Floating Product Centerpiece) */}
      <section
        aria-labelledby="thylas-hero-heading"
        data-testid="thylas-hero-section"
        className="relative overflow-x-clip border-b border-white/[0.08] bg-[#070709] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
      >
        <PageContainer width="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Left Column — Narrow Focused Narrative Block */}
            <div className="max-w-[460px] lg:col-span-5">
              <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#E07850]">
                Thylas · Structured Agent Workspace
              </p>

              <h1
                id="thylas-hero-heading"
                className="mt-4 font-serif text-[clamp(2.5rem,4.3vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#F5F5F4] [text-wrap:balance]"
              >
                Where research, coworkers, and memory hold together.
              </h1>

              <p className="mt-6 font-sans text-[1.03125rem] leading-[1.68] text-[#A1A1AA]">
                Thylas brings threads, spatial evidence whiteboards, reading
                notes, background runs, and GSC-governed coworkers into one
                calm, inspectable workspace.
              </p>

              {/* Two Horizontally Aligned CTA Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#capabilities"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F5F5F4] px-6 py-2.5 font-sans text-sm font-medium text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
                >
                  <span>Explore the workspace</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href="/products/gsc"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.02] px-6 py-2.5 font-sans text-sm font-medium text-[#E4E4E7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>GSC architecture</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-7 font-sans text-xs text-[#71717A]">
                Built inside CHORD AI · Native GSC MemTX staging · Multi-workspace continuity
              </p>
            </div>

            {/* Right Column — Dominant Floating Product Preview over Subtle Dot-Matrix Spatial Field */}
            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(rgba(255,255,255,0.11)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_78%_74%_at_50%_50%,#000_55%,transparent_100%)] sm:-inset-7"
              />
              <div className="relative transition-transform duration-300 ease-out lg:[transform:perspective(1600px)_rotateY(-2.5deg)_rotateX(1deg)] lg:hover:[transform:perspective(1600px)_rotateY(-0.5deg)_rotateX(0deg)]">
                <ThylasScreenFrame
                  activeScreenId={heroTab}
                  tabIds={HERO_PREVIEW_TABS}
                  onSelectTab={setHeroTab}
                  onExpand={onExpandScreen}
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  showCaption={false}
                  ariaTablistLabel="Switch hero Thylas preview"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 3: Native Connectors & Protocols Ecosystem Strip */}
      <section
        aria-label="Native connectors and protocols"
        data-testid="thylas-ecosystem-strip"
        className="border-b border-white/[0.07] bg-[#09090C] py-12 sm:py-14"
      >
        <PageContainer width="wide">
          <p className="text-center font-sans text-xs tracking-[0.02em] text-[#7E7E8A]">
            Connects natively with your research stack, knowledge vaults, and CHORD protocols
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 sm:gap-x-12">
            {THYLAS_ECOSYSTEM_CONNECTORS.map((connector) => (
              <li
                key={connector.id}
                className="flex items-baseline gap-2 text-[#B4B4BE] transition-colors duration-150 hover:text-[#F5F5F4]"
              >
                <span className="font-sans text-[0.9375rem] font-medium tracking-[-0.015em]">
                  {connector.name}
                </span>
                <span className="font-mono text-[11px] text-[#63636E]">
                  {connector.category}
                </span>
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
        className="scroll-mt-20 border-b border-white/[0.08] bg-[#070709] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[660px]">
            <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
              Core Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.1] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              A real working environment, not a disposable chat box.
            </h2>
            <p className="mt-4 font-sans text-base leading-[1.68] text-[#A1A1AA]">
              Every capability below is anchored in Thylas’s actual dark
              interface—switch tabs inside each window or expand any screen to
              inspect it full size.
            </p>
          </div>

          <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
            {THYLAS_CORE_CAPABILITIES.map((cap) => {
              const activeScreenId =
                capabilityTabs[cap.id] ?? cap.defaultScreenId;
              return (
                <article
                  key={cap.id}
                  data-testid={`capability-block-${cap.id}`}
                  className="border-t border-white/[0.08] pt-12 sm:pt-14"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs text-[#8E8E98] tabular-nums">
                        {cap.index} · {cap.eyebrow}
                      </p>
                      <h3 className="mt-3 font-serif text-[clamp(1.625rem,2.6vw,2.25rem)] font-normal leading-[1.16] tracking-[-0.022em] text-[#F5F5F4] [text-wrap:balance]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="font-sans text-[0.9375rem] leading-[1.7] text-[#A1A1AA] lg:col-span-5">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-9">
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
