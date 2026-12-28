'use client';

import { useEffect, useReducer, useState } from 'react';
import {
  Check,
  GitBranch,
  Layers,
  Pause,
  Pin,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  computeHydratedContextStats,
  getMilestoneSnapshot,
  GSC_MEMORY_NODES,
  GSC_SCOPE_TIERS,
  GSC_TEMPORAL_MILESTONES,
  INITIAL_CONCURRENCY_STATE,
  reduceConcurrencyState,
  type ActorSyncStatus,
  type TemporalNodeLifecycle,
} from '@/lib/gscData';
import type { GscStrataTier } from '@/lib/gscStrata';
import { cn } from '@/lib/utils';

type LabModeId = 'scope' | 'temporal' | 'concurrency';

const LAB_MODES: readonly { id: LabModeId; index: string; label: string }[] = [
  { id: 'scope', index: '01', label: 'Scope Lens' },
  { id: 'temporal', index: '02', label: 'Temporal Compounding' },
  { id: 'concurrency', index: '03', label: 'Multi-Agent Concurrency' },
];

const LIFECYCLE_META: Record<
  TemporalNodeLifecycle,
  { glyph: string; label: string; toneClass: string }
> = {
  crystallized: {
    glyph: '●',
    label: 'Crystallized',
    toneClass: 'text-[#5EEAD4]',
  },
  active: {
    glyph: '○',
    label: 'Active',
    toneClass: 'text-[#7DD3FC]',
  },
  seed: {
    glyph: '◌',
    label: 'Seed',
    toneClass: 'text-[#D4D4D8]',
  },
  superseded: {
    glyph: '—',
    label: 'Superseded (Archived)',
    toneClass: 'text-[#7A7A85]',
  },
};

const ACTOR_STATUS_META: Record<
  ActorSyncStatus,
  { glyph: string; label: string; toneClass: string }
> = {
  synced: {
    glyph: '●',
    label: 'Synced',
    toneClass: 'text-[#5EEAD4]',
  },
  branching: {
    glyph: '◐',
    label: 'Optimistic Branch',
    toneClass: 'text-[#EAB364]',
  },
  'review-ready': {
    glyph: '◈',
    label: 'Awaiting Sign-Off',
    toneClass: 'text-[#7DD3FC]',
  },
};

