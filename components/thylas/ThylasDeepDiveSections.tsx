'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GitBranch,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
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
        className="border-b border-white/[0.08] bg-[#070709] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[660px]">
            <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
              Coworker Inbox &amp; MemTX Review
            </p>
            <h2
              id="inbox-governance-heading"
              className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Review coworker diffs with the speed of an engineering inbox.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Panel: Structured Coworker Activity & Triage Stream */}
            <div className="rounded-xl border border-white/[0.09] bg-[#0E0E12] p-5 sm:p-6 lg:col-span-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <p className="font-sans text-xs font-medium text-[#E4E4E7]">
                  Triage queue · Coworker · Crew · People
                </p>
                <span className="font-mono text-[11px] text-[#E07850]">
                  L2 Gate active
                </span>
              </div>

              <ul className="divide-y divide-white/[0.07]">
                {THYLAS_INBOX_RECORDS.map((record) => (
                  <li key={record.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                        {record.sender}
                      </p>
                      <span className="font-mono text-[11px] text-[#7E7E8A] tabular-nums">
                        {record.age}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#8E8E98]">
                      {record.group}
                      {record.gate ? ` · ${record.gate}` : ''}
                    </p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#A1A1AA]">
                      {record.summary}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-2 border-t border-white/[0.08] pt-4">
                <p className="font-mono text-[11px] text-[#7E7E8A]">
                  Keyboard triage: J / K nav · E done · H snooze · U unread · R
                  reply
                </p>
              </div>
            </div>

            {/* Right Panel: Large Framed Inbox / Coworkers Application Window */}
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

      {/* Section 7: Notes & Evidence Whiteboard Workbench (Two-Panel Coherent Composition) */}
      <section
        aria-labelledby="workbench-heading"
        data-testid="thylas-workbench-section"
        className="border-b border-white/[0.08] bg-[#09090C] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]">
              <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
                Notes &amp; Evidence Workbench
              </p>
              <h2
                id="workbench-heading"
                className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
              >
                Linear reading notes and spatial evidence graphs inside one workbench.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Workbench mode"
              className="inline-flex items-center gap-1 self-start rounded-lg border border-white/[0.1] bg-[#0D0D10] p-1 lg:self-end"
            >
              {WORKBENCH_TABS.map((id) => {
                const selected = workbenchTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setWorkbenchTab(id)}
                    className={cn(
                      'min-h-[38px] rounded-md px-4 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      selected
                        ? 'bg-[#F5F5F4] text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                    )}
                  >
                    {id === 'notes'
                      ? 'Notes + Workbench'
                      : 'Evidence Whiteboard'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Primary Panel: Cropped Real Notes or Whiteboard Surface */}
            <div className="lg:col-span-8">
              <ThylasScreenFrame
                activeScreenId={workbenchTab}
                tabIds={WORKBENCH_TABS}
                onSelectTab={setWorkbenchTab}
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 64vw, 100vw"
                showCaption={false}
                ariaTablistLabel="Switch Notes and Whiteboard surface"
              />
            </div>

            {/* Companion Panel: Synchronized Surface Architecture Breakdown */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0E0E12] p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-xs text-[#E07850]">
                  {workbenchTab === 'notes'
                    ? 'Notes · Outline, Graph, AI & Info'
                    : 'Whiteboard · lit-review (15 cards · 4 edges)'}
                </p>

                <h3 className="mt-3 font-serif text-xl font-normal text-[#F5F5F4]">
                  {workbenchTab === 'notes'
                    ? 'Author clean prose with live structural telemetry'
                    : 'Map claims, replication evidence, and counter-evidence'}
                </h3>

                <p className="mt-3 font-sans text-sm leading-[1.7] text-[#A1A1AA]">
                  {workbenchTab === 'notes'
                    ? 'Every note stays linked to its parent workspace while the right-hand Workbench surfaces reading progress, word and heading counts, graph connections, and unlinked mentions automatically.'
                    : 'When linear prose hides tension between competing results, switch straight to the spatial board. Contrast Baseline, Evidence, and Counter-evidence cards with directed edges and minimap navigation.'}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 font-sans text-xs leading-relaxed text-[#D4D4D8]">
                  {(workbenchTab === 'notes'
                    ? [
                        'Wu 2025, Kudo & Richardson, and Provilkov ranked by methodological impact',
                        'Outline, Graph, AI, and Info inspector sits beside the document without clutter',
                        'Multi-tab note strip preserves context alongside workspace runs',
                      ]
                    : [
                        '3 explicit sections separate Baseline, Evidence, and Counter-evidence',
                        'Curve and Elbow edge routing trace causal and contradiction links',
                        'Edits sync seamlessly with Research workspace desk files',
                      ]
                  ).map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <GitBranch
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8E8E98]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setWorkbenchTab(
                      workbenchTab === 'notes' ? 'whiteboard' : 'notes'
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 font-sans text-sm font-medium text-[#F5F5F4] transition-opacity hover:opacity-75"
                >
                  <span>
                    {workbenchTab === 'notes'
                      ? 'Switch to Evidence Whiteboard'
                      : 'Switch to Notes + Workbench'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 8: Grant Scope & Capability Governance (Multi-Column Composition) */}
      <section
        aria-labelledby="grant-scope-heading"
        data-testid="thylas-grant-scope-section"
        className="border-b border-white/[0.08] bg-[#070709] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[680px]">
            <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
              Grant Scope &amp; Safety Lattice
            </p>
            <h2
              id="grant-scope-heading"
              className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Effective permission is always Self ∩ Workspace ∩ Project.
            </h2>
            <p className="mt-4 font-sans text-base leading-[1.68] text-[#A1A1AA]">
              Inspect every lane a coworker can touch—separating L0 read-only
              visibility, L1 scoped authorship, and L2 human-gated MemTX
              commits into a transparent spatial map.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Large Grant Scope Spatial Map Visual */}
            <div className="lg:col-span-7">
              <ThylasScreenFrame
                activeScreenId="grant-scope"
                onExpand={onExpandScreen}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>

            {/* Right: Interactive 5-Lane Governance Checklist + Primary Action Below */}
            <div className="flex flex-col rounded-xl border border-white/[0.09] bg-[#0E0E12] p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <span className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[#E4E4E7]">
                  <ShieldCheck
                    className="h-4 w-4 text-[#E07850]"
                    aria-hidden="true"
                  />
                  <span>Inspect capability lanes</span>
                </span>
                <span className="font-mono text-[11px] text-[#7E7E8A]">
                  5 lanes · Spatial map
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Grant Scope capability lanes"
                className="mt-4 space-y-2"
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
                        'flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150',
                        selected
                          ? 'border-white/[0.24] bg-[#16161D]'
                          : 'border-white/[0.06] bg-[#0A0A0D] hover:border-white/[0.14]'
                      )}
                    >
                      <div className="min-w-0">
                        <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                          {lane.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[#8E8E98]">
                          {lane.grants}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 font-mono text-xs font-medium',
                          lane.tier === 'L2'
                            ? 'text-[#E07850]'
                            : lane.tier === 'L0'
                              ? 'text-[#6EE7B7]'
                              : 'text-[#D4D4D8]'
                        )}
                      >
                        {lane.tier}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Lane Inspector Details */}
              <div
                data-testid="grant-scope-lane-detail"
                className="mt-5 rounded-lg border border-white/[0.08] bg-[#09090C] p-4"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                    <KeyRound
                      className="h-3.5 w-3.5 text-[#E07850]"
                      aria-hidden="true"
                    />
                    <span>{activeLane.tierLabel}</span>
                  </span>
                  <span className="text-[#7E7E8A]">{activeLane.tier}</span>
                </div>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#A1A1AA]">
                  {activeLane.explanation}
                </p>
                {activeLane.pinnedItem && (
                  <p className="mt-2.5 font-mono text-[11px] text-[#D4D4D8]">
                    Pinned: {activeLane.pinnedItem}
                  </p>
                )}
              </div>

              {/* Primary Action Placed Cleanly Below Governance Controls */}
              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <Link
                  href="/products/gsc"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F4] px-5 py-2.5 font-sans text-sm font-medium text-[#09090B] whitespace-nowrap transition-colors duration-150 hover:bg-white"
                >
                  <span>Explore GSC Memory Architecture</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 9: Processes, Skills & Infrastructure Runtime Console (Command-and-Monitoring Layout) */}
      <section
        aria-labelledby="runtime-console-heading"
        data-testid="thylas-runtime-section"
        className="border-b border-white/[0.08] bg-[#09090C] py-24 sm:py-32"
      >
        <PageContainer width="wide">
          <div className="max-w-[680px]">
            <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
              Processes, Skills &amp; Infrastructure
            </p>
            <h2
              id="runtime-console-heading"
              className="mt-3 font-serif text-[clamp(1.875rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F5F5F4] [text-wrap:balance]"
            >
              Monitor live processes, 189 modular skills, and external tools side by side.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Main Area: Interactive Runtime Switcher (Research Workspace / Skills / Connect) */}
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

            {/* Secondary Area: Compact Information-Dense Runtime Telemetry */}
            <aside className="rounded-xl border border-white/[0.09] bg-[#0E0E12] p-5 sm:p-6 lg:col-span-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <span className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[#E4E4E7]">
                  <Cpu
                    className="h-4 w-4 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                  <span>Workspace runtime snapshot</span>
                </span>
                <span className="font-mono text-[11px] text-[#7E7E8A]">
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
                      <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                        {item.metric}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-[#71717A]">{item.workspace}</span>
                      <span aria-hidden="true" className="text-[#52525B]">
                        ·
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1',
                          item.status === 'Failed'
                            ? 'text-[#F87171]'
                            : item.status === 'Needs review'
                              ? 'text-[#FBBF24]'
                              : item.status === 'Running'
                                ? 'text-[#E07850]'
                                : 'text-[#6EE7B7]'
                        )}
                      >
                        {item.status === 'Failed' ? (
                          <AlertTriangle
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.status}</span>
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#9E9EA8]">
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
