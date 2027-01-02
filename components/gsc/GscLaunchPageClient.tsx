'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Image as ImageIcon,
} from 'lucide-react';
import {
  GSC_GITHUB_REPO_URL,
  GSC_HERO_VISUAL_SLOT,
  GSC_OVERVIEW_METRICS,
  GSC_PROTOCOL_GUARANTEES,
  GSC_RELATED_RELEASES,
  GSC_RELEASE_ANCHORS,
  GSC_SCOPE_TIERS,
  getGscScreenshotSlot,
} from '@/lib/gscData';
import type { GscStrataTier } from '@/lib/gscStrata';
import { GSC_FAQS } from '@/lib/geoContent';
import { cn } from '@/lib/utils';
import { GscPlaceholderPlate } from './GscPlaceholderPlate';
import { GscExamplesStage } from './GscExamplesStage';
import { GscEvaluationsSection } from './GscEvaluationsSection';
import { GscProtocolSdkSection } from './GscProtocolSdkSection';

export function GscLaunchPageClient() {
  const [selectedTier, setSelectedTier] = useState<GscStrataTier>('project');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeTier =
    GSC_SCOPE_TIERS.find((tier) => tier.id === selectedTier) ??
    GSC_SCOPE_TIERS[1];

  const slotGraph = getGscScreenshotSlot('graph-inspector');
  const slotDiff = getGscScreenshotSlot('revision-diff');
  const slotTrace = getGscScreenshotSlot('runtime-trace');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div data-testid="gsc-launch-page" className="bg-white text-[#0D0D0D]">
      {/* ── 1. Centered OpenAI-Style Release Masthead ─────────────────────── */}
      <header className="px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[780px] text-center"
        >
          {/* Unboxed Release Metadata Line (Zero-Pill Discipline) */}
          <p className="font-sans text-[13px] text-[#6E6E73]">
            <span>Release</span>
            <span aria-hidden="true" className="mx-2 text-[#C4C7CC]">
              ·
            </span>
            <span>Open Protocol</span>
            <span aria-hidden="true" className="mx-2 text-[#C4C7CC]">
              ·
            </span>
            <span className="font-mono text-[12px]">gsc://</span>
          </p>

          <h1
            data-testid="gsc-hero-heading"
            className="mx-auto mt-4 max-w-[16ch] font-sans text-[clamp(2.45rem,5.2vw,3.95rem)] leading-[1.06] font-normal tracking-[-0.035em] text-[#0D0D0D] [text-wrap:balance]"
          >
            Introducing Global Shared Context
          </h1>

          <p className="mx-auto mt-5 max-w-[58ch] font-sans text-[17px] leading-[1.65] text-[#5D5D5D] sm:text-[18px]">
            A standalone, addressable memory protocol that gives humans and AI
            agents versioned, conflict-safe shared context across sessions,
            tools, and runtimes.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GSC_GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="gsc-hero-github-cta"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0D0D0D] px-6 font-sans text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              data-testid="gsc-hero-sdk-cta"
              onClick={() => scrollToSection('protocol-sdk')}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D4D4D8] bg-white px-6 font-sans text-[14px] font-medium whitespace-nowrap text-[#0D0D0D] transition-colors duration-150 hover:border-[#0D0D0D] hover:bg-[#F7F7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]"
            >
              <span>Protocol &amp; SDK</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Quiet Horizontal Jump-to-Section Strip */}
          <nav
            aria-label="GSC release sections"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#EFEFEF] pt-4"
          >
            {GSC_RELEASE_ANCHORS.map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => scrollToSection(anchor.id)}
                className="cursor-pointer font-sans text-[13px] whitespace-nowrap text-[#6E6E73] transition-colors duration-150 hover:text-[#0D0D0D]"
              >
                {anchor.label}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* ── 2. Wide 16:9 Hero Visual Placeholder Plate (Zero AI Image) ───── */}
        <div className="mx-auto mt-8 max-w-[1120px] sm:mt-10">
          <GscPlaceholderPlate slot={GSC_HERO_VISUAL_SLOT} prominent />
        </div>
      </header>

      {/* ── 3. Overview: Single-Column OpenAI Release Prose + 3 Metrics ──── */}
      <section
        id="overview"
        data-testid="gsc-section-overview"
        className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[680px] space-y-6 font-sans text-[17px] leading-[1.74] text-[#262626]">
          <p>
            Today we are introducing{' '}
            <strong className="font-medium text-[#0D0D0D]">
              Global Shared Context (GSC)
            </strong>
            , CHORD AI’s standalone open memory protocol for long-horizon human
            and multi-agent collaboration. Instead of replaying tens of
            thousands of raw chat tokens into fragile context windows every time
            a new session begins, GSC structures verified decisions, invariants,
            and evidence behind canonical{' '}
            <code className="rounded bg-[#F4F4F5] px-1.5 py-0.5 font-mono text-[14px] text-[#0D0D0D]">
              gsc://
            </code>{' '}
            addresses.
          </p>

          <p>
            As teams run autonomous workflows over days and weeks, stateless
            prompt replay incurs a compounding{' '}
            <strong className="font-medium text-[#0D0D0D]">Amnesia Tax</strong>:
            token costs climb linearly, superseded assumptions linger inside
            transcripts, and concurrent agents risk silently overwriting shared
            truth. GSC solves this at the protocol layer with deterministic URI
            hydration, append-only revision lineage, and optimistic branch
            concurrency.
          </p>

          <p>
            GSC is completely independent and model-agnostic. Any CLI, IDE
            extension, MCP client, or custom agent orchestrator can adopt GSC
            directly without lock-in to any single model vendor or workspace
            surface.
          </p>
        </div>

        {/* Hairline 3-Column Quantitative Summary */}
        <div className="mx-auto mt-14 max-w-[1040px] border-y border-[#E5E5E5]">
          <dl className="grid grid-cols-1 divide-y divide-[#E5E5E5] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {GSC_OVERVIEW_METRICS.map((metric) => (
              <div key={metric.label} className="py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                <dt className="font-sans text-[13px] text-[#6E6E73]">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-sans text-[clamp(2rem,3.4vw,2.75rem)] leading-none font-normal tracking-[-0.03em] text-[#0D0D0D] tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-2.5 font-sans text-[13px] leading-[1.55] text-[#5D5D5D]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 4. Examples: OpenAI-Style Tabbed Capability Showcase ─────────── */}
      <section
        id="examples"
        data-testid="gsc-section-examples"
        className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-sans text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.14] font-normal tracking-[-0.03em] text-[#0D0D0D]">
            Addressable context in practice
          </h2>
          <p className="mt-4 font-sans text-[17px] leading-[1.72] text-[#5D5D5D]">
            Explore how GSC resolves canonical URIs, stages non-destructive
            diffs, archives superseded hypotheses, and mediates concurrent
            multi-agent writes without corrupting pinned state.
          </p>
        </div>

        <GscExamplesStage />

        {/* Fig. 01 — Reserved 16:10 Visual Placeholder */}
        <div className="mx-auto mt-12 max-w-[1040px]">
          <GscPlaceholderPlate
            slot={{
              id: slotGraph.id,
              figureNumber: slotGraph.figureNumber,
              uri: slotGraph.uri,
              title: slotGraph.title,
              caption: slotGraph.caption,
              aspectRatio: '16:10',
              reservedHint: `${slotGraph.reservedHint} · public/images/gsc/graph-inspector.png`,
              alt: slotGraph.alt,
              src: slotGraph.src,
            }}
          />
        </div>
      </section>

      {/* ── 5. Evaluations: Token Efficiency & Semantic Drift Charts ─────── */}
      <section
        id="evaluations"
        data-testid="gsc-section-evaluations"
        className="scroll-mt-24 border-t border-[#EFEFEF] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-sans text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.14] font-normal tracking-[-0.03em] text-[#0D0D0D]">
            Evaluations
          </h2>
          <p className="mt-4 font-sans text-[17px] leading-[1.72] text-[#5D5D5D]">
            Across multi-week engineering refactors, literature syntheses, and
            compliance audits, surgical URI hydration keeps prompt size
            logarithmic while preventing contradictory drift from accumulating
            across sessions.
          </p>
        </div>

        <GscEvaluationsSection />
      </section>

      {/* ── 6. Architecture: Three Governed Memory Strata + Fig. 02 ──────── */}
      <section
        id="architecture"
        data-testid="gsc-section-architecture"
        className="scroll-mt-24 border-t border-[#EFEFEF] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-sans text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.14] font-normal tracking-[-0.03em] text-[#0D0D0D]">
            Three governed memory strata
          </h2>
          <p className="mt-4 font-sans text-[17px] leading-[1.72] text-[#5D5D5D]">
            Not all context belongs to the same lifespan. GSC separates
            experimental scratch space from durable project invariants and
            organization-wide standards—promoting knowledge upward only after
            verification.
          </p>
        </div>

        {/* Interactive 3-Column Strata Selector */}
        <div className="mx-auto mt-10 max-w-[1040px]">
          <div
            role="tablist"
            aria-label="GSC memory strata tiers"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {GSC_SCOPE_TIERS.map((tier, idx) => {
              const isSelected = tier.id === selectedTier;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`strata-tier-${tier.id}`}
                  onClick={() => setSelectedTier(tier.id)}
                  className={cn(
                    'flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]',
                    isSelected
                      ? 'border-[#0D0D0D] bg-[#F7F7F8]'
                      : 'border-[#E5E5E5] bg-white hover:border-[#A1A1AA]'
                  )}
                >
                  <div>
                    <p className="font-mono text-[12px] text-[#6E6E73] tabular-nums">
                      0{idx + 1} · {tier.uriPrefix}*
                    </p>
                    <h3 className="mt-2 font-sans text-[20px] font-medium tracking-[-0.02em] text-[#0D0D0D]">
                      {tier.label}
                    </h3>
                    <p className="mt-1 font-sans text-[13px] text-[#6E6E73]">
                      {tier.cadence}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stratum Detail Strip */}
          <div
            data-testid="strata-active-detail"
            className="mt-4 rounded-3xl border border-[#E5E5E5] bg-[#F7F7F8] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E5E5E5] pb-4">
              <p className="font-mono text-[13px] font-medium text-[#0F62FE]">
                {activeTier.uriPrefix}*
              </p>
              <span className="font-mono text-[12px] text-[#6E6E73]">
                {activeTier.cadence}
              </span>
            </div>

            <p className="mt-4 max-w-[68ch] font-sans text-[16px] leading-[1.7] text-[#262626]">
              {activeTier.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeTier.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 font-sans text-[14px] leading-[1.6] text-[#3A3A3D]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[#0D0D0D]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fig. 02 — Reserved 16:10 Visual Placeholder */}
          <div className="mt-10">
            <GscPlaceholderPlate
              slot={{
                id: slotDiff.id,
                figureNumber: slotDiff.figureNumber,
                uri: slotDiff.uri,
                title: slotDiff.title,
                caption: slotDiff.caption,
                aspectRatio: '16:10',
                reservedHint: `${slotDiff.reservedHint} · public/images/gsc/revision-diff.png`,
                alt: slotDiff.alt,
                src: slotDiff.src,
              }}
            />
          </div>
        </div>
      </section>

      {/* ── 7. Protocol & SDK Code Showcase + Fig. 03 ────────────────────── */}
      <section
        id="protocol-sdk"
        data-testid="gsc-section-protocol-sdk"
        className="scroll-mt-24 border-t border-[#EFEFEF] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-sans text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.14] font-normal tracking-[-0.03em] text-[#0D0D0D]">
            Protocol &amp; SDK
          </h2>
          <p className="mt-4 font-sans text-[17px] leading-[1.72] text-[#5D5D5D]">
            Integrate Global Shared Context into any TypeScript agent, CLI tool,
            or MCP runtime using three deterministic primitives: hydrate,
            proposeDiff, and watch.
          </p>
        </div>

        <GscProtocolSdkSection />

        {/* Fig. 03 — Reserved 16:10 Visual Placeholder */}
        <div className="mx-auto mt-12 max-w-[1040px]">
          <GscPlaceholderPlate
            slot={{
              id: slotTrace.id,
              figureNumber: slotTrace.figureNumber,
              uri: slotTrace.uri,
              title: slotTrace.title,
              caption: slotTrace.caption,
              aspectRatio: '16:10',
              reservedHint: `${slotTrace.reservedHint} · public/images/gsc/runtime-trace.png`,
              alt: slotTrace.alt,
              src: slotTrace.src,
            }}
          />
        </div>
      </section>

      {/* ── 8. Protocol Guarantees & Collapsible FAQ ─────────────────────── */}
      <section
        id="faq"
        data-testid="gsc-section-faq"
        className="scroll-mt-24 border-t border-[#EFEFEF] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[680px]">
          <h2 className="font-sans text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.14] font-normal tracking-[-0.03em] text-[#0D0D0D]">
            Safety, guarantees &amp; availability
          </h2>
          <p className="mt-4 font-sans text-[17px] leading-[1.72] text-[#5D5D5D]">
            Reliability is enforced by the structure of the protocol itself—not
            by fragile prompt instructions.
          </p>

          {/* Hairline Guarantees List */}
          <div className="mt-10 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {GSC_PROTOCOL_GUARANTEES.map((item) => (
              <div key={item.index} className="py-7">
                <p className="font-mono text-[12px] text-[#6E6E73] tabular-nums">
                  {item.index} · {item.proofLine}
                </p>
                <h3 className="mt-2 font-sans text-[20px] font-medium tracking-[-0.015em] text-[#0D0D0D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-sans text-[15px] leading-[1.7] text-[#3A3A3D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Collapsible FAQ Accordion */}
          <div className="mt-16">
            <h3 className="font-sans text-[24px] font-normal tracking-[-0.025em] text-[#0D0D0D]">
              Frequently asked questions
            </h3>

            <div className="mt-6 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {GSC_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      data-testid={`gsc-faq-toggle-${idx}`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex((curr) => (curr === idx ? null : idx))
                      }
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-sans text-[16px] font-medium text-[#0D0D0D] transition-opacity duration-150 hover:opacity-75"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-[#6E6E73] transition-transform duration-150',
                          isOpen && 'rotate-180 text-[#0D0D0D]'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p
                        data-testid={`gsc-faq-answer-${idx}`}
                        className="mt-3.5 font-sans text-[15px] leading-[1.72] text-[#5D5D5D]"
                      >
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Closing CTA Band & Related Reading (With Visual Placeholders) */}
      <section className="border-t border-[#EFEFEF] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        {/* Centered Closing CTA */}
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="font-sans text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.12] font-normal tracking-[-0.03em] text-[#0D0D0D] [text-wrap:balance]">
            Start building with Global Shared Context
          </h2>
          <p className="mt-4 font-sans text-[16px] leading-[1.68] text-[#5D5D5D]">
            Inspect the open-source specification, TypeScript SDK, browser
            extension, and MCP bridges directly on GitHub.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GSC_GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0D0D0D] px-6 font-sans text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('protocol-sdk')}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D4D4D8] bg-white px-6 font-sans text-[14px] font-medium whitespace-nowrap text-[#0D0D0D] transition-colors duration-150 hover:border-[#0D0D0D] hover:bg-[#F7F7F8]"
            >
              <span>Protocol &amp; SDK</span>
            </button>
          </div>
        </div>

        {/* OpenAI-Style 3-Column Related Cards with Swappable Light Placeholders */}
        <div className="mx-auto mt-20 max-w-[1120px] border-t border-[#E5E5E5] pt-14">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-sans text-[20px] font-normal tracking-[-0.02em] text-[#0D0D0D]">
              Explore more from CHORD AI
            </h3>
            <Link
              href="/developers/open-source"
              className="font-sans text-[13px] font-medium text-[#0D0D0D] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#0D0D0D]"
            >
              All repositories
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GSC_RELATED_RELEASES.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                data-testid={`gsc-related-card-${card.id}`}
                className="group flex flex-col"
              >
                {/* 16:10 Swappable Cover Placeholder (Zero AI Image) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F7F7F8] transition-colors duration-150 group-hover:border-[#0D0D0D]">
                  {card.src ? (
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(rgba(13,13,13,0.07)_1px,transparent_1px)] [background-size:20px_20px] p-4 text-center">
                      <div className="flex justify-end font-mono text-[10.5px] text-[#6E6E73] tabular-nums">
                        <span>{card.figureNumber} · 16:10</span>
                      </div>
                      <div className="flex flex-1 flex-col items-center justify-center px-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#0D0D0D]">
                          <ImageIcon
                            className="h-4 w-4 stroke-[1.6]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2.5 font-mono text-[11px] leading-[1.5] text-[#6E6E73]">
                          {card.placeholderLabel}
                        </p>
                      </div>
                      <div aria-hidden="true" className="h-3 shrink-0" />
                    </div>
                  )}
                </div>

                <p className="mt-4 font-sans text-[12px] text-[#6E6E73]">
                  {card.category}
                </p>
                <h4 className="mt-1 font-sans text-[18px] leading-[1.35] font-medium tracking-[-0.015em] text-[#0D0D0D] transition-colors duration-150 group-hover:text-[#0F62FE]">
                  {card.title}
                </h4>
                <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-[#5D5D5D]">
                  {card.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
