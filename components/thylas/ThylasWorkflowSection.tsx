'use client';

import { useState } from 'react';
import { CheckCircle2, Clock, FileCheck2, Terminal } from 'lucide-react';
import {
  THYLAS_WORKFLOW_EXECUTION_STAGES,
  resolveWorkflowStage,
  type ThylasScreenId,
  type WorkflowExecutionStage,
} from '@/lib/thylasShowcaseData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { ThylasScreenFrame } from './ThylasScreenFrame';

interface ThylasWorkflowSectionProps {
  onExpandScreen: (
    screenId: ThylasScreenId,
    groupIds: readonly ThylasScreenId[],
    trigger: HTMLButtonElement | null
  ) => void;
}

const PHASE_B_SCREEN_IDS: readonly ThylasScreenId[] = [
  'whiteboard',
  'research-workspace',
  'inbox',
];

export function ThylasWorkflowSection({
  onExpandScreen,
}: ThylasWorkflowSectionProps) {
  const [activeStageId, setActiveStageId] =
    useState<WorkflowExecutionStage['id']>('evidence');

  const activeStage = resolveWorkflowStage(activeStageId);

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      data-testid="thylas-workflow-section"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#09090C] py-24 sm:py-32"
    >
      <PageContainer width="wide">
        <div className="max-w-[680px]">
          <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#8E8E98]">
            Question-to-Deliverable Workflow
          </p>
          <h2
            id="workflow-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.1] tracking-[-0.028em] text-[#F5F5F4] [text-wrap:balance]"
          >
            From an open comparability question to audited workspace deliverables.
          </h2>
          <p className="mt-4 font-sans text-base leading-[1.68] text-[#A1A1AA]">
            Follow one real research thread inside Thylas—from framing the
            tokenizer reading list through parallel whiteboard synthesis,
            process sweeps, and human-approved MemTX staging.
          </p>
        </div>

        {/* Chronological 3-Phase Vertical Narrative */}
        <div className="mt-16 space-y-14 sm:mt-20">
          {/* Phase A — User Input */}
          <div className="rounded-xl border border-white/[0.09] bg-[#0E0E12] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.07] pb-5">
              <div>
                <p className="font-mono text-xs text-[#E07850] tabular-nums">
                  Phase A · 09:14
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-[#F5F5F4]">
                  Framing the inquiry &amp; loading primary notes
                </h3>
              </div>
              <span className="font-mono text-xs text-[#7E7E8A]">
                Workspace: Research · Reading list — tokenizers
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-sans text-sm leading-[1.7] text-[#A1A1AA]">
                  Instead of dumping raw PDFs into a one-off chat prompt, the
                  researcher opens the Research workspace, pins the tokenizer
                  reading list, and dispatches a scoped Work task.
                </p>
                <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4 font-mono text-xs leading-relaxed text-[#E4E4E7]">
                  <p className="text-[#7E7E8A]">Task input · Work mode</p>
                  <p className="mt-2">
                    “Audit replication failures under tokenizer change across Wu
                    2025, Kudo &amp; Richardson, and Provilkov. Map counter-evidence
                    on lit-review, verify protocol-v3.pdf §3.4, and stage any
                    completeness updates through L2 Gate.”
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ThylasScreenFrame
                  activeScreenId="notes"
                  onExpand={onExpandScreen}
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  showCaption={false}
                />
              </div>
            </div>
          </div>

          {/* Phase B — Agent & Process Execution (Largest Proportion of Section) */}
          <div className="rounded-xl border border-white/[0.11] bg-[#0D0D11] p-6 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <p className="font-mono text-xs text-[#E07850] tabular-nums">
                  Phase B · 09:18 – 11:42 · 2h 24m total execution
                </p>
                <h3 className="mt-2 font-serif text-[1.75rem] font-normal tracking-[-0.022em] text-[#F5F5F4]">
                  Multi-stage synthesis, benchmark sweeps &amp; protocol audit
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Execution timeline stage"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.09] bg-[#08080A] p-1"
              >
                {THYLAS_WORKFLOW_EXECUTION_STAGES.map((stage, idx) => {
                  const selected = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStageId(stage.id)}
                      className={cn(
                        'min-h-[34px] rounded-md px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                        selected
                          ? 'bg-[#F5F5F4] text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                      )}
                    >
                      {`0${idx + 1}. ${
                        stage.id === 'evidence'
                          ? 'Evidence Graph'
                          : stage.id === 'processes'
                            ? 'Processes'
                            : 'MemTX Gate'
                      }`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chronological Stage Cards + Synced Live Screenshot */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Detailed Execution Timeline Records */}
              <div className="space-y-4 lg:col-span-5">
                {THYLAS_WORKFLOW_EXECUTION_STAGES.map((stage) => {
                  const isCurrent = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStageId(stage.id)}
                      aria-pressed={isCurrent}
                      className={cn(
                        'block w-full rounded-lg border p-4 text-left transition-colors duration-150',
                        isCurrent
                          ? 'border-white/[0.22] bg-[#14141A]'
                          : 'border-white/[0.07] bg-[#0A0A0D] hover:border-white/[0.14]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] tabular-nums">
                        <span
                          className={
                            isCurrent ? 'text-[#E07850]' : 'text-[#7E7E8A]'
                          }
                        >
                          {stage.timestamp}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#7E7E8A]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{stage.duration}</span>
                        </span>
                      </div>

                      <h4 className="mt-2 font-sans text-sm font-medium text-[#F5F5F4]">
                        {stage.title}
                      </h4>

                      <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#A1A1AA]">
                        {stage.summary}
                      </p>

                      {isCurrent && (
                        <div className="mt-4 space-y-2.5 border-t border-white/[0.08] pt-3.5">
                          {stage.activityLines.map((line) => (
                            <div
                              key={line.time}
                              className="flex items-start gap-2.5 font-mono text-[11px] leading-relaxed"
                            >
                              <span className="shrink-0 text-[#7E7E8A] tabular-nums">
                                {line.time}
                              </span>
                              <div className="min-w-0">
                                <span className="font-sans font-medium text-[#E4E4E7]">
                                  {line.label}:{' '}
                                </span>
                                <span className="font-sans text-[#A1A1AA]">
                                  {line.detail}
                                </span>
                              </div>
                            </div>
                          ))}

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[11px] text-[#9E9EA8]">
                            <span className="inline-flex items-center gap-1 text-[#E07850]">
                              <Terminal className="h-3 w-3" aria-hidden="true" />
                              <span>Intermediate outputs:</span>
                            </span>
                            {stage.artifactsProduced.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right: Large Synced Thylas Screenshot for Active Stage */}
              <div className="lg:col-span-7">
                <ThylasScreenFrame
                  activeScreenId={activeStage.screenId}
                  tabIds={PHASE_B_SCREEN_IDS}
                  onSelectTab={(sid) => {
                    const matched = THYLAS_WORKFLOW_EXECUTION_STAGES.find(
                      (s) => s.screenId === sid
                    );
                    if (matched) setActiveStageId(matched.id);
                  }}
                  onExpand={onExpandScreen}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  ariaTablistLabel="Switch execution stage screenshot"
                />
              </div>
            </div>
          </div>

          {/* Phase C — Final Deliverables */}
          <div className="rounded-xl border border-white/[0.09] bg-[#0E0E12] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.07] pb-5">
              <div>
                <p className="font-mono text-xs text-[#6EE7B7] tabular-nums">
                  Phase C · 11:55 · Completed &amp; verified
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-[#F5F5F4]">
                  Durable artifacts committed to the workspace library
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] tabular-nums">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#6EE7B7]"
                  aria-hidden="true"
                />
                <span>15 evidence cards · 4 edges · 1 L2 MemTX commit</span>
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <ThylasScreenFrame
                  activeScreenId="artifacts"
                  onExpand={onExpandScreen}
                  sizes="(min-width: 1024px) 54vw, 100vw"
                  showCaption={false}
                />
              </div>

              <div className="space-y-4 lg:col-span-5">
                <p className="font-sans text-sm leading-[1.7] text-[#A1A1AA]">
                  Every verified conclusion lands inside the Artifacts Library
                  with explicit provenance—ready to pin into future coworker
                  runs or reference from an Obsidian vault.
                </p>

                <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07] font-sans text-sm">
                  {[
                    {
                      name: 'Boundary mapping method',
                      meta: 'METHODOLOGY · Pinned to Protocol Reviewer',
                    },
                    {
                      name: 'Tokenizer benchmark probe',
                      meta: 'EMPIRICAL · Linked to raw-runs.parquet',
                    },
                    {
                      name: 'Chunk A · Design Principles (v12)',
                      meta: 'GSC MemTX · Approved at L2 Gate',
                    },
                  ].map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start gap-3 py-3.5"
                    >
                      <FileCheck2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[#F5F5F4]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#7E7E8A]">
                          {item.meta}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