export function GscProtocolLab() {
  const [labMode, setLabMode] = useState<LabModeId>('scope');

  // Mode 01 · Scope Lens state
  const [activeTier, setActiveTier] = useState<GscStrataTier>('project');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('proj-invariants');
  const [pinnedIds, setPinnedIds] = useState<string[]>(() =>
    GSC_MEMORY_NODES.filter((n) => n.defaultPinned).map((n) => n.id)
  );

  // Mode 02 · Temporal Compounding state
  const [milestoneIdx, setMilestoneIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);

  // Mode 03 · Multi-Agent Concurrency state
  const [concurrency, dispatchConcurrency] = useReducer(
    reduceConcurrencyState,
    INITIAL_CONCURRENCY_STATE
  );

  useEffect(() => {
    if (!isAutoPlaying || labMode !== 'temporal') return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const id = window.setInterval(() => {
      setMilestoneIdx((prev) =>
        prev >= GSC_TEMPORAL_MILESTONES.length - 1 ? 0 : prev + 1
      );
    }, 2200);

    return () => window.clearInterval(id);
  }, [isAutoPlaying, labMode]);

  const tierNodes = GSC_MEMORY_NODES.filter((n) => n.tier === activeTier);
  const selectedNode =
    tierNodes.find((n) => n.id === selectedNodeId) ??
    GSC_MEMORY_NODES.find((n) => n.id === selectedNodeId) ??
    tierNodes[0] ??
    GSC_MEMORY_NODES[0];

  const hydratedStats = computeHydratedContextStats(pinnedIds);
  const currentTierMeta =
    GSC_SCOPE_TIERS.find((t) => t.id === activeTier) ?? GSC_SCOPE_TIERS[1];

  const handleSelectTier = (tier: GscStrataTier) => {
    setActiveTier(tier);
    const firstInTier = GSC_MEMORY_NODES.find((n) => n.tier === tier);
    if (firstInTier) {
      setSelectedNodeId(firstInTier.id);
    }
  };

  const handleTogglePin = (nodeId: string) => {
    setPinnedIds((prev) =>
      prev.includes(nodeId)
        ? prev.filter((id) => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const handleSwitchLabMode = (mode: LabModeId) => {
    setLabMode(mode);
    if (mode !== 'temporal') {
      setIsAutoPlaying(false);
    }
  };

  const milestone = getMilestoneSnapshot(milestoneIdx);

  return (
    <div
      data-testid="gsc-protocol-lab"
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(255,255,255,0.036),transparent_70%)] p-6 sm:p-9"
    >
      {/* 1px Top-Edge Optical Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Laboratory Header & 3-Mode Segmented Switcher */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-xs text-[#5EEAD4]">
            gsc://protocol-laboratory/interactive
          </p>
          <p className="mt-1.5 font-sans text-xs text-[#7A7A85]">
            Inspect scoped addressing, temporal compounding, and conflict-free human sign-off
          </p>
        </div>

        <div
          role="tablist"
          aria-label="GSC Protocol Laboratory modes"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.09] bg-black/65 p-1"
        >
          {LAB_MODES.map((m) => {
            const active = labMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSwitchLabMode(m.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  active
                    ? 'bg-[#F5F5F4] text-black'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[11px] tabular-nums',
                    active ? 'text-black/65' : 'text-[#52525B]'
                  )}
                >
                  {m.index}
                </span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── MODE 01 · THREE-TIER SCOPE LENS ──────────────────────────────────── */}
      {labMode === 'scope' && (
        <div data-testid="lab-panel-scope" className="mt-7">
          {/* Tier Selector Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 font-sans text-xs font-medium text-[#D4D4D8]">
              <Layers className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
              <span>Memory Scope Tier</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="font-mono text-[11px] text-[#7A7A85]">
                {currentTierMeta.cadence}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Memory scope tiers"
              className="inline-flex items-center gap-1 self-start rounded-lg border border-white/[0.09] bg-black/60 p-1 sm:self-auto"
            >
              {GSC_SCOPE_TIERS.map((tier) => {
                const selected = tier.id === activeTier;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectTier(tier.id)}
                    className={cn(
                      'cursor-pointer rounded-md px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      selected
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

          <p className="mt-3 max-w-[66ch] font-serif text-[0.98rem] leading-[1.64] text-[#A1A1AA]">
            {currentTierMeta.description}
          </p>

          {/* Split Node List + Live Inspector */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Addressable URI List */}
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {tierNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const isPinned = pinnedIds.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group w-full cursor-pointer rounded-xl border p-4 text-left transition-colors duration-150',
                      isSelected
                        ? 'border-white/25 bg-white/[0.05]'
                        : 'border-white/[0.07] bg-black/50 hover:border-white/[0.16] hover:bg-white/[0.025]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11.5px] text-[#5EEAD4]">
                        {node.uri}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#7A7A85] shrink-0">
                        {node.rev}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-[1.02rem] leading-snug text-[#F5F5F4]">
                      {node.title}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-[#7A7A85]">
                      <span>{node.tokens} tokens</span>
                      <span
                        className={cn(
                          isPinned ? 'text-[#5EEAD4]' : 'text-[#52525B]'
                        )}
                      >
                        {isPinned ? '● Pinned to Context' : '○ Available'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Node Inspector */}
            <div
              data-testid="scope-node-inspector"
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black/70 p-5 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div className="min-w-0">
                    <p className="break-all font-mono text-xs text-[#5EEAD4]">
                      {selectedNode.uri}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.22rem] font-normal leading-snug text-[#F5F5F4]">
                      {selectedNode.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs text-[#7A7A85]">
                      {selectedNode.reviewer} ·{' '}
                      <span className="font-mono tabular-nums">
                        {selectedNode.rev}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTogglePin(selectedNode.id)}
                    aria-pressed={pinnedIds.includes(selectedNode.id)}
                    className={cn(
                      'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      pinnedIds.includes(selectedNode.id)
                        ? 'bg-[#F5F5F4] text-black hover:bg-white'
                        : 'border border-white/20 bg-white/[0.04] text-[#F5F5F4] hover:border-white/40 hover:bg-white/[0.08]'
                    )}
                  >
                    {pinnedIds.includes(selectedNode.id) ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pinned in Context</span>
                      </>
                    ) : (
                      <>
                        <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pin to Context</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Inheritance Chain */}
                <div className="mt-4">
                  <p className="font-sans text-[11px] text-[#7A7A85]">
                    Inheritance Lineage
                  </p>
                  <ol className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#A1A1AA]">
                    {selectedNode.inheritanceChain.map((crumb, idx) => (
                      <li key={crumb} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            →
                          </span>
                        )}
                        <span
                          className={cn(
                            idx === selectedNode.inheritanceChain.length - 1
                              ? 'text-[#F5F5F4]'
                              : 'text-[#7A7A85]'
                          )}
                        >
                          {crumb}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="mt-4 font-serif text-[0.98rem] leading-[1.64] text-[#C8C8CE]">
                  {selectedNode.summary}
                </p>

                {/* Structured JSON Envelope */}
                <pre className="mt-4 overflow-x-auto rounded-lg border border-white/[0.07] bg-[#050608] p-3.5 font-mono text-[11.5px] leading-[1.6] text-[#A1A1AA]">
                  <code>{JSON.stringify(selectedNode.payload, null, 2)}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Live Hydrated Context Manifest Footer Bar */}
          <div
            data-testid="scope-hydration-manifest"
            className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-3"
          >
            <div>
              <p className="font-sans text-[11px] text-[#7A7A85]">
                Hydrated Context Payload
              </p>
              <p
                data-testid="scope-hydrated-tokens"
                className="mt-1 font-mono text-lg font-medium tabular-nums text-[#5EEAD4]"
              >
                {hydratedStats.totalGscTokens.toLocaleString()} tokens
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[#7A7A85]">
                {hydratedStats.pinnedNodes.length} of {GSC_MEMORY_NODES.length}{' '}
                URIs pinned
              </p>
            </div>

            <div>
              <p className="font-sans text-[11px] text-[#7A7A85]">
                Raw Transcript Equivalent
              </p>
              <p
                data-testid="scope-raw-equivalent"
                className="mt-1 font-mono text-lg font-medium tabular-nums text-[#E4E4E7]"
              >
                {hydratedStats.totalRawEquivalentTokens.toLocaleString()} tokens
              </p>
              <p className="font-mono text-[11px] text-[#7A7A85]">
                avoided prompt replay
              </p>
            </div>

            <div>
              <p className="font-sans text-[11px] text-[#7A7A85]">
                Structural Compression
              </p>
              <p
                data-testid="scope-compression-ratio"
                className="mt-1 font-mono text-lg font-medium tabular-nums text-[#F5F5F4]"
              >
                {hydratedStats.compressionRatio}×
              </p>
              <p className="font-mono text-[11px] text-[#7A7A85]">
                deterministic URI density
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 02 · TEMPORAL COMPOUNDING SCRUBBER ──────────────────────────── */}
      {labMode === 'temporal' && (
        <div data-testid="lab-panel-temporal" className="mt-7">
          {/* Scrubber Controls & Auto-Play */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 font-sans text-xs font-medium text-[#D4D4D8]">
              <Sparkles className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
              <span>Temporal Evolution</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="font-mono text-[#5EEAD4] tabular-nums">
                {milestone.label} ({milestone.daySpan})
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 self-start rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-sans text-xs font-medium text-[#F5F5F4] whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:self-auto"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Timeline</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Auto-Play Arc</span>
                </>
              )}
            </button>
          </div>

          {/* 5-Milestone Step Buttons + Continuous Slider */}
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-black/60 p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {GSC_TEMPORAL_MILESTONES.map((step) => {
                const active = step.index === milestone.index;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setMilestoneIdx(step.index);
                    }}
                    aria-pressed={active}
                    className={cn(
                      'cursor-pointer rounded-lg border px-3 py-2 text-left transition-colors duration-150',
                      active
                        ? 'border-[#5EEAD4]/55 bg-[#5EEAD4]/10 text-[#F5F5F4]'
                        : 'border-white/[0.07] bg-black/40 text-[#7A7A85] hover:border-white/20 hover:text-[#D4D4D8]'
                    )}
                  >
                    <p className="font-mono text-[10px] tabular-nums opacity-80">
                      {step.daySpan}
                    </p>
                    <p className="mt-0.5 font-sans text-xs font-medium leading-tight">
                      {step.label}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <label
                htmlFor="gsc-temporal-slider"
                className="sr-only"
              >
                Scrub temporal compounding milestones from Day 1 to Week 6
              </label>
              <input
                id="gsc-temporal-slider"
                type="range"
                min={0}
                max={GSC_TEMPORAL_MILESTONES.length - 1}
                step={1}
                value={milestoneIdx}
                onChange={(e) => {
                  setIsAutoPlaying(false);
                  setMilestoneIdx(Number(e.target.value));
                }}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#5EEAD4]"
              />
            </div>
          </div>

          {/* Milestone Editorial Headline + Compounding Telemetry */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-serif text-[1.32rem] font-normal leading-snug text-[#F5F5F4]">
                {milestone.headline}
              </h3>
              <p className="mt-3 font-serif text-[0.98rem] leading-[1.68] text-[#C8C8CE]">
                {milestone.narrative}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                <div>
                  <p className="font-sans text-[11px] text-[#7A7A85]">
                    Reused Memory
                  </p>
                  <p
                    data-testid="temporal-reused-pct"
                    className="mt-1 font-mono text-lg font-medium tabular-nums text-[#5EEAD4]"
                  >
                    {milestone.reusedKnowledgePct}%
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[11px] text-[#7A7A85]">
                    Hydrated
                  </p>
                  <p
                    data-testid="temporal-hydrated-tokens"
                    className="mt-1 font-mono text-lg font-medium tabular-nums text-[#F5F5F4]"
                  >
                    {milestone.hydratedTokens}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[11px] text-[#7A7A85]">
                    Superseded
                  </p>
                  <p
                    data-testid="temporal-superseded-count"
                    className="mt-1 font-mono text-lg font-medium tabular-nums text-[#A1A1AA]"
                  >
                    {milestone.supersededCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Live Node Lifecycle Records */}
            <div className="space-y-3 lg:col-span-7">
              {milestone.records.map((rec) => {
                const status = LIFECYCLE_META[rec.lifecycle];
                const isSuperseded = rec.lifecycle === 'superseded';
                return (
                  <div
                    key={`${milestone.index}-${rec.id}`}
                    className={cn(
                      'rounded-xl border p-4 transition-colors',
                      isSuperseded
                        ? 'border-white/[0.05] bg-black/35 opacity-75'
                        : 'border-white/[0.09] bg-black/70'
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono text-[11.5px]',
                          isSuperseded
                            ? 'text-[#7A7A85] line-through'
                            : 'text-[#5EEAD4]'
                        )}
                      >
                        {rec.uri}
                      </span>
                      <span
                        className={cn(
                          'font-mono text-[11px] whitespace-nowrap shrink-0',
                          status.toneClass
                        )}
                      >
                        {status.glyph} {status.label} · {rec.rev}
                      </span>
                    </div>
                    <p
                      className={cn(
                        'mt-1.5 font-serif text-[1.02rem] leading-snug',
                        isSuperseded ? 'text-[#8A8A94]' : 'text-[#F5F5F4]'
                      )}
                    >
                      {rec.title}
                    </p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#7A7A85]">
                      {rec.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 03 · MULTI-AGENT CONCURRENCY MATRIX ─────────────────────────── */}
      {labMode === 'concurrency' && (
        <div data-testid="lab-panel-concurrency" className="mt-7">
          {/* Top Action Bar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 font-sans text-xs text-[#D4D4D8]">
              <GitBranch className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
              <span className="font-mono text-[#5EEAD4]">
                gsc://project/thylas-core/invariants
              </span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span
                data-testid="concurrency-revision"
                className="font-mono font-medium tabular-nums text-[#F5F5F4]"
              >
                rev {concurrency.revision}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  dispatchConcurrency({ type: 'SIMULATE_CONFLICT' })
                }
                disabled={concurrency.phase === 'conflict-detected'}
                className={cn(
                  'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  concurrency.phase === 'conflict-detected'
                    ? 'cursor-not-allowed bg-white/10 text-[#7A7A85]'
                    : 'bg-[#F5F5F4] text-black hover:bg-white'
                )}
              >
                <span>Simulate Concurrent Write</span>
              </button>

              <button
                type="button"
                onClick={() => dispatchConcurrency({ type: 'RESET' })}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-sans text-xs font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Simulation</span>
              </button>
            </div>
          </div>

          {/* 4-Actor Concurrency Matrix */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {concurrency.actors.map((actor) => {
              const meta = ACTOR_STATUS_META[actor.status];
              return (
                <div
                  key={actor.id}
                  data-testid={`actor-card-${actor.id}`}
                  className="rounded-xl border border-white/[0.08] bg-black/65 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                        {actor.name}
                      </p>
                      <p className="font-sans text-[11px] text-[#7A7A85]">
                        {actor.role}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'font-mono text-[11px] whitespace-nowrap shrink-0',
                        meta.toneClass
                      )}
                    >
                      {meta.glyph} {meta.label}
                    </span>
                  </div>
                  <p className="mt-3 border-t border-white/[0.06] pt-2.5 font-mono text-[11.5px] leading-relaxed text-[#A1A1AA]">
                    {actor.lastAction}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Optimistic Branch Conflict Resolution Panel (Appears on Conflict) */}
          {concurrency.phase === 'conflict-detected' && (
            <div
              data-testid="concurrency-diff-panel"
              className="mt-5 rounded-xl border border-[#7DD3FC]/30 bg-[#0A0E14] p-5"
            >
              <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs text-[#7DD3FC]">
                    Conflict Intercepted · Human Verification Gate
                  </p>
                  <p className="mt-1 font-serif text-[0.98rem] text-[#E4E4E7]">
                    Two WAM agents proposed simultaneous patches against rev{' '}
                    {concurrency.revision}. Select the verified branch to commit
                    atomically.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    dispatchConcurrency({ type: 'APPROVE_COMMIT' })
                  }
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 self-start rounded-full bg-[#5EEAD4] px-4 py-1.5 font-sans text-xs font-medium text-black whitespace-nowrap shrink-0 transition-colors hover:bg-[#99F6E4] sm:self-auto"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Approve &amp; Commit</span>
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    dispatchConcurrency({
                      type: 'SELECT_BRANCH',
                      branch: 'wam-arch',
                    })
                  }
                  aria-pressed={concurrency.selectedBranch === 'wam-arch'}
                  className={cn(
                    'cursor-pointer rounded-lg border p-4 text-left transition-colors',
                    concurrency.selectedBranch === 'wam-arch'
                      ? 'border-[#5EEAD4]/60 bg-[#5EEAD4]/10'
                      : 'border-white/[0.08] bg-black/55 hover:border-white/20'
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#EAB364]">
                      Branch #A · WAM Architecture
                    </span>
                    <span className="text-[#7A7A85]">diff_7b1e08</span>
                  </div>
                  <pre className="mt-2.5 font-mono text-[11.5px] leading-relaxed text-[#D4D4D8]">
{`+ batch_window_ms: 500
+ priority: throughput`}
                  </pre>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    dispatchConcurrency({
                      type: 'SELECT_BRANCH',
                      branch: 'wam-verify',
                    })
                  }
                  aria-pressed={concurrency.selectedBranch === 'wam-verify'}
                  className={cn(
                    'cursor-pointer rounded-lg border p-4 text-left transition-colors',
                    concurrency.selectedBranch === 'wam-verify'
                      ? 'border-[#5EEAD4]/60 bg-[#5EEAD4]/10'
                      : 'border-white/[0.08] bg-black/55 hover:border-white/20'
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#5EEAD4]">
                      Branch #B · WAM Verification
                    </span>
                    <span className="text-[#7A7A85]">diff_9f4c2a</span>
                  </div>
                  <pre className="mt-2.5 font-mono text-[11.5px] leading-relaxed text-[#D4D4D8]">
{`+ batch_window_ms: 120
+ p99_latency_bound: verified`}
                  </pre>
                </button>
              </div>
            </div>
          )}

          {/* Cryptographic Revision Audit Log */}
          <div className="mt-5 border-t border-white/[0.08] pt-4">
            <p className="font-sans text-[11px] text-[#7A7A85]">
              Protocol Revision Audit Trail
            </p>
            <ul
              data-testid="concurrency-audit-log"
              className="mt-2 space-y-1.5 font-mono text-[11.5px] text-[#A1A1AA]"
            >
              {concurrency.activityLog.map((entry, idx) => (
                <li
                  key={`${idx}-${entry}`}
                  className={cn(
                    idx === 0 ? 'text-[#F5F5F4]' : 'text-[#7A7A85]'
                  )}
                >
                  {entry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
