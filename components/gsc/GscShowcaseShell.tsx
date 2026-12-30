'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import {
  GSC_ACCESS_PATHWAYS,
  GSC_CHAPTERS,
  GSC_CONTEXT_SHEET_MODES,
  GSC_EDITORIAL_QUOTES,
  GSC_PROTOCOL_GUARANTEES,
  GSC_SCOPE_TIERS,
  getGscScreenshotSlot,
  type GscContextSheetModeId,
} from '@/lib/gscData';
import type { GscStrataTier } from '@/lib/gscStrata';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { GscAmnesiaComparison } from './GscAmnesiaComparison';
import { GscWorkbenchDemo } from './GscWorkbenchDemo';
import { GscProtocolLab } from './GscProtocolLab';
import { GscSdkInspector } from './GscSdkInspector';
import { GscMediaSlot } from './GscMediaSlot';

export function GscShowcaseShell() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    GSC_CHAPTERS[0].id
  );
  const [sheetMode, setSheetMode] = useState<GscContextSheetModeId>('graph');
  const [strataTierId, setStrataTierId] = useState<GscStrataTier>('project');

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

  const currentSheet =
    GSC_CONTEXT_SHEET_MODES.find((m) => m.id === sheetMode) ??
    GSC_CONTEXT_SHEET_MODES[0];

  const currentStrata =
    GSC_SCOPE_TIERS.find((s) => s.id === strataTierId) ?? GSC_SCOPE_TIERS[1];

  const scrollToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const target = document.getElementById(chapterId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const slotGraph = getGscScreenshotSlot('graph-inspector');
  const slotDiff = getGscScreenshotSlot('revision-diff');
  const slotTrace = getGscScreenshotSlot('runtime-trace');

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
                          ? 'border-[#F5F5F4] font-medium text-[#F5F5F4]'
                          : 'border-transparent text-[#7A7A85] hover:border-white/30 hover:text-[#D4D4D8]'
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-[11px] tabular-nums transition-colors',
                          isActive
                            ? 'text-[#A1A1AA]'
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
            {/* Chapter 01: Addressable Memory & Amnesia Tax */}
            <section
              id="memory"
              data-testid="chapter-memory"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                01 · Addressable Memory
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[0].heading}
              </h2>

              {/* Sculpted Obsidian-Glass GSC Addressable Context Sheet */}
              <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(125,211,252,0.045),transparent_70%)] p-6 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#7DD3FC]">
                      {currentSheet.artifactPath}
                    </p>
                    <p className="mt-1.5 font-sans text-xs text-[#7A7A85]">
                      {currentSheet.updatedMeta}
                    </p>
                  </div>

                  {/* Interactive Context Sheet Mode Tabs */}
                  <div
                    role="tablist"
                    aria-label="GSC context sheet view"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-black/60 p-1"
                  >
                    {GSC_CONTEXT_SHEET_MODES.map((mode) => {
                      const selected = mode.id === sheetMode;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setSheetMode(mode.id)}
                          className={cn(
                            'cursor-pointer rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                            selected
                              ? 'bg-[#F5F5F4] text-black'
                              : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                          )}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-6 max-w-[60ch] font-serif text-[1.03rem] leading-[1.68] text-[#C8C8CE]">
                  {currentSheet.caption}
                </p>

                <ul className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  {currentSheet.lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tabular-nums text-[#7A7A85]">
                          {line.prefix}
                        </span>
                        <span className="font-serif text-[1.02rem] leading-[1.62] text-[#F5F5F4]">
                          {line.text}
                        </span>
                      </div>
                      {line.address && (
                        <span
                          className={cn(
                            'font-mono text-xs whitespace-nowrap shrink-0',
                            line.status === 'verified'
                              ? 'text-[#4ADE80]'
                              : line.status === 'linked'
                                ? 'text-[#7DD3FC]'
                                : 'text-[#EAB364]'
                          )}
                        >
                          {line.address}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Editorial Serif Narrative */}
              <div className="mt-12 max-w-[58ch] space-y-6 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Global Shared Context (GSC) is CHORD AI’s standalone,
                  addressable memory protocol. Instead of replaying tens of
                  thousands of raw chat tokens into fragile context windows, GSC
                  distills verified decisions, invariants, and evidence into
                  canonical <span className="font-mono text-[0.94em] text-[#F5F5F4]">gsc://</span>{' '}
                  addresses.
                </p>
                <p>
                  Any human collaborator, CLI tool, or autonomous runtime can
                  hydrate exact revisions on demand—eliminating prompt bloat and
                  contradiction drift as projects stretch from hours to months.
                </p>
              </div>

              {/* De-Boxed Hairline-Ruled Italic Serif Editorial Pull-Quotes */}
              <div className="mt-14 grid grid-cols-1 gap-10 border-y border-white/[0.1] py-11 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/[0.08]">
                {GSC_EDITORIAL_QUOTES.map((card, idx) => (
                  <blockquote
                    key={card.id}
                    className={cn(
                      'flex flex-col justify-between',
                      idx === 0 ? 'md:pr-10' : 'md:pl-10'
                    )}
                  >
                    <div>
                      <p className="font-sans text-[11px] font-medium tracking-[0.08em] text-[#7A7A85]">
                        {card.mark}
                      </p>
                      <p className="mt-5 font-serif text-[1.26rem] font-light italic leading-[1.58] text-[#F5F5F4] sm:text-[1.38rem]">
                        {card.statement}
                      </p>
                    </div>
                    <footer className="mt-7 font-sans text-xs text-[#7A7A85]">
                      {card.attribution}
                    </footer>
                  </blockquote>
                ))}
              </div>

              {/* Integrated Amnesia Tax vs. Surgical Hydration Explorer */}
              <div className="mt-14">
                <GscAmnesiaComparison />
              </div>
            </section>

            {/* Chapter 02: Playable 6-Track GSC Lifecycle Workbench */}
            <section
              id="lifecycle"
              data-testid="chapter-lifecycle"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                02 · Live Lifecycle
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[1].heading}
              </h2>

              <div className="mt-10">
                <GscWorkbenchDemo />
              </div>
            </section>

            {/* Chapter 03: Interactive Protocol Laboratory + Slot 01 */}
            <section
              id="protocol-lab"
              data-testid="chapter-protocol-lab"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                03 · Protocol Lab
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[2].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Inspect how GSC resolves three-tier scopes, compounds knowledge
                across six weeks of discontinuous sessions, and intercepts
                concurrent runtime writes without corrupting shared truth.
              </p>

              <div className="mt-10">
                <GscProtocolLab />
              </div>

              {/* Swappable Screenshot Slot 01 */}
              <GscMediaSlot slot={slotGraph} />
            </section>

            {/* Chapter 04: Memory Strata & Visual Anatomy + Slot 02 */}
            <section
              id="anatomy"
              data-testid="chapter-anatomy"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                04 · Memory Strata
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[3].heading}
              </h2>

              {/* Swappable Screenshot Slot 02 */}
              <GscMediaSlot slot={slotDiff} />

              <div className="mt-11 max-w-[58ch] space-y-6 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Not all memory deserves the same lifespan. GSC separates
                  working hypotheses from institutional truth across three
                  explicit tiers: ephemeral{' '}
                  <span className="font-mono text-[0.94em] text-[#F5F5F4]">
                    Session
                  </span>{' '}
                  branches, cross-week{' '}
                  <span className="font-mono text-[0.94em] text-[#F5F5F4]">
                    Project
                  </span>{' '}
                  invariants, and read-governed{' '}
                  <span className="font-mono text-[0.94em] text-[#F5F5F4]">
                    Organization
                  </span>{' '}
                  grammar.
                </p>
                <p>
                  Information promotes upward only after verification—and
                  inherits downward automatically whenever any new session or
                  agent connects.
                </p>
              </div>

              {/* Sculpted Smoked-Obsidian Memory Strata Explorer */}
              <div className="relative mt-11 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-sans text-xs font-medium text-[#A1A1AA]">
                    <Layers
                      className="h-4 w-4 text-[#7DD3FC]"
                      aria-hidden="true"
                    />
                    <span>Inspect GSC memory stratum</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Global Shared Context stratum"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-black/60 p-1"
                  >
                    {GSC_SCOPE_TIERS.map((tier) => {
                      const active = tier.id === strataTierId;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStrataTierId(tier.id)}
                          className={cn(
                            'cursor-pointer rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                            active
                              ? 'bg-[#F5F5F4] text-black'
                              : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                          )}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#7DD3FC]">
                      {currentStrata.uriPrefix}*
                    </p>
                    <span className="font-mono text-[11px] text-[#7A7A85]">
                      {currentStrata.cadence}
                    </span>
                  </div>
                  <p className="mt-3 max-w-[60ch] font-serif text-[1.03rem] leading-[1.68] text-[#E4E4E7]">
                    {currentStrata.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                    {currentStrata.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-[#A1A1AA]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* De-Boxed Hairline-Ruled Architectural Three-Step Sequence */}
              <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/[0.1] pt-9 sm:grid-cols-3 sm:gap-8">
                {[
                  {
                    step: '01. Address',
                    title: 'Canonical URIs',
                    body: 'Bind every verified constraint to a stable gsc:// address and cryptographic revision hash.',
                  },
                  {
                    step: '02. Isolate',
                    title: 'Optimistic branches',
                    body: 'Stage concurrent runtime edits cleanly against a pinned base revision until reviewed.',
                  },
                  {
                    step: '03. Compound',
                    title: 'Superseded lineage',
                    body: 'Retire falsified hypotheses out of active prompts while keeping full institutional auditability.',
                  },
                ].map((item) => (
                  <div key={item.step}>
                    <p className="font-mono text-xs tabular-nums text-[#7DD3FC]">
                      {item.step}
                    </p>
                    <h3 className="mt-3 font-serif text-[1.28rem] font-normal leading-snug text-[#F5F5F4]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 font-serif text-[0.98rem] leading-[1.68] text-[#A1A1AA]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 05: Protocol Guarantees & Typed SDK + Slot 03 */}
            <section
              id="sdk"
              data-testid="chapter-sdk"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                05 · Guarantees &amp; SDK
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[4].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Reliability in GSC is enforced by protocol geometry itself:
                deterministic URI resolution, lossless append-only lineage, and
                open portability across any model or runtime.
              </p>

              <div className="mt-11 divide-y divide-white/[0.09] border-y border-white/[0.1]">
                {GSC_PROTOCOL_GUARANTEES.map((inv) => (
                  <div
                    key={inv.index}
                    className="grid grid-cols-1 gap-5 py-9 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="sm:col-span-4 sm:pr-4">
                      <span className="font-mono text-xs tabular-nums text-[#7A7A85]">
                        {inv.index}
                      </span>
                      <h3 className="mt-2 font-serif text-[1.22rem] font-normal leading-snug text-[#F5F5F4]">
                        {inv.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-8">
                      <p className="font-serif text-[1.03rem] leading-[1.74] text-[#C8C8CE]">
                        {inv.description}
                      </p>
                      <p className="mt-3 font-mono text-xs tracking-[0.01em] text-[#7A7A85]">
                        {inv.proofLine}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <GscSdkInspector />
              </div>

              {/* Swappable Screenshot Slot 03 */}
              <GscMediaSlot slot={slotTrace} />
            </section>

            {/* Chapter 06: Open Protocol & Independent Access */}
            <section
              id="access"
              data-testid="chapter-access"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                06 · Open Protocol
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {GSC_CHAPTERS[5].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                GSC is designed as a standalone, open shared-context protocol
                for any agent stack, CLI workflow, or research team—free from
                proprietary model or workspace lock-in.
              </p>

              {/* De-Boxed Hairline-Ruled Architectural Triptych */}
              <div className="mt-11 grid grid-cols-1 border-y border-white/[0.1] divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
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
            </section>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
