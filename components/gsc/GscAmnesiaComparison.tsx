'use client';

import { useState } from 'react';
import {
  computeAmnesiaComparison,
  GSC_SCENARIOS,
  type GscScenarioId,
} from '@/lib/gscData';
import { cn } from '@/lib/utils';

const CHART_WIDTH = 640;
const CHART_HEIGHT = 230;
const PAD_LEFT = 46;
const PAD_RIGHT = 18;
const PAD_TOP = 18;
const PAD_BOTTOM = 30;

export function GscAmnesiaComparison() {
  const [scenarioId, setScenarioId] =
    useState<GscScenarioId>('schema-migration');
  const [sessionCount, setSessionCount] = useState<number>(14);

  const comparison = computeAmnesiaComparison(scenarioId, sessionCount);
  const maxRawTokens =
    comparison.curve[comparison.curve.length - 1]?.rawTokens ?? 120000;

  const plotW = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const xForSession = (s: number) =>
    PAD_LEFT + ((s - 1) / 29) * plotW;
  const yForTokens = (tokens: number) =>
    PAD_TOP + plotH - (tokens / maxRawTokens) * plotH;

  const rawPoints = comparison.curve
    .map((pt) => `${xForSession(pt.session).toFixed(1)},${yForTokens(pt.rawTokens).toFixed(1)}`)
    .join(' ');

  const gscPoints = comparison.curve
    .map((pt) => `${xForSession(pt.session).toFixed(1)},${yForTokens(pt.gscTokens).toFixed(1)}`)
    .join(' ');

  const activeX = xForSession(comparison.sessionCount);
  const activeRawY = yForTokens(comparison.rawTokens);
  const activeGscY = yForTokens(comparison.gscTokens);

  const yTicks = [0, 0.5, 1].map((frac) => ({
    value: Math.round((maxRawTokens * frac) / 1000),
    y: PAD_TOP + plotH - frac * plotH,
  }));

  return (
    <div
      data-testid="gsc-amnesia-explorer"
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(255,255,255,0.032),transparent_70%)] p-6 sm:p-9"
    >
      {/* 1px Top-Edge Optical Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Scenario Selector Header */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#7DD3FC]">
              gsc://benchmark/hydration-curve
            </p>
            <p className="mt-1.5 font-sans text-xs text-[#7A7A85]">
              Linear prompt replay vs. addressable GSC hydration across 30 sessions
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Long-horizon workload scenario"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.09] bg-black/60 p-1"
          >
            {GSC_SCENARIOS.map((sc) => {
              const selected = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setScenarioId(sc.id)}
                  className={cn(
                    'cursor-pointer rounded-md px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    selected
                      ? 'bg-[#F5F5F4] text-black'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  )}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="max-w-[64ch] font-serif text-[1.02rem] leading-[1.68] text-[#C8C8CE]">
          {comparison.scenario.summary}
        </p>
      </div>

      {/* Session Horizon Slider Control */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label
          htmlFor="gsc-session-slider"
          className="font-sans text-xs font-medium text-[#D4D4D8]"
        >
          Horizon Depth:{' '}
          <span className="font-mono text-[#7DD3FC] tabular-nums">
            Session {String(comparison.sessionCount).padStart(2, '0')} / 30
          </span>
        </label>

        <div className="flex items-center gap-3 sm:w-72">
          <span className="font-mono text-[11px] tabular-nums text-[#7A7A85]">
            S01
          </span>
          <input
            id="gsc-session-slider"
            type="range"
            min={1}
            max={30}
            step={1}
            value={sessionCount}
            onChange={(e) => setSessionCount(Number(e.target.value))}
            aria-label="Session horizon depth from 1 to 30"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#7DD3FC]"
          />
          <span className="font-mono text-[11px] tabular-nums text-[#7A7A85]">
            S30
          </span>
        </div>
      </div>

      {/* Dual-Curve Precision SVG Plot */}
      <div className="mt-6 rounded-xl border border-white/[0.07] bg-black/70 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 font-sans text-[11px] text-[#A1A1AA]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-px w-4 bg-[#EAB364]"
              />
              <span>Raw Prompt Replay (Linear Decay)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-4 bg-[#7DD3FC]"
              />
              <span>GSC Surgical Hydration</span>
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#7A7A85]">
            {comparison.hydratedNodeCount} addressable URIs hydrated
          </span>
        </div>

        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          role="img"
          aria-label={`Token growth comparison at Session ${comparison.sessionCount}: Raw prompt replay uses ${comparison.rawTokens.toLocaleString()} tokens while GSC surgical hydration uses ${comparison.gscTokens.toLocaleString()} tokens.`}
          className="h-auto w-full overflow-visible"
        >
          {/* Horizontal hairline gridlines */}
          {yTicks.map((tick) => (
            <g key={tick.value}>
              <line
                x1={PAD_LEFT}
                y1={tick.y}
                x2={CHART_WIDTH - PAD_RIGHT}
                y2={tick.y}
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
              />
              <text
                x={PAD_LEFT - 10}
                y={tick.y + 3}
                textAnchor="end"
                fill="#7A7A85"
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {tick.value}k
              </text>
            </g>
          ))}

          {/* X-axis session ticks */}
          {[1, 10, 20, 30].map((s) => (
            <text
              key={s}
              x={xForSession(s)}
              y={CHART_HEIGHT - 8}
              textAnchor="middle"
              fill="#7A7A85"
              fontSize="10"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              S{String(s).padStart(2, '0')}
            </text>
          ))}

          {/* Active session vertical optical hairline */}
          <line
            x1={activeX}
            y1={PAD_TOP}
            x2={activeX}
            y2={PAD_TOP + plotH}
            stroke="rgba(245,245,244,0.22)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Raw Prompt Replay Curve */}
          <polyline
            fill="none"
            stroke="#EAB364"
            strokeWidth="1.75"
            strokeOpacity="0.88"
            points={rawPoints}
          />

          {/* GSC Surgical Hydration Curve */}
          <polyline
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2.25"
            points={gscPoints}
          />

          {/* Active session markers */}
          <circle
            cx={activeX}
            cy={activeRawY}
            r="4"
            fill="#07080B"
            stroke="#EAB364"
            strokeWidth="2"
          />
          <circle
            cx={activeX}
            cy={activeGscY}
            r="4.5"
            fill="#7DD3FC"
            stroke="#000000"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Hairline-Ruled Quantitative Readout Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-white/[0.08] border-t border-white/[0.08] pt-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="pb-4 sm:pb-0 sm:pr-5">
          <p className="font-sans text-[11px] text-[#7A7A85]">
            Raw Prompt Replay
          </p>
          <p
            data-testid="amnesia-raw-tokens"
            className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#EAB364]"
          >
            {comparison.rawTokens.toLocaleString()}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#7A7A85]">
            tokens / turn
          </p>
        </div>

        <div className="pb-4 pl-4 sm:px-5 sm:pb-0">
          <p className="font-sans text-[11px] text-[#7A7A85]">
            GSC Surgical Hydration
          </p>
          <p
            data-testid="amnesia-gsc-tokens"
            className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#7DD3FC]"
          >
            {comparison.gscTokens.toLocaleString()}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#7A7A85]">
            tokens / turn
          </p>
        </div>

        <div className="pt-4 sm:px-5 sm:pt-0">
          <p className="font-sans text-[11px] text-[#7A7A85]">
            Token Reduction
          </p>
          <p
            data-testid="amnesia-savings-pct"
            className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#F5F5F4]"
          >
            {comparison.tokenSavingsPct}%
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#7A7A85]">
            context saved
          </p>
        </div>

        <div className="pl-4 pt-4 sm:pl-5 sm:pt-0">
          <p className="font-sans text-[11px] text-[#7A7A85]">
            Contradiction Drift
          </p>
          <p
            data-testid="amnesia-drift"
            className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#F5F5F4]"
          >
            {comparison.gscDriftPct}%{' '}
            <span className="text-xs font-normal text-[#7A7A85]">
              vs {comparison.rawDriftPct}%
            </span>
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#7A7A85]">
            GSC vs. linear replay
          </p>
        </div>
      </div>
    </div>
  );
}
