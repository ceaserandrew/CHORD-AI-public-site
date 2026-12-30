'use client';

import { useState } from 'react';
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
      className="scroll-mt-20 border-b border-white/[0.07] bg-[#08080A] py-24 sm:py-32"
    >
      <PageContainer width="wide">
        <div className="max-w-[640px]">
          <h2
            id="workflow-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.625rem)] font-normal leading-[1.16] tracking-[-0.03em] text-[#F5F5F4] [text-wrap:balance]"
          >
            From an open research question to audited deliverables.
          </h2>
          <p className="mt-4 font-sans text-base leading-[1.68] text-[#8A8A93]">
            One continuous thread inside Thylas—from reading list framing
            through whiteboard synthesis, background sweeps, and review-gated
            approval.
          </p>
        </div>

        {/* Chronological 3-Phase Vertical Narrative — Separated by Hairlines, Zero Nested Cards */}
        <div className="mt-16 divide-y divide-white/[0.08] border-t border-white/[0.08] sm:mt-20">
          {/* Phase A — User Input */}
          <div className="py-14 sm:py-16">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#6E6E78] tabular-nums">
                  Phase A · 09:14
                </p>
                <h3 className="mt-2 font-sans text-xl font-normal tracking-[-0.02em] text-[#F5F5F4] sm:text-2xl">
                  Framing the inquiry &amp; loading primary notes
                </h3>
              </div>
              <span className="font-mono text-xs text-[#6E6E78]">
                Research · Reading list — tokenizers
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-5">
                <p className="font-sans text-sm leading-[1.72] text-[#8A8A93]">
                  Instead of pasting papers into a disposable prompt, the
                  researcher opens the Research workspace, pins the tokenizer
                  reading list, and dispatches a scoped Work thread.
                </p>
                <div className="border-t border-white/[0.08] pt-4 font-mono text-xs leading-relaxed text-[#D4D4D8]">
                  <p className="text-[#6E6E78]">Task input · Work mode</p>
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
                  sizes="(min-width: 1024px) 54vw, 100vw"
                />
              </div>
            </div>
          </div>

          {/* Phase B — Multi-Stage Execution (Dominant Proportion, Single Interactive Stage Selector) */}
          <div className="py-16 sm:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#6E6E78] tabular-nums">
                  Phase B · 09:18 – 11:42 · 2h 24m
                </p>
                <h3 className="mt-2 font-sans text-xl font-normal tracking-[-0.02em] text-[#F5F5F4] sm:text-2xl">
                  Evidence synthesis, background sweeps &amp; protocol audit
                </h3>
              </div>
              <span className="font-mono text-xs text-[#6E6E78]">
                Select any stage to inspect its workspace view
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left: Clean Hairline Timeline Selector (Zero Duplicate Tablists) */}
              <div
                role="tablist"
                aria-label="Execution timeline stages"
                className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-5"
              >
                {THYLAS_WORKFLOW_EXECUTION_STAGES.map((stage) => {
                  const isCurrent = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveStageId(stage.id)}
                      className={cn(
                        'block w-full py-5 text-left transition-colors duration-150',
                        isCurrent
                          ? 'opacity-100'
                          : 'opacity-55 hover:opacity-85'
                      )}
                    >
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#7E7E8A] tabular-nums">
                        <span>{stage.timestamp}</span>
                        <span>{stage.duration}</span>
                      </div>

                      <h4 className="mt-2 font-sans text-[0.9375rem] font-medium text-[#F5F5F4]">
                        {stage.title}
                      </h4>

                      <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#8A8A93]">
                        {stage.summary}
                      </p>

                      {isCurrent && (
                        <div className="mt-4 space-y-2 border-t border-white/[0.07] pt-3.5">
                          {stage.activityLines.map((line) => (
                            <div
                              key={line.time}
                              className="flex items-start gap-2.5 text-xs leading-relaxed"
                            >
                              <span className="shrink-0 font-mono text-[11px] text-[#6E6E78] tabular-nums">
                                {line.time}
                              </span>
                              <p className="min-w-0 font-sans text-[#A1A1AA]">
                                <span className="text-[#E4E4E7]">
                                  {line.label}
                                </span>{' '}
                                — {line.detail}
                              </p>
                            </div>
                          ))}

                          <p className="pt-1 font-mono text-[11px] text-[#7E7E8A]">
                            Outputs: {stage.artifactsProduced.join(' · ')}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right: Clean Single-View Synced Screenshot */}
              <div className="lg:col-span-7">
                <ThylasScreenFrame
                  activeScreenId={activeStage.screenId}
                  onExpand={onExpandScreen}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
            </div>
          </div>

          {/* Phase C — Final Deliverables */}
          <div className="pt-14 sm:pt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#6E6E78] tabular-nums">
                  Phase C · 11:55 · Verified
                </p>
                <h3 className="mt-2 font-sans text-xl font-normal tracking-[-0.02em] text-[#F5F5F4] sm:text-2xl">
                  Durable artifacts committed to the workspace library
                </h3>
              </div>
              <span className="font-mono text-xs text-[#7E7E8A] tabular-nums">
                15 evidence cards · 4 edges · 1 approved L2 diff
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <ThylasScreenFrame
                  activeScreenId="artifacts"
                  onExpand={onExpandScreen}
                  sizes="(min-width: 1024px) 54vw, 100vw"
                />
              </div>

              <div className="space-y-5 lg:col-span-5">
                <p className="font-sans text-sm leading-[1.72] text-[#8A8A93]">
                  Verified conclusions land in the Artifacts Library with clear
                  provenance—ready to pin into future coworker runs or reference
                  from an Obsidian vault.
                </p>

                <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                  {[
                    {
                      name: 'Boundary mapping method',
                      meta: 'Methodology · Pinned to Protocol Reviewer',
                    },
                    {
                      name: 'Tokenizer benchmark probe',
                      meta: 'Empirical · Linked to raw-runs.parquet',
                    },
                    {
                      name: 'Chunk A · Design Principles (v12)',
                      meta: 'Reviewed diff · Approved at L2 Gate',
                    },
                  ].map((item) => (
                    <li key={item.name} className="py-3.5">
                      <p className="font-sans text-sm font-medium text-[#F5F5F4]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#71717A]">
                        {item.meta}
                      </p>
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
