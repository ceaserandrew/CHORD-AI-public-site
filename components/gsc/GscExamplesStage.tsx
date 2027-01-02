'use client';

import { useReducer, useState } from 'react';
import { GitBranch, RotateCcw } from 'lucide-react';
import {
  GSC_CONTEXT_SHEET_MODES,
  INITIAL_CONCURRENCY_STATE,
  reduceConcurrencyState,
  type GscContextSheetModeId,
} from '@/lib/gscData';
import { cn } from '@/lib/utils';

type ExampleTabId = GscContextSheetModeId | 'concurrency';

const EXAMPLE_TABS: readonly { id: ExampleTabId; label: string }[] = [
  { id: 'graph', label: 'Memory Graph' },
  { id: 'diff', label: 'Revision Diff' },
  { id: 'lineage', label: 'Provenance Ledger' },
  { id: 'concurrency', label: 'Concurrent Write' },
] as const;

export function GscExamplesStage() {
  const [activeTab, setActiveTab] = useState<ExampleTabId>('graph');
  const [concurrency, dispatch] = useReducer(
    reduceConcurrencyState,
    INITIAL_CONCURRENCY_STATE
  );

  const activeSheet =
    activeTab !== 'concurrency'
      ? (GSC_CONTEXT_SHEET_MODES.find((m) => m.id === activeTab) ??
        GSC_CONTEXT_SHEET_MODES[0])
      : null;

  return (
    <div
      data-testid="gsc-examples-stage"
      className="mx-auto mt-10 max-w-[1040px]"
    >
      {/* OpenAI-Style Centered Horizontal Tab Strip */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Global Shared Context interactive examples"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#E5E5E5] bg-[#F7F7F8] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {EXAMPLE_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`example-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'h-9 shrink-0 cursor-pointer rounded-full px-4 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]',
                  isSelected
                    ? 'bg-[#0D0D0D] text-white'
                    : 'text-[#5D5D5D] hover:text-[#0D0D0D]'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Surface */}
      <div className="mt-6 rounded-3xl border border-[#E5E5E5] bg-[#F7F7F8] p-5 sm:p-8">
        {activeSheet ? (
          <div>
            {/* Stage Meta Bar */}
            <div className="flex flex-col gap-2 border-b border-[#E5E5E5] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-mono text-[13px] font-medium text-[#0F62FE]">
                {activeSheet.artifactPath}
              </p>
              <p className="font-mono text-[12px] text-[#6E6E73] tabular-nums">
                {activeSheet.updatedMeta}
              </p>
            </div>

            <p className="mt-5 max-w-[66ch] font-sans text-[15px] leading-[1.68] text-[#3A3A3D]">
              {activeSheet.caption}
            </p>

            {/* Clean White Record Container */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
              <ul className="divide-y divide-[#EFEFEF]">
                {activeSheet.lines.map((line) => (
                  <li
                    key={line.id}
                    className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6 sm:py-5"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="shrink-0 font-mono text-[12px] text-[#6E6E73] tabular-nums">
                        {line.prefix.trim() || '·'}
                      </span>
                      <span className="font-sans text-[15px] leading-[1.6] text-[#0D0D0D]">
                        {line.text}
                      </span>
                    </div>

                    {line.address && (
                      <span
                        className={cn(
                          'shrink-0 font-mono text-[12px] whitespace-nowrap',
                          line.status === 'verified'
                            ? 'text-[#0E6F3A]'
                            : line.status === 'linked'
                              ? 'text-[#0F62FE]'
                              : 'text-[#9A5B13]'
                        )}
                      >
                        {line.address}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div data-testid="gsc-concurrency-demo">
            {/* Concurrency Header & Action Bar */}
            <div className="flex flex-col gap-4 border-b border-[#E5E5E5] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[12px] text-[#6E6E73] tabular-nums">
                  gsc://project/memory-core/invariants ·{' '}
                  <span
                    data-testid="concurrency-revision-label"
                    className="font-medium text-[#0D0D0D]"
                  >
                    rev {concurrency.revision}
                  </span>{' '}
                  ·{' '}
                  <span data-testid="concurrency-phase-label">
                    {concurrency.phase === 'idle'
                      ? 'Synced'
                      : concurrency.phase === 'conflict-detected'
                        ? 'Branch Review Required'
                        : 'Merged Atomically'}
                  </span>
                </p>
                <p className="mt-1.5 font-sans text-[14px] text-[#3A3A3D]">
                  Simulate two autonomous runtimes proposing conflicting writes against the same pinned revision.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {concurrency.phase !== 'conflict-detected' ? (
                  <button
                    type="button"
                    data-testid="simulate-conflict-button"
                    onClick={() => dispatch({ type: 'SIMULATE_CONFLICT' })}
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0D] px-4 font-sans text-[12px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simulate Concurrent Write</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="approve-merge-button"
                    onClick={() => dispatch({ type: 'APPROVE_COMMIT' })}
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#0F62FE] px-4 font-sans text-[12px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#004CE0]"
                  >
                    <span>Approve Atomic Merge</span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="reset-concurrency-button"
                  onClick={() => dispatch({ type: 'RESET' })}
                  className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#D4D4D8] bg-white px-3.5 font-sans text-[12px] font-medium whitespace-nowrap text-[#0D0D0D] transition-colors duration-150 hover:border-[#0D0D0D]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Branch Selector when conflict detected */}
            {concurrency.phase === 'conflict-detected' && (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'wam-arch',
                      label: 'Branch #A · Planner Runtime',
                      patch: 'batch_window_ms: 500 (unverified heuristic)',
                    },
                    {
                      id: 'wam-verify',
                      label: 'Branch #B · Verifier Runtime',
                      patch: 'batch_window_ms: 120 (148-assertion p99 proof)',
                    },
                  ] as const
                ).map((branch) => {
                  const chosen = concurrency.selectedBranch === branch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      data-testid={`select-branch-${branch.id}`}
                      aria-pressed={chosen}
                      onClick={() =>
                        dispatch({ type: 'SELECT_BRANCH', branch: branch.id })
                      }
                      className={cn(
                        'cursor-pointer rounded-2xl border p-4 text-left transition-colors duration-150',
                        chosen
                          ? 'border-[#0D0D0D] bg-white'
                          : 'border-[#E5E5E5] bg-white/60 hover:border-[#A1A1AA]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-[13px] font-medium text-[#0D0D0D]">
                          {branch.label}
                        </span>
                        <span className="font-mono text-[11px] text-[#6E6E73]">
                          {chosen ? 'Selected' : 'Candidate'}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-[12px] text-[#3A3A3D]">
                        {branch.patch}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Actor Sync Table */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
              <ul className="divide-y divide-[#EFEFEF]">
                {concurrency.actors.map((actor) => (
                  <li
                    key={actor.id}
                    className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <div>
                      <p className="font-sans text-[14px] font-medium text-[#0D0D0D]">
                        {actor.name}{' '}
                        <span className="font-normal text-[#6E6E73]">
                          · {actor.role}
                        </span>
                      </p>
                      <p className="mt-0.5 font-sans text-[13px] text-[#5D5D5D]">
                        {actor.lastAction}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-[12px] whitespace-nowrap',
                        actor.status === 'synced'
                          ? 'text-[#0E6F3A]'
                          : actor.status === 'branching'
                            ? 'text-[#9A5B13]'
                            : 'text-[#0F62FE]'
                      )}
                    >
                      {actor.status === 'synced'
                        ? 'Synced'
                        : actor.status === 'branching'
                          ? 'Branching'
                          : 'Review Ready'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Latest Event Ledger */}
            <p className="mt-4 font-mono text-[12px] text-[#6E6E73]">
              {concurrency.activityLog[0]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
