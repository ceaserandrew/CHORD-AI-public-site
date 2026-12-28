'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  GSC_ACCESS_PATHWAYS,
  GSC_CHAPTERS,
  GSC_PROTOCOL_GUARANTEES,
  GSC_STACK_LAYERS,
} from '@/lib/gscData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { GscAmnesiaComparison } from './GscAmnesiaComparison';
import { GscProtocolLab } from './GscProtocolLab';
import { GscSdkInspector } from './GscSdkInspector';

import opticalPrismImg from '../../src/assets/images/gsc_optical_prism_strata_1798439145595.jpg';

export function GscShowcaseShell() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    GSC_CHAPTERS[0].id
  );

  useEffect(() => {
    const sections = GSC_CHAPTERS.map((ch) =>
      document.getElementById(ch.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: 0.05 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const target = document.getElementById(chapterId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-black text-[#F5F5F4]">
      {/* Mobile / Tablet Sticky Horizontal Chapter Rail */}
      <nav
        aria-label="GSC chapters"
        className="sticky top-14 z-30 border-y border-white/[0.08] bg-black/92 backdrop-blur-md lg:hidden"
      >
        <div className="flex items-center gap-6 overflow-x-auto px-5 py-3">
          {GSC_CHAPTERS.map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id)}
                className={cn(
                  'cursor-pointer font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  isActive
                    ? 'text-[#F5F5F4]'
                    : 'text-[#7A7A85] hover:text-[#D4D4D8]'
                )}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
      </nav>

      <PageContainer width="wide" className="pb-32 pt-12 sm:pb-44 sm:pt-20">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-20">
          {/* Desktop Left Sticky Editorial Chapter Rail */}
          <aside
            aria-label="GSC sections"
            data-testid="gsc-chapter-rail"
            className="hidden lg:sticky lg:top-28 lg:block lg:w-[216px] lg:shrink-0"
          >
            <ul className="border-l border-white/[0.08]">
              {GSC_CHAPTERS.map((ch, idx) => {
                const isActive = activeChapterId === ch.id;
                const chapterNum = String(idx + 1).padStart(2, '0');
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(ch.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'group -ml-px flex w-full cursor-pointer items-baseline gap-3 border-l py-2.5 pl-4 text-left font-sans text-[13px] leading-snug transition-colors duration-150',
                        isActive
                          ? 'border-[#5EEAD4] font-medium text-[#F5F5F4]'
                          : 'border-transparent text-[#7A7A85] hover:border-white/30 hover:text-[#D4D4D8]'
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-[11px] tabular-nums transition-colors',
                          isActive
                            ? 'text-[#5EEAD4]'
                            : 'text-[#52525B] group-hover:text-[#7A7A85]'
                        )}
                      >
                        {chapterNum}
                      </span>
                      <span>{ch.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Main Right Curatorial Column */}
          <div className="min-w-0 flex-1 max-w-[920px] space-y-32 sm:space-y-44">
            {/* Chapter 01 · The Amnesia Tax */}
            <section
              id="amnesia-tax"
              data-testid="chapter-amnesia-tax"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                01 · The Amnesia Tax
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[0].heading}
              </h2>

              <div className="mt-7 max-w-[58ch] space-y-5 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Modern intelligence is remarkably articulate inside a single
                  sitting and startlingly fragile across weeks. Every time a
                  team starts a fresh session, hard-won constraints dissolve
                  into raw chat transcripts—forcing humans and agents to replay
                  tens of thousands of redundant tokens while contradictions
                  silently accumulate.
                </p>
                <p>
                  Global Shared Context replaces fragile prompt replay with a
                  compact, addressable memory graph. Scrub the session horizon
                  below to compare linear prompt bloat against surgical GSC
                  hydration.
                </p>
              </div>

              <div className="mt-10">
                <GscAmnesiaComparison />
              </div>
            </section>

            {/* Chapter 02 · Interactive GSC Protocol Laboratory */}
            <section
              id="protocol-lab"
              data-testid="chapter-protocol-lab"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                02 · Protocol Laboratory
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[1].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                GSC is not a hidden vector store—it is a legible, versioned
                substrate shared by people and autonomous coworkers alike.
                Explore all three protocol dimensions directly inside the
                laboratory below.
              </p>

              <div className="mt-10">
                <GscProtocolLab />
              </div>
            </section>

            {/* Chapter 03 · Optical Anatomy & Protocol Guarantees */}
            <section
              id="optical-anatomy"
              data-testid="chapter-optical-anatomy"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                03 · Optical Anatomy
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[2].heading}
              </h2>

              <figure className="mt-10">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#050507] ring-1 ring-inset ring-white/[0.05]">
                  <Image
                    src={opticalPrismImg}
                    alt="Three precision-cut smoked obsidian glass optical prisms stacked in terraced alignment on matte volcanic slate, catching razor-thin silver-ice and opal-emerald refractions"
                    fill
                    sizes="(min-width: 1024px) 920px, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
                  />
                </div>
                <figcaption className="mt-3.5 font-serif text-[0.875rem] italic text-[#8A8A94]">
                  Fig. 01 — Terraced optical strata representing Session,
                  Project, and Organization memory tiers bound by deterministic
                  gsc:// URIs.
                </figcaption>
              </figure>

              <div className="mt-11 max-w-[58ch] space-y-6 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Long-horizon memory fails whenever storage is opaque. If an
                  agent cannot cite why it believes a constraint holds—or if a
                  human cannot inspect and supersede an outdated assumption in
                  seconds—autonomy turns brittle.
                </p>
                <p>
                  GSC enforces three structural guarantees at the protocol
                  layer, ensuring memory compounds cleanly across teams,
                  models, and months of continuous inquiry.
                </p>
              </div>

              <div className="mt-11 divide-y divide-white/[0.09] border-y border-white/[0.1]">
                {GSC_PROTOCOL_GUARANTEES.map((g) => (
                  <div
                    key={g.index}
                    className="grid grid-cols-1 gap-5 py-9 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="sm:col-span-4 sm:pr-4">
                      <span className="font-mono text-xs tabular-nums text-[#5EEAD4]">
                        {g.index}
                      </span>
                      <h3 className="mt-2 font-serif text-[1.22rem] font-normal leading-snug text-[#F5F5F4]">
                        {g.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-8">
                      <p className="font-serif text-[1.03rem] leading-[1.74] text-[#C8C8CE]">
                        {g.description}
                      </p>
                      <p className="mt-3 font-mono text-xs tracking-[0.01em] text-[#7A7A85]">
                        {g.proofLine}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 04 · Typed SDK & Developer Primitives */}
            <section
              id="typed-sdk"
              data-testid="chapter-typed-sdk"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                04 · Typed SDK
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[3].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Integrate Global Shared Context into any agent loop or
                collaborative workspace with three composable primitives:
                deterministic hydration, non-destructive diff proposals, and
                real-time revision streams.
              </p>

              <div className="mt-10">
                <GscSdkInspector />
              </div>
            </section>

            {/* Chapter 05 · The CHORD Stack & Access Pathways */}
            <section
              id="chord-stack"
              data-testid="chapter-chord-stack"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                05 · CHORD Stack
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[4].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Inside CHORD AI, GSC forms the enduring memory spine connecting
                Rym’s compute substrate, WAM’s parallel agent orchestration,
                and Thylas’s structured human–agent workspace.
              </p>

              {/* Hairline-Ruled 4-Layer Architecture Stack */}
              <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.1]">
                {GSC_STACK_LAYERS.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={cn(
                      'group grid grid-cols-1 gap-3 py-6 transition-colors duration-150 sm:grid-cols-12 sm:items-baseline',
                      item.highlight
                        ? 'bg-[#5EEAD4]/[0.045] px-4 -mx-4 rounded-lg'
                        : 'hover:bg-white/[0.02]'
                    )}
                  >
                    <span
                      className={cn(
                        'font-mono text-xs tabular-nums sm:col-span-4',
                        item.highlight ? 'text-[#5EEAD4]' : 'text-[#7A7A85]'
                      )}
                    >
                      {item.layer}
                    </span>
                    <span className="font-serif text-[1.24rem] font-normal text-[#F5F5F4] sm:col-span-2">
                      {item.name}
                    </span>
                    <span className="font-serif text-[0.98rem] leading-[1.6] text-[#A1A1AA] sm:col-span-5">
                      {item.role}
                    </span>
                    <span className="inline-flex items-center justify-start sm:justify-end sm:col-span-1">
                      <ArrowRight
                        className={cn(
                          'h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5',
                          item.highlight ? 'text-[#5EEAD4]' : 'text-[#7A7A85]'
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>

              {/* De-Boxed Hairline-Ruled Access Triptych */}
              <div className="mt-12 grid grid-cols-1 border-y border-white/[0.1] divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
                {GSC_ACCESS_PATHWAYS.map((pathway, idx) => (
                  <Link
                    key={pathway.id}
                    href={pathway.href}
                    className={cn(
                      'group flex flex-col justify-between py-8 transition-colors duration-200 hover:bg-white/[0.025]',
                      idx === 0
                        ? 'md:pr-8'
                        : idx === 1
                          ? 'md:px-8'
                          : 'md:pl-8'
                    )}
                  >
                    <div>
                      <p className="font-sans text-xs text-[#7A7A85]">
                        {pathway.kicker}
                      </p>
                      <h3 className="mt-3 font-serif text-[1.35rem] font-normal leading-snug text-[#F5F5F4]">
                        {pathway.title}
                      </h3>
                      <p className="mt-3.5 font-serif text-[0.98rem] leading-[1.68] text-[#A1A1AA]">
                        {pathway.description}
                      </p>
                    </div>

                    <span className="mt-8 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#F5F5F4]">
                      <span>{pathway.ctaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>

              {/* Sibling Products Navigation Row */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-2 text-sm">
                <span className="font-sans text-xs text-[#7A7A85]">
                  Continue exploring Products
                </span>
                <div className="flex flex-wrap items-center gap-7">
                  <Link
                    href="/products/thylas"
                    className="font-sans text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    Thylas →
                  </Link>
                  <Link
                    href="/products/wam"
                    className="font-sans text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    WAM →
                  </Link>
                  <Link
                    href="/products/ecosystem"
                    className="font-sans text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    CHORD Ecosystem →
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
