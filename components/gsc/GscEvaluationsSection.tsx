'use client';

import { useState } from 'react';
import {
  GSC_SCENARIOS,
  computeAmnesiaComparison,
  type GscScenarioId,
} from '@/lib/gscData';
import { cn } from '@/lib/utils';

const SESSION_HORIZONS = [5, 15, 30] as const;
const CHART_CHECKPOINTS = [1, 5, 10, 15, 20, 30] as const;

export function GscEvaluationsSection() {
  const [scenarioId, setScenarioId] =
    useState<GscScenarioId>('schema-migration');
  const [sessionCount, setSessionCount] = useState<number>(30);

  const comparison = computeAmnesiaComparison(scenarioId, sessionCount);
  const checkpoints = CHART_CHECKPOINTS.map(
    (s) => comparison.curve[s - 1]
  ).filter(Boolean);

  const maxRawTokens = Math.max(...checkpoints.map((p) => p.rawTokens), 1);
  const maxDriftPct = Math.max(...checkpoints.map((p) => p.rawDriftPct), 10);

  return (
    <div
      data-testid="gsc-evaluations-stage"
      className="mx-auto mt-10 max-w-[1040px]"
    >
      {/* Controls Bar: Scenario Tabs + Session Horizon Selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Evaluation workflow scenario"
          className="flex flex-wrap items-center gap-1.5"
        >
          {GSC_SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`eval-scenario-${item.id}`}
                onClick={() => setScenarioId(item.id)}
                className={cn(
                  'h-9 shrink-0 cursor-pointer rounded-full px-4 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]',
                  active
                    ? 'bg-[#0D0D0D] text-white'
                    : 'border border-[#E5E5E5] bg-white text-[#5D5D5D] hover:border-[#0D0D0D] hover:text-[#0D0D0D]'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Session horizon depth"
          className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-[#E5E5E5] bg-[#F7F7F8] p-1 sm:self-auto"
        >
          {SESSION_HORIZONS.map((horizon) => {
            const active = sessionCount === horizon;
            return (
              <button
                key={horizon}
                type="button"
                aria-pressed={active}
                data-testid={`eval-horizon-${horizon}`}
                onClick={() => setSessionCount(horizon)}
                className={cn(
                  'h-8 shrink-0 cursor-pointer rounded-full px-3 font-mono text-[12px] whitespace-nowrap tabular-nums transition-colors duration-150',
                  active
                    ? 'bg-white font-medium text-[#0D0D0D] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'text-[#6E6E73] hover:text-[#0D0D0D]'
                )}
              >
                {horizon} sessions
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Summary */}
      <p className="mt-4 font-sans text-[14px] leading-[1.6] text-[#5D5D5D]">
        {comparison.scenario.summary}
      </p>

      {/* Dual OpenAI-Style Benchmark Chart Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Chart 1: Token Consumption */}
        <article
          data-testid="eval-chart-tokens"
          className="rounded-3xl border border-[#E5E5E5] bg-[#F7F7F8] p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-[13px] font-medium text-[#6E6E73]">
                Context Window Load
              </p>
              <h3 className="mt-1 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#0D0D0D] tabular-nums">
                <span data-testid="eval-savings-pct">
                  {comparison.tokenSavingsPct}%
                </span>{' '}
                fewer tokens
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              Session {comparison.sessionCount}
            </span>
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-[12px] text-[#5D5D5D]">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[#C8C8CE]"
              />
              <span>
                Linear replay (
                <span
                  data-testid="eval-raw-tokens"
                  className="font-mono tabular-nums"
                >
                  {comparison.rawTokens.toLocaleString('en-US')}
                </span>{' '}
                tok)
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[#0D0D0D]"
              />
              <span>
                GSC hydration (
                <span
                  data-testid="eval-gsc-tokens"
                  className="font-mono tabular-nums"
                >
                  {comparison.gscTokens.toLocaleString('en-US')}
                </span>{' '}
                tok)
              </span>
            </span>
          </div>

          {/* Vertical Grouped Bar Chart */}
          <div className="mt-7 rounded-2xl border border-[#E5E5E5] bg-white px-4 pt-6 pb-4 sm:px-5">
            <div className="grid h-[184px] grid-cols-6 items-end gap-2.5 sm:gap-4">
              {checkpoints.map((pt) => {
                const rawH = Math.max(
                  6,
                  Math.round((pt.rawTokens / maxRawTokens) * 100)
                );
                const gscH = Math.max(
                  4,
                  Math.round((pt.gscTokens / maxRawTokens) * 100)
                );
                const isSelected = pt.session === comparison.sessionCount;

                return (
                  <div
                    key={pt.session}
                    className="flex h-full flex-col items-center justify-end"
                  >
                    <div className="flex h-full w-full items-end justify-center gap-1.5">
                      <div
                        title={`Session ${pt.session} linear replay: ${pt.rawTokens.toLocaleString('en-US')} tokens`}
                        style={{ height: `${rawH}%` }}
                        className={cn(
                          'w-full max-w-[18px] rounded-t-sm transition-all duration-200',
                          isSelected ? 'bg-[#A1A1AA]' : 'bg-[#D8D8DD]'
                        )}
                      />
                      <div
                        title={`Session ${pt.session} GSC hydration: ${pt.gscTokens.toLocaleString('en-US')} tokens`}
                        style={{ height: `${gscH}%` }}
                        className={cn(
                          'w-full max-w-[18px] rounded-t-sm transition-all duration-200',
                          isSelected ? 'bg-[#0F62FE]' : 'bg-[#0D0D0D]'
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-6 gap-2.5 border-t border-[#EFEFEF] pt-2.5 text-center font-mono text-[11px] tabular-nums sm:gap-4">
              {checkpoints.map((pt) => {
                const isSelected = pt.session === comparison.sessionCount;
                return (
                  <span
                    key={pt.session}
                    className={
                      isSelected
                        ? 'font-semibold text-[#0D0D0D]'
                        : 'text-[#6E6E73]'
                    }
                  >
                    S{pt.session}
                  </span>
                );
              })}
            </div>
          </div>

          <p className="mt-4 font-mono text-[11px] text-[#6E6E73] tabular-nums">
            {comparison.hydratedNodeCount} pinned gsc:// nodes hydrated · logarithmic scaling
          </p>
        </article>

        {/* Chart 2: Semantic Contradiction Drift */}
        <article
          data-testid="eval-chart-drift"
          className="rounded-3xl border border-[#E5E5E5] bg-[#F7F7F8] p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-[13px] font-medium text-[#6E6E73]">
                Cross-Session Semantic Drift
              </p>
              <h3 className="mt-1 font-sans text-[22px] font-medium tracking-[-0.02em] text-[#0D0D0D] tabular-nums">
                <span data-testid="eval-gsc-drift">
                  {comparison.gscDriftPct.toFixed(1)}%
                </span>{' '}
                vs.{' '}
                <span
                  data-testid="eval-raw-drift"
                  className="text-[#6E6E73]"
                >
                  {comparison.rawDriftPct.toFixed(1)}%
                </span>
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#6E6E73] tabular-nums">
              Lower is better
            </span>
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-[12px] text-[#5D5D5D]">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[#C8C8CE]"
              />
              <span>Unstructured transcript replay</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[#0F62FE]"
              />
              <span>GSC verified URI lineage</span>
            </span>
          </div>

          {/* Vertical Grouped Bar Chart */}
          <div className="mt-7 rounded-2xl border border-[#E5E5E5] bg-white px-4 pt-6 pb-4 sm:px-5">
            <div className="grid h-[184px] grid-cols-6 items-end gap-2.5 sm:gap-4">
              {checkpoints.map((pt) => {
                const rawH = Math.max(
                  4,
                  Math.round((pt.rawDriftPct / maxDriftPct) * 100)
                );
                const gscH = Math.max(
                  3,
                  Math.round((pt.gscDriftPct / maxDriftPct) * 100)
                );
                const isSelected = pt.session === comparison.sessionCount;

                return (
                  <div
                    key={pt.session}
                    className="flex h-full flex-col items-center justify-end"
                  >
                    <div className="flex h-full w-full items-end justify-center gap-1.5">
                      <div
                        title={`Session ${pt.session} linear drift: ${pt.rawDriftPct}%`}
                        style={{ height: `${rawH}%` }}
                        className={cn(
                          'w-full max-w-[18px] rounded-t-sm transition-all duration-200',
                          isSelected ? 'bg-[#A1A1AA]' : 'bg-[#D8D8DD]'
                        )}
                      />
                      <div
                        title={`Session ${pt.session} GSC drift: ${pt.gscDriftPct}%`}
                        style={{ height: `${gscH}%` }}
                        className={cn(
                          'w-full max-w-[18px] rounded-t-sm transition-all duration-200',
                          isSelected ? 'bg-[#0F62FE]' : 'bg-[#3B82F6]'
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-6 gap-2.5 border-t border-[#EFEFEF] pt-2.5 text-center font-mono text-[11px] tabular-nums sm:gap-4">
              {checkpoints.map((pt) => {
                const isSelected = pt.session === comparison.sessionCount;
                return (
                  <span
                    key={pt.session}
                    className={
                      isSelected
                        ? 'font-semibold text-[#0D0D0D]'
                        : 'text-[#6E6E73]'
                    }
                  >
                    S{pt.session}
                  </span>
                );
              })}
            </div>
          </div>

          <p className="mt-4 font-mono text-[11px] text-[#6E6E73] tabular-nums">
            Superseded hypotheses excluded from active hydration by default
          </p>
        </article>
      </div>
    </div>
  );
}
