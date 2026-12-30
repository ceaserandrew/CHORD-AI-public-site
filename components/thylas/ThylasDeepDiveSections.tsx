'use client';

import { useState } from 'react';
import {
  THYLAS_GRANT_SCOPE_LANES,
  THYLAS_INBOX_RECORDS,
  THYLAS_RUNTIME_METRICS,
  resolveGrantScopeLane,
  type GrantScopeLane,
  type ThylasScreenId,
} from '@/lib/thylasShowcaseData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { ThylasScreenFrame } from './ThylasScreenFrame';

interface ThylasDeepDiveSectionsProps {
  onExpandScreen: (
    screenId: ThylasScreenId,
    groupIds: readonly ThylasScreenId[],
    trigger: HTMLButtonElement | null
  ) => void;
}

const INBOX_TABS: readonly ThylasScreenId[] = ['inbox', 'coworkers'];
const WORKBENCH_TABS: readonly ThylasScreenId[] = ['notes', 'whiteboard'];
const RUNTIME_TABS: readonly ThylasScreenId[] = [
  'research-workspace',
  'skills',
  'connect',
];

export function ThylasDeepDiveSections({
  onExpandScreen,
}: ThylasDeepDiveSectionsProps) {
  const [inboxTab, setInboxTab] = useState<ThylasScreenId>('inbox');
  const [workbenchTab, setWorkbenchTab] = useState<ThylasScreenId>('notes');
  const [activeLaneId, setActiveLaneId] =
    useState<GrantScopeLane['id']>('gsc-knowledge');
  const [runtimeTab, setRuntimeTab] =
    useState<ThylasScreenId>('research-workspace');

  const activeLane = resolveGrantScopeLane(activeLaneId);

  return (
    <>
      {/* Section 6: Coworker Inbox & Human Checkpoints (Split-Pane Layout) */}
      <section
        aria-labelledby="inbox-governance-heading"
        data-testid="thylas-inbox-section"
        className="border-b border-white/[0.07] bg-[#050506] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[620px]">
            <h2
              id="inbox-governance-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Review coworker proposals at the speed of an engineering inbox.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Panel: Quiet Hairline Triage Stream (No Outer Box Noise) */}
            <div className="lg:col-span-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                <p className="font-mono text-xs text-[#8A8A93]">
                  Coworker · Crew · People
                </p>
                <span className="font-mono text-[11px] text-[#6E6E78]">
                  L2 Gate
                </span>
              </div>

              <ul className="divide-y divide-white/[0.07]">
                {THYLAS_INBOX_RECORDS.map((record) => (
                  <li key={record.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                        {record.sender}
                      </p>
                      <span className="font-mono text-[11px] text-[#6E6E78] tabular-nums">
                        {record.age}
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#8A8A93]">
                      {record.summary}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="border-t border-white/[0.08] pt-4 font-mono text-[11px] text-[#6E6E78]">
                J / K nav · E done · H snooze · U unread · R reply
              </p>
            </div>

            {/* Right Panel: Clean Inbox / Coworkers Window */}
            <div className="lg:col-span-8">
              <ThylasScreenFrame
                activeScreenId={inboxTab}
                tabIds={INBOX_TABS}
                onSelectTab={setInboxTab}
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 64vw, 100vw"
                ariaTablistLabel="Switch Inbox and Coworkers Studio view"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 7: Notes & Evidence Whiteboard Workbench (Single Clean Switcher) */}
      <section
        aria-labelledby="workbench-heading"
        data-testid="thylas-workbench-section"
        className="border-b border-white/[0.07] bg-[#08080A] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[640px]">
            <h2
              id="workbench-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Reading notes and spatial evidence graphs inside one workbench.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Primary Panel: Cropped Real Notes or Whiteboard Surface with Single Tab Rail */}
            <div className="lg:col-span-8">
              <ThylasScreenFrame
                activeScreenId={workbenchTab}
                tabIds={WORKBENCH_TABS}
                onSelectTab={setWorkbenchTab}
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 64vw, 100vw"
                ariaTablistLabel="Switch Notes and Whiteboard surface"
              />
            </div>

            {/* Companion Panel: Quiet Hairline Breakdown */}
            <div className="border-t border-white/[0.08] pt-6 lg:col-span-4 lg:border-t-0 lg:pt-2">
              <p className="font-mono text-xs text-[#6E6E78]">
                {workbenchTab === 'notes'
                  ? 'Notes · Outline, Graph, AI & Info'
                  : 'Whiteboard · lit-review · 15 cards · 4 edges'}
              </p>

              <h3 className="mt-3 font-sans text-lg font-medium text-[#F5F5F4]">
                {workbenchTab === 'notes'
                  ? 'Author prose with live structural context'
                  : 'Contrast claims, evidence, and counter-evidence'}
              </h3>

              <p className="mt-3 font-sans text-sm leading-[1.72] text-[#8A8A93]">
                {workbenchTab === 'notes'
                  ? 'Every note stays linked to its parent workspace while the right-hand Workbench tracks reading progress, outline headings, graph links, and unlinked mentions automatically.'
                  : 'When linear prose hides tension between competing findings, switch directly to the spatial board to connect Baseline, Evidence, and Counter-evidence cards.'}
              </p>

              <ul className="mt-6 divide-y divide-white/[0.07] border-t border-white/[0.07] font-sans text-xs leading-relaxed text-[#A1A1AA]">
                {(workbenchTab === 'notes'
                  ? [
                      'Wu 2025, Kudo & Richardson, and Provilkov ranked by methodological impact',
                      'Outline, Graph, AI, and Info inspector sits cleanly beside the document',
                      'Multi-tab note strip preserves context alongside active workspace runs',
                    ]
                  : [
                      'Three sections separate Baseline, Evidence, and Counter-evidence',
                      'Curve and Elbow edges trace causal and contradiction links cleanly',
                      'Board updates stay synchronized with Research workspace desk files',
                    ]
                ).map((line) => (
                  <li key={line} className="py-3">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 8: Grant Scope & Capability Governance (Independent Thylas Permission Model) */}
      <section
        aria-labelledby="grant-scope-heading"
        data-testid="thylas-grant-scope-section"
        className="border-b border-white/[0.07] bg-[#050506] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[640px]">
            <h2
              id="grant-scope-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Effective permission is always Self ∩ Workspace ∩ Project.
            </h2>
            <p className="mt-4 font-sans text-base leading-[1.68] text-[#8A8A93]">
              Inspect every lane a coworker can touch—separating L0 read-only
              visibility, L1 scoped authorship, and L2 human-gated approval into
              one transparent map.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Large Grant Scope Spatial Map Visual */}
            <div className="lg:col-span-7">
              <ThylasScreenFrame
                activeScreenId="grant-scope"
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>

            {/* Right: Clean Hairline 5-Lane Inspector (Zero Nested Card Clutter) */}
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="Grant Scope capability lanes"
                className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
              >
                {THYLAS_GRANT_SCOPE_LANES.map((lane) => {
                  const selected = lane.id === activeLane.id;
                  return (
                    <button
                      key={lane.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveLaneId(lane.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 py-3.5 text-left transition-opacity duration-150',
                        selected
                          ? 'opacity-100'
                          : 'opacity-50 hover:opacity-85'
                      )}
                    >
                      <div className="min-w-0">
                        <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                          {lane.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[#7E7E8A]">
                          {lane.grants}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-[#D4D4D8]">
                        {lane.tier}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                data-testid="grant-scope-lane-detail"
                className="mt-5 space-y-2"
              >
                <p className="font-mono text-xs text-[#D4D4D8]">
                  {activeLane.tierLabel} · {activeLane.tier}
                </p>
                <p className="font-sans text-sm leading-[1.7] text-[#8A8A93]">
                  {activeLane.explanation}
                </p>
                {activeLane.pinnedItem && (
                  <p className="font-mono text-[11px] text-[#7E7E8A]">
                    Pinned: {activeLane.pinnedItem}
                  </p>
                )}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 9: Processes, Skills & Connectors Runtime Console */}
      <section
        aria-labelledby="runtime-console-heading"
        data-testid="thylas-runtime-section"
        className="border-b border-white/[0.07] bg-[#08080A] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[640px]">
            <h2
              id="runtime-console-heading"
              className="font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Monitor live processes, modular skills, and external tools side by side.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Main Area: Clean Runtime Switcher (Research / Skills / Connect) */}
            <div className="lg:col-span-8">
              <ThylasScreenFrame
                activeScreenId={runtimeTab}
                tabIds={RUNTIME_TABS}
                onSelectTab={setRuntimeTab}
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 64vw, 100vw"
                ariaTablistLabel="Switch runtime workspace, skills, and connectors"
              />
            </div>

            {/* Secondary Area: Quiet Hairline Runtime Snapshot (Pure Monochrome) */}
            <aside className="lg:col-span-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                <span className="font-mono text-xs text-[#8A8A93]">
                  Runtime snapshot
                </span>
                <span className="font-mono text-[11px] text-[#6E6E78]">
                  Research · Onda Lab
                </span>
              </div>

              <ul className="divide-y divide-white/[0.07]">
                {THYLAS_RUNTIME_METRICS.map((item) => (
                  <li key={item.id} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-[#F5F5F4]">
                        {item.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#8A8A93] tabular-nums">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#6E6E78]">
                      {item.workspace} · {item.status}
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#8A8A93]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
