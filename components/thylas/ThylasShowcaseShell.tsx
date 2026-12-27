'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import {
  ACCESS_PATHWAYS,
  GSC_SCOPE_LAYERS,
  THYLAS_CHAPTERS,
  VERIFICATION_INVARIANTS,
  WORKSPACE_ARTIFACT_MODES,
  WORKSPACE_PRINCIPLES,
  type WorkspaceArtifactModeId,
} from '@/lib/thylasData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { ThylasWorkbenchDemo } from './ThylasWorkbenchDemo';

import contextVeinsImg from '../../src/assets/images/thylas_context_veins_1798344638781.jpg';
import coastalStudioImg from '../../src/assets/images/thylas_coastal_studio_1798344640489.jpg';

export function ThylasShowcaseShell() {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    THYLAS_CHAPTERS[0].id
  );
  const [artifactMode, setArtifactMode] =
    useState<WorkspaceArtifactModeId>('spec');
  const [gscScopeId, setGscScopeId] =
    useState<(typeof GSC_SCOPE_LAYERS)[number]['id']>('project');

  useEffect(() => {
    const sections = THYLAS_CHAPTERS.map((ch) =>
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

  const currentArtifact =
    WORKSPACE_ARTIFACT_MODES.find((m) => m.id === artifactMode) ??
    WORKSPACE_ARTIFACT_MODES[0];

  const currentScope =
    GSC_SCOPE_LAYERS.find((s) => s.id === gscScopeId) ?? GSC_SCOPE_LAYERS[1];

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
        aria-label="Thylas chapters"
        className="sticky top-14 z-30 border-y border-white/[0.08] bg-black/92 backdrop-blur-md lg:hidden"
      >
        <div className="flex items-center gap-6 overflow-x-auto px-5 py-3">
          {THYLAS_CHAPTERS.map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id)}
                className={cn(
                  'font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  isActive ? 'text-[#F5F5F4]' : 'text-[#7A7A85] hover:text-[#D4D4D8]'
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
            aria-label="Thylas sections"
            data-testid="thylas-chapter-rail"
            className="hidden lg:sticky lg:top-28 lg:block lg:w-[216px] lg:shrink-0"
          >
            <ul className="border-l border-white/[0.08]">
              {THYLAS_CHAPTERS.map((ch, idx) => {
                const isActive = activeChapterId === ch.id;
                const chapterNum = String(idx + 1).padStart(2, '0');
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => scrollToChapter(ch.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'group -ml-px flex w-full items-baseline gap-3 border-l py-2.5 pl-4 text-left font-sans text-[13px] leading-snug transition-colors duration-150',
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
            {/* Chapter 1: Shared Workspace & Living Artifacts */}
            <section
              id="workspace"
              data-testid="chapter-workspace"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                01 · Shared Workspace
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[0].heading}
              </h2>

              {/* Sculpted Obsidian-Glass Living Artifact Sheet */}
              <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(255,255,255,0.035),transparent_70%)] p-6 sm:p-9">
                {/* 1px Top-Edge Optical Specular Rim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#7DD3FC]">
                      {currentArtifact.artifactPath}
                    </p>
                    <p className="mt-1.5 font-sans text-xs text-[#7A7A85]">
                      {currentArtifact.updatedMeta}
                    </p>
                  </div>

                  {/* Interactive Artifact Mode Tabs */}
                  <div
                    role="tablist"
                    aria-label="Workspace artifact view"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-black/60 p-1"
                  >
                    {WORKSPACE_ARTIFACT_MODES.map((mode) => {
                      const selected = mode.id === artifactMode;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setArtifactMode(mode.id)}
                          className={cn(
                            'rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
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
                  {currentArtifact.caption}
                </p>

                <ul className="mt-7 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  {currentArtifact.lines.map((line) => (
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
                  Thylas is CHORD AI’s structured dialogue and agent work
                  system. Instead of burying critical engineering and research
                  decisions inside linear chat transcripts, Thylas anchors every
                  conversation around living, reviewable workspace artifacts.
                </p>
                <p>
                  Humans and AI coworkers inspect the same underlying state,
                  propose scoped diffs, surface assumptions explicitly, and turn
                  open-ended ambiguity into durable deliverables that remain
                  useful long after a single session ends.
                </p>
              </div>

              {/* De-Boxed Hairline-Ruled Italic Serif Editorial Pull-Quotes */}
              <div className="mt-14 grid grid-cols-1 gap-10 border-y border-white/[0.1] py-11 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/[0.08]">
                {WORKSPACE_PRINCIPLES.map((card, idx) => (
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
            </section>

            {/* Chapter 2: Live Playable Workbench & Timeline */}
            <section
              id="workbench"
              data-testid="chapter-workbench"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                02 · Live Workbench
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[1].heading}
              </h2>

              <div className="mt-10">
                <ThylasWorkbenchDemo />
              </div>
            </section>

            {/* Chapter 3: Persistent Context (GSC) */}
            <section
              id="context"
              data-testid="chapter-context"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                03 · Persistent Context
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[2].heading}
              </h2>

              <figure className="mt-10">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#050507] ring-1 ring-inset ring-white/[0.05]">
                  <Image
                    src={contextVeinsImg}
                    alt="Smoked-glass and obsidian mineral prisms illuminated internally by delicate pale blue and warm amber memory veins"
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
                  Fig. 01 — Addressable memory veins illuminating persistent Global
                  Shared Context across sessions.
                </figcaption>
              </figure>

              <div className="mt-11 max-w-[58ch] space-y-6 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Thylas connects natively to Global Shared Context (GSC)—carrying
                  memory persistently, structurally, and addressably across
                  sessions without flooding fragile context windows with raw
                  history.
                </p>
                <p>
                  Whether a research effort spans two hours or two months,
                  verified conclusions, constraints, and purpose updates stay
                  addressable by both humans and coworkers.
                </p>
              </div>

              {/* Sculpted Smoked-Obsidian GSC Scope Explorer */}
              <div className="relative mt-11 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-sans text-xs font-medium text-[#A1A1AA]">
                    <Layers className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Inspect GSC memory scope</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Global Shared Context scope"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-black/60 p-1"
                  >
                    {GSC_SCOPE_LAYERS.map((layer) => {
                      const active = layer.id === gscScopeId;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setGscScopeId(layer.id)}
                          className={cn(
                            'rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                            active
                              ? 'bg-[#F5F5F4] text-black'
                              : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                          )}
                        >
                          {layer.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-6">
                  <p className="font-mono text-xs text-[#7DD3FC]">
                    {currentScope.address}
                  </p>
                  <p className="mt-3 max-w-[60ch] font-serif text-[1.03rem] leading-[1.68] text-[#E4E4E7]">
                    {currentScope.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                    {currentScope.highlights.map((bullet) => (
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
            </section>

            {/* Chapter 4: Parallel Orchestration (WAM) */}
            <section
              id="orchestration"
              data-testid="chapter-orchestration"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                04 · Parallel Agents
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[3].heading}
              </h2>

              <figure className="mt-10">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#050507] ring-1 ring-inset ring-white/[0.05]">
                  <Image
                    src={coastalStudioImg}
                    alt="Twilight glass conservatory research studio glowing warm amber above coastal ocean waves"
                    fill
                    sizes="(min-width: 1024px) 920px, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
                  />
                </div>
                <figcaption className="mt-3.5 font-serif text-[0.875rem] italic text-[#8A8A94]">
                  Fig. 02 — Independent WAM branches exploring in parallel before
                  converging into a single reviewed artifact.
                </figcaption>
              </figure>

              <div className="mt-11 max-w-[58ch] space-y-6 font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                <p>
                  Complex work rarely unfolds in a straight line. When a problem
                  requires exploring competing hypotheses, inspecting unfamiliar
                  codebases, or verifying long-horizon plans, Thylas delegates
                  parallel execution threads directly to WAM.
                </p>
                <p>
                  Independent branches explore freely against live workspace
                  feedback while remaining completely observable inside Thylas.
                  When branches converge, you review concise structured diffs
                  and promote only what meets your standards.
                </p>
              </div>

              {/* De-Boxed Hairline-Ruled Architectural Three-Step Sequence */}
              <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/[0.1] pt-9 sm:grid-cols-3 sm:gap-8">
                {[
                  {
                    step: '01. Fork',
                    title: 'Parallel exploration',
                    body: 'Dispatch multiple specialized WAM branches without blocking active dialogue.',
                  },
                  {
                    step: '02. Observe',
                    title: 'Live feedback loops',
                    body: 'Inspect environment feedback, intermediate artifacts, and plan adjustments as they happen.',
                  },
                  {
                    step: '03. Converge',
                    title: 'Structured merge',
                    body: 'Synthesize verified findings into a single clean artifact ready for downstream work.',
                  },
                ].map((item) => (
                  <div key={item.step}>
                    <p className="font-mono text-xs tabular-nums text-[#A78BFA]">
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

            {/* Chapter 5: Verification & Safety */}
            <section
              id="verification"
              data-testid="chapter-verification"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                05 · Verification &amp; Safety
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[4].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Reliability in Thylas is built into workspace geometry itself:
                clear permission scopes, inspectable memory provenance, and
                human checkpoints before open-ended actions compound into
                production decisions.
              </p>

              <div className="mt-11 divide-y divide-white/[0.09] border-y border-white/[0.1]">
                {VERIFICATION_INVARIANTS.map((inv) => (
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
                      <p className="mt-3 font-sans text-xs tracking-[0.02em] text-[#7A7A85]">
                        {inv.guarantee}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 6: Access & Ecosystem */}
            <section
              id="access"
              data-testid="chapter-access"
              className="scroll-mt-28"
            >
              <p className="font-sans text-xs tracking-[0.04em] text-[#7A7A85]">
                06 · Access &amp; Ecosystem
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]">
                {THYLAS_CHAPTERS[5].heading}
              </h2>

              <p className="mt-6 max-w-[58ch] font-serif text-[1.125rem] leading-[1.78] text-[#C8C8CE]">
                Thylas operates as the collaborative surface of the CHORD
                stack—connecting directly with GSC persistent memory, WAM
                orchestration, and Rym’s efficient operator substrate.
              </p>

              {/* De-Boxed Hairline-Ruled Architectural Triptych */}
              <div className="mt-11 grid grid-cols-1 border-y border-white/[0.1] divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
                {ACCESS_PATHWAYS.map((pathway, idx) => (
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
                    href="/products/gsc"
                    className="font-sans text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    GSC →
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
