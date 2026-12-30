'use client';

import { useState } from 'react';
import {
  DELEGATION_STAGES,
  computeDelegationMetrics,
  computeHorizonDriftSeries,
  computeWorkspaceParadigm,
  evaluateEpistemicCalibration,
  type DelegationMode,
  type WorkspaceParadigm,
} from '@/lib/researchDemos';
import type { ResearchDomainId } from '@/lib/researchOverview';
import { cn } from '@/lib/utils';

function AgentFrameworksDemo() {
  const [mode, setMode] = useState<DelegationMode>('state-graph');
  const [stageIndex, setStageIndex] = useState<number>(2);

  const sim = computeDelegationMetrics(mode, stageIndex);

  return (
    <div data-testid="demo-agent-frameworks" className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
            Interactive Model · 01
          </p>
          <h4 className="mt-1 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#0A0A0A]">
            Delegation Topology &amp; Shared State
          </h4>
        </div>

        <div
          role="group"
          aria-label="Agent coordination topology"
          className="inline-flex rounded-lg border border-[#E5E7EB] bg-white p-0.5"
        >
          <button
            type="button"
            aria-pressed={mode === 'state-graph'}
            onClick={() => setMode('state-graph')}
            className={cn(
              'rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
              mode === 'state-graph'
                ? 'bg-[#0A0A0A] text-white'
                : 'text-[#52525B] hover:text-[#0A0A0A]'
            )}
          >
            State Graph
          </button>
          <button
            type="button"
            aria-pressed={mode === 'transcript'}
            onClick={() => setMode('transcript')}
            className={cn(
              'rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
              mode === 'transcript'
                ? 'bg-[#0A0A0A] text-white'
                : 'text-[#52525B] hover:text-[#0A0A0A]'
            )}
          >
            Transcript Replay
          </button>
        </div>
      </div>

      {/* Minimalist Architectural Topology Diagram */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
        <svg
          viewBox="0 0 560 185"
          role="img"
          aria-label={
            mode === 'state-graph'
              ? 'Structured shared state graph diagram showing scoped connections from each agent stage to a central typed state hub'
              : 'Linear transcript replay diagram showing growing prompt blocks passed sequentially across agent stages'
          }
          className="h-auto w-full"
        >
          {mode === 'state-graph' ? (
            <g>
              {/* Central Addressable State Hub */}
              <rect
                x="185"
                y="14"
                width="190"
                height="44"
                rx="8"
                fill="#0A0A0A"
              />
              <text
                x="280"
                y="33"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="500"
                fontFamily="var(--font-sans)"
              >
                Addressable Shared State
              </text>
              <text
                x="280"
                y="48"
                textAnchor="middle"
                fill="#A1A1AA"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                typed veins · diff lineage
              </text>

              {sim.stages.map((stage, idx) => {
                const cx = 75 + idx * 136;
                const isActive = stage.status === 'active';
                const isDone = stage.status === 'completed';
                return (
                  <g key={stage.id}>
                    <line
                      x1={cx}
                      y1="108"
                      x2={215 + idx * 43}
                      y2="58"
                      stroke={isActive ? '#0A0A0A' : isDone ? '#71717A' : '#D4D4D8'}
                      strokeWidth={isActive ? '1.8' : '1.1'}
                      strokeDasharray={stage.status === 'pending' ? '3 3' : undefined}
                    />
                    <rect
                      x={cx - 56}
                      y="108"
                      width="112"
                      height="62"
                      rx="8"
                      fill={isActive ? '#0A0A0A' : '#F7F7F8'}
                      stroke={isActive ? '#0A0A0A' : '#E5E7EB'}
                    />
                    <text
                      x={cx}
                      y="129"
                      textAnchor="middle"
                      fill={isActive ? '#A1A1AA' : '#71717A'}
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                    >
                      {stage.index}
                    </text>
                    <text
                      x={cx}
                      y="146"
                      textAnchor="middle"
                      fill={isActive ? '#FFFFFF' : '#0A0A0A'}
                      fontSize="11.5"
                      fontWeight="500"
                      fontFamily="var(--font-sans)"
                    >
                      {stage.label}
                    </text>
                    <text
                      x={cx}
                      y="161"
                      textAnchor="middle"
                      fill={isActive ? '#D4D4D8' : '#71717A'}
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {stage.payloadMultiple.toFixed(1)}x slice
                    </text>
                  </g>
                );
              })}
            </g>
          ) : (
            <g>
              {/* Growing Linear Transcript Bars */}
              <text
                x="18"
                y="24"
                fill="#71717A"
                fontSize="10"
                fontFamily="var(--font-mono)"
              >
                APPEND-ONLY TRANSCRIPT GROWTH PER HANDOFF
              </text>
              {sim.stages.map((stage, idx) => {
                const cx = 75 + idx * 136;
                const barHeight = Math.round(14 + stage.payloadMultiple * 8.5);
                const barY = 96 - barHeight;
                const isActive = stage.status === 'active';
                return (
                  <g key={stage.id}>
                    {idx < sim.stages.length - 1 && (
                      <line
                        x1={cx + 56}
                        y1="138"
                        x2={cx + 80}
                        y2="138"
                        stroke="#A1A1AA"
                        strokeWidth="1.2"
                      />
                    )}
                    <rect
                      x={cx - 40}
                      y={barY}
                      width="80"
                      height={barHeight}
                      rx="4"
                      fill={isActive ? '#0A0A0A' : idx <= stageIndex ? '#D4D4D8' : '#F4F4F5'}
                    />
                    <text
                      x={cx}
                      y={barY - 6}
                      textAnchor="middle"
                      fill={isActive ? '#0A0A0A' : '#71717A'}
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                    >
                      {stage.payloadMultiple.toFixed(1)}x
                    </text>
                    <rect
                      x={cx - 56}
                      y="108"
                      width="112"
                      height="62"
                      rx="8"
                      fill={isActive ? '#0A0A0A' : '#F7F7F8'}
                      stroke={isActive ? '#0A0A0A' : '#E5E7EB'}
                    />
                    <text
                      x={cx}
                      y="129"
                      textAnchor="middle"
                      fill={isActive ? '#A1A1AA' : '#71717A'}
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                    >
                      {stage.index}
                    </text>
                    <text
                      x={cx}
                      y="146"
                      textAnchor="middle"
                      fill={isActive ? '#FFFFFF' : '#0A0A0A'}
                      fontSize="11.5"
                      fontWeight="500"
                      fontFamily="var(--font-sans)"
                    >
                      {stage.label}
                    </text>
                    <text
                      x={cx}
                      y="161"
                      textAnchor="middle"
                      fill={isActive ? '#D4D4D8' : '#71717A'}
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {stage.provenancePct}% trace
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* Interactive Handoff Stage Stepper */}
      <div>
        <p className="font-mono text-[11px] tracking-[0.06em] text-[#71717A] uppercase">
          Inspect Handoff Stage
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {DELEGATION_STAGES.map((stage, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStageIndex(idx)}
                className={cn(
                  'flex items-center justify-between rounded-lg border px-3 py-2 text-left text-[12px] transition-colors duration-150',
                  active
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#52525B] hover:border-[#A1A1AA] hover:text-[#0A0A0A]'
                )}
              >
                <span className="font-medium whitespace-nowrap">{stage.label}</span>
                <span
                  className={cn(
                    'font-mono text-[10px] tabular-nums',
                    active ? 'text-[#A1A1AA]' : 'text-[#A1A1AA]'
                  )}
                >
                  {stage.index}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Observation & Telemetry Readout */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-[13px] leading-[1.6] text-[#3F3F46]">{sim.observation}</p>
        <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-[#EAECEF] pt-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Context Payload
            </dt>
            <dd
              data-testid="agent-demo-payload"
              className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums"
            >
              {sim.contextOverheadLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Provenance
            </dt>
            <dd
              data-testid="agent-demo-provenance"
              className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums"
            >
              {sim.provenanceClarityPct}%
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Boundary
            </dt>
            <dd className="mt-1.5 font-mono text-[12px] text-[#52525B]">
              {sim.conflictIsolationLabel}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function WorldModelsDriftDemo() {
  const [horizonStep, setHorizonStep] = useState<number>(10);
  const [groundedCheckpoints, setGroundedCheckpoints] = useState<boolean>(true);

  const sim = computeHorizonDriftSeries(horizonStep, groundedCheckpoints);

  const width = 520;
  const height = 190;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (step: number) => padLeft + ((step - 1) / 11) * plotW;
  const toY = (drift: number) => padTop + (1 - Math.min(0.85, drift) / 0.85) * plotH;

  const unconstrainedPath = sim.points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.step).toFixed(1)} ${toY(pt.unconstrainedDrift).toFixed(1)}`)
    .join(' ');

  const activePath = sim.points
    .slice(0, sim.horizonStep)
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.step).toFixed(1)} ${toY(pt.activeDrift).toFixed(1)}`)
    .join(' ');

  const activeX = toX(sim.currentPoint.step);
  const activeY = toY(sim.currentPoint.activeDrift);

  return (
    <div data-testid="demo-world-models" className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
            Interactive Model · 02
          </p>
          <h4 className="mt-1 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#0A0A0A]">
            Long-Horizon Latent Drift vs. Grounded Checkpoints
          </h4>
        </div>

        <button
          type="button"
          aria-pressed={groundedCheckpoints}
          onClick={() => setGroundedCheckpoints((prev) => !prev)}
          className={cn(
            'rounded-lg border px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
            groundedCheckpoints
              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
              : 'border-[#D4D4D8] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
          )}
        >
          Grounded Checkpoints: {groundedCheckpoints ? 'On' : 'Off'}
        </button>
      </div>

      {/* Minimalist SVG Drift Coordinate Chart */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Latent drift curve across ${sim.horizonStep} reasoning steps with grounded checkpoints ${groundedCheckpoints ? 'enabled' : 'disabled'}`}
          className="h-auto w-full"
        >
          {/* Horizontal grid hairlines */}
          {[0, 0.25, 0.5, 0.75].map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#F1F1F3"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#A1A1AA"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {tick.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Vertical checkpoint hairlines at steps 4, 8, 12 */}
          {[4, 8, 12].map((cpStep) => {
            const x = toX(cpStep);
            return (
              <g key={cpStep}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={height - padBottom}
                  stroke={groundedCheckpoints ? '#D4D4D8' : '#F4F4F5'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fill="#71717A"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  S{cpStep}
                </text>
              </g>
            );
          })}

          <text
            x={padLeft}
            y={height - 10}
            textAnchor="start"
            fill="#A1A1AA"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            S1
          </text>

          {/* Dashed unconstrained reference baseline */}
          <path
            d={unconstrainedPath}
            fill="none"
            stroke="#C4C4CC"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* Active solid trajectory */}
          <path
            d={activePath}
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Grounded checkpoint anchor nodes */}
          {groundedCheckpoints &&
            sim.points
              .filter((pt) => pt.isCheckpoint && pt.step <= sim.horizonStep)
              .map((pt) => (
                <circle
                  key={pt.step}
                  cx={toX(pt.step)}
                  cy={toY(pt.groundedDrift)}
                  r="3.2"
                  fill="#FFFFFF"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                />
              ))}

          {/* Live Horizon Marker */}
          <circle cx={activeX} cy={activeY} r="5" fill="#0A0A0A" />
        </svg>

        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#71717A]">
          <span>Solid: active trajectory</span>
          <span>Dashed: unconstrained drift baseline</span>
        </div>
      </div>

      {/* Horizon Step Slider */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="world-model-horizon-slider"
            className="font-mono text-[11px] tracking-[0.06em] text-[#71717A] uppercase"
          >
            Reasoning Horizon Depth
          </label>
          <span
            data-testid="world-demo-step"
            className="font-mono text-[12px] font-medium text-[#0A0A0A] tabular-nums"
          >
            Step {String(sim.horizonStep).padStart(2, '0')} / 12
          </span>
        </div>
        <input
          id="world-model-horizon-slider"
          type="range"
          min={1}
          max={12}
          step={1}
          value={horizonStep}
          onChange={(e) => setHorizonStep(Number(e.target.value))}
          aria-label="Reasoning horizon depth"
          className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB] accent-[#0A0A0A]"
        />
      </div>

      {/* Telemetry Readout */}
      <dl className="grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-4">
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
            Active Drift
          </dt>
          <dd
            data-testid="world-demo-drift"
            className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums"
          >
            {sim.currentPoint.activeDrift.toFixed(2)}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
            Drift Reduction
          </dt>
          <dd className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums">
            {sim.driftReductionPct}%
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
            Regime
          </dt>
          <dd className="mt-1.5 font-mono text-[12px] text-[#52525B]">{sim.stabilityBand}</dd>
        </div>
      </dl>
    </div>
  );
}

function HciSurfaceDemo() {
  const [paradigm, setParadigm] = useState<WorkspaceParadigm>('artifact-workspace');
  const data = computeWorkspaceParadigm(paradigm);

  return (
    <div data-testid="demo-hci-innovation" className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
            Interactive Model · 03
          </p>
          <h4 className="mt-1 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#0A0A0A]">
            {data.title}
          </h4>
        </div>

        <div
          role="group"
          aria-label="Interaction surface paradigm"
          className="inline-flex rounded-lg border border-[#E5E7EB] bg-white p-0.5"
        >
          <button
            type="button"
            aria-pressed={paradigm === 'artifact-workspace'}
            onClick={() => setParadigm('artifact-workspace')}
            className={cn(
              'rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
              paradigm === 'artifact-workspace'
                ? 'bg-[#0A0A0A] text-white'
                : 'text-[#52525B] hover:text-[#0A0A0A]'
            )}
          >
            Artifact-Native
          </button>
          <button
            type="button"
            aria-pressed={paradigm === 'linear-chat'}
            onClick={() => setParadigm('linear-chat')}
            className={cn(
              'rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
              paradigm === 'linear-chat'
                ? 'bg-[#0A0A0A] text-white'
                : 'text-[#52525B] hover:text-[#0A0A0A]'
            )}
          >
            Linear Chat
          </button>
        </div>
      </div>

      {/* Live Minimalist Interface Wireframe */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
        {paradigm === 'artifact-workspace' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {/* Left Anchored Inquiry Branch */}
            <div className="rounded-lg border border-[#EAECEF] bg-[#F7F7F8] p-3.5 sm:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
                Branch · Anchored to §02
              </p>
              <div className="mt-3 space-y-2.5">
                <div className="rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] text-[#0A0A0A]">
                  Compare causal constraint retention under branching edits.
                </div>
                <div className="rounded-md border border-[#0A0A0A] bg-[#0A0A0A] px-3 py-2 text-[12px] text-white">
                  Proposing scoped diff on §02 without altering §01 premises.
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] text-[#71717A]">
                2 parallel hypotheses pinned
              </p>
            </div>

            {/* Right Live Artifact Surface */}
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-3.5 sm:col-span-7">
              <div className="flex items-center justify-between border-b border-[#EAECEF] pb-2">
                <span className="font-mono text-[10px] tracking-[0.06em] text-[#0A0A0A] uppercase">
                  Live Artifact · Rev 04
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">Diff Inspectable</span>
              </div>
              <div className="mt-3 space-y-2.5">
                <div className="h-2.5 w-3/4 rounded-sm bg-[#E5E7EB]" />
                <div className="rounded-md border border-[#0A0A0A]/25 bg-[#F7F7F8] p-2.5">
                  <p className="font-mono text-[10px] text-[#0A0A0A]">§02 · Attached Revision</p>
                  <p className="mt-1 text-[12px] leading-[1.45] text-[#3F3F46]">
                    State lineage stays anchored directly to the section under review.
                  </p>
                </div>
                <div className="h-2.5 w-5/6 rounded-sm bg-[#F1F1F3]" />
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[380px] space-y-2.5 py-1">
            <div className="flex items-center justify-between border-b border-[#EAECEF] pb-2">
              <span className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
                Single Vertical Feed
              </span>
              <span className="font-mono text-[10px] text-[#A1A1AA]">Turn 19 of 24</span>
            </div>
            <div className="rounded-md bg-[#F7F7F8] px-3 py-2 text-[12px] text-[#71717A]">
              Turn 16 · Prior draft scrolled above fold...
            </div>
            <div className="ml-8 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] text-[#0A0A0A]">
              Wait — re-paste §02 from earlier and keep the first constraint.
            </div>
            <div className="rounded-md bg-[#F7F7F8] px-3 py-2 text-[12px] text-[#52525B]">
              Turn 18 · Regenerating full document inline; diff buried in scrollback.
            </div>
          </div>
        )}
      </div>

      {/* Principles + Telemetry */}
      <div className="space-y-4">
        <p className="text-[13px] leading-[1.6] text-[#3F3F46]">{data.frictionNote}</p>
        <dl className="grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Context Switches
            </dt>
            <dd
              data-testid="hci-demo-switches"
              className="mt-1 font-mono text-[17px] font-medium text-[#0A0A0A] tabular-nums"
            >
              {data.contextSwitches}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Branch Visibility
            </dt>
            <dd className="mt-1 font-mono text-[14px] font-medium text-[#0A0A0A] tabular-nums">
              {data.parallelBranches}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Artifact State
            </dt>
            <dd className="mt-1.5 font-mono text-[12px] text-[#52525B]">{data.artifactClarity}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function MetaCognitionDemo() {
  const [threshold, setThreshold] = useState<number>(0.5);
  const sim = evaluateEpistemicCalibration(threshold);

  return (
    <div data-testid="demo-meta-cognition" className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#71717A] uppercase">
            Interactive Model · 04
          </p>
          <h4 className="mt-1 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#0A0A0A]">
            Epistemic Calibration &amp; Action Routing
          </h4>
        </div>

        <div className="inline-flex rounded-lg border border-[#E5E7EB] bg-white p-0.5">
          {[
            { label: 'Strict', value: 0.25 },
            { label: 'Balanced', value: 0.5 },
            { label: 'Permissive', value: 0.75 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              aria-pressed={Math.abs(threshold - preset.value) < 0.03}
              onClick={() => setThreshold(preset.value)}
              className={cn(
                'rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
                Math.abs(threshold - preset.value) < 0.03
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Threshold Slider */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="meta-cognition-threshold-slider"
            className="font-mono text-[11px] tracking-[0.06em] text-[#71717A] uppercase"
          >
            Uncertainty Tolerance Threshold (τ)
          </label>
          <span
            data-testid="meta-demo-threshold"
            className="font-mono text-[13px] font-medium text-[#0A0A0A] tabular-nums"
          >
            τ = {sim.threshold.toFixed(2)}
          </span>
        </div>

        <input
          id="meta-cognition-threshold-slider"
          type="range"
          min={0.15}
          max={0.85}
          step={0.05}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          aria-label="Uncertainty calibration threshold"
          className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB] accent-[#0A0A0A]"
        />

        {/* Deterministic Probe Routing Table */}
        <ul className="mt-5 divide-y divide-[#F1F1F3] border-t border-[#EAECEF]">
          {sim.probes.map((probe) => (
            <li
              key={probe.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[13px]"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                  u={probe.uncertainty.toFixed(2)}
                </span>
                <span className="text-[#0A0A0A]">{probe.label}</span>
              </div>
              <span
                className={cn(
                  'font-mono text-[11px] whitespace-nowrap',
                  probe.band === 'clarify'
                    ? 'font-medium text-[#0A0A0A]'
                    : probe.band === 'self-critique'
                      ? 'text-[#52525B]'
                      : 'text-[#71717A]'
                )}
              >
                {probe.bandLabel}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Guidance & Calibration Metrics */}
      <div className="space-y-4">
        <p className="text-[13px] leading-[1.6] text-[#3F3F46]">{sim.primaryGuidance}</p>
        <dl className="grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Focal Route
            </dt>
            <dd
              data-testid="meta-demo-band"
              className="mt-1.5 font-mono text-[12px] font-medium text-[#0A0A0A]"
            >
              {sim.primaryBandLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Est. Error Catch
            </dt>
            <dd className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums">
              {sim.estimatedErrorCatchPct}%
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
              Human Escalation
            </dt>
            <dd className="mt-1 font-mono text-[18px] font-medium text-[#0A0A0A] tabular-nums">
              {sim.humanInterruptionPct}%
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function ResearchConceptDemoStage({ domainId }: { domainId: ResearchDomainId }) {
  switch (domainId) {
    case 'agent-frameworks':
      return <AgentFrameworksDemo />;
    case 'llms-world-models':
      return <WorldModelsDriftDemo />;
    case 'hci-innovation':
      return <HciSurfaceDemo />;
    case 'meta-cognition':
      return <MetaCognitionDemo />;
  }
}
