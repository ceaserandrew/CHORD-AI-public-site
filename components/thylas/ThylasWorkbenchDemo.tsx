'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CircleDashed,
  Layers,
  LoaderCircle,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Share2,
} from 'lucide-react';
import {
  WORKBENCH_DURATION_SEC,
  WORKBENCH_TRACKS,
  resolveWorkbenchState,
  type WorkbenchTrackTone,
} from '@/lib/thylasData';
import { cn } from '@/lib/utils';

const TRACK_COLORS: Record<WorkbenchTrackTone, string> = {
  emerald: '#4ade80',
  amber: '#f59e0b',
  sky: '#38bdf8',
  violet: '#a78bfa',
  rose: '#f472b6',
  teal: '#2dd4bf',
};

const GRAPH_NODES = [
  { id: 'intent', label: 'Intent', px: 54, py: 32, tx: 52, ty: 26 },
  { id: 'spec', label: 'Spec', px: 112, py: 44, tx: 108, ty: 26 },
  { id: 'gsc', label: 'GSC', px: 162, py: 72, tx: 160, ty: 56 },
  { id: 'wamA', label: 'ω-1', px: 82, py: 88, tx: 78, ty: 78 },
  { id: 'wamB', label: 'ω-2', px: 138, py: 106, tx: 136, ty: 88 },
  { id: 'gate', label: 'Gate', px: 204, py: 92, tx: 212, ty: 68 },
  { id: 'artifact', label: 'Artifact', px: 252, py: 60, tx: 262, ty: 42 },
] as const;

const GRAPH_EDGES = [
  { id: 'intent-spec', from: 'intent', to: 'spec' },
  { id: 'spec-gsc', from: 'spec', to: 'gsc' },
  { id: 'gsc-wamA', from: 'gsc', to: 'wamA' },
  { id: 'gsc-wamB', from: 'gsc', to: 'wamB' },
  { id: 'wamB-gate', from: 'wamB', to: 'gate' },
  { id: 'gate-artifact', from: 'gate', to: 'artifact' },
  { id: 'gsc-artifact', from: 'gsc', to: 'artifact' },
] as const;

export function ThylasWorkbenchDemo() {
  const [timeSec, setTimeSec] = useState<number>(6.2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showVeins, setShowVeins] = useState<boolean>(true);
  const [graphView, setGraphView] = useState<'perspective' | 'top'>('perspective');

  useEffect(() => {
    if (!isPlaying) return;

    let lastNow = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - lastNow) * 0.001);
      lastNow = now;
      setTimeSec((prev) => {
        const next = prev + dt;
        if (next >= WORKBENCH_DURATION_SEC) {
          return 0;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const resolved = resolveWorkbenchState(timeSec);
  const { stage } = resolved;
  const activeNodeSet = new Set(stage.activeNodeIds);
  const activeEdgeSet = new Set(stage.activeEdgeIds);
  const activeEventSet = new Set(resolved.activeEventIds);

  const handleSeekTo = (targetSec: number) => {
    setTimeSec(targetSec);
  };

  return (
    <div
      data-testid="thylas-workbench-demo"
      className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#07080B] bg-[radial-gradient(ellipse_80%_35%_at_50%_0%,rgba(255,255,255,0.035),transparent_70%)] p-6 sm:p-8"
    >
      {/* 1px Top-Edge Optical Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Instrument Header */}
      <div className="max-w-2xl">
        <h3 className="font-serif text-[1.45rem] font-normal tracking-[-0.02em] text-[#F5F5F4] sm:text-[1.75rem]">
          Reconstructing a long-horizon workspace session
        </h3>
        <p className="mt-2.5 font-serif text-[0.98rem] leading-[1.68] text-[#A1A1AA]">
          Play or scrub through a live Thylas session to watch human intent,
          addressable GSC context veins, parallel WAM branches, and verification
          gates synchronize into a durable artifact.
        </p>
      </div>

      {/* Multi-Pane Visual Workbench (Left Main Stage + Right 2 Inspector Panes) */}
      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Main Stage: Active Workspace & Living Artifact */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0C10] p-5 lg:col-span-8 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3.5">
              <span className="font-sans text-xs font-medium text-[#E4E4E7]">
                Active Workspace
              </span>
              <span className="font-mono text-xs tabular-nums text-[#7DD3FC]">
                {stage.phaseLabel}
              </span>
            </div>

            <p className="mt-4 font-serif text-[1.2rem] font-normal leading-snug text-[#F5F5F4] sm:text-[1.32rem]">
              {stage.headline}
            </p>

            {/* Live Dialogue Turn */}
            <div className="mt-4 rounded-lg border border-white/[0.07] bg-black/45 p-4">
              <p className="font-sans text-[11px] font-medium tracking-[0.02em] text-[#7A7A85]">
                {stage.dialogueActor}
              </p>
              <p className="mt-2 font-serif text-[0.98rem] italic leading-[1.68] text-[#E4E4E7]">
                {stage.dialogueBody}
              </p>
            </div>
          </div>

          {/* Synchronized Structured Artifact Block */}
          <div className="mt-5 rounded-lg border border-white/[0.07] bg-[#060709] p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-sans text-xs font-medium text-[#D4D4D8]">
                {stage.artifactTitle}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[#7A7A85]">
                t = {resolved.clockLabel}
              </span>
            </div>
            <ul className="mt-3 space-y-2 font-mono text-xs leading-relaxed text-[#C8C8CE]">
              {stage.artifactLines.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7DD3FC]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Stacked Inspector Panes */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Pane 1: Synchronized GSC Context Graph */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C10] bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.08),transparent_72%)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-xs font-medium text-[#E4E4E7]">
                {graphView === 'perspective' ? 'Perspective graph' : 'Top-down graph'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setGraphView((v) =>
                      v === 'perspective' ? 'top' : 'perspective'
                    )
                  }
                  aria-label="Switch context graph projection"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-black/50 text-[#D4D4D8] transition-colors hover:border-white/25 hover:bg-black/80 hover:text-white"
                >
                  {graphView === 'perspective' ? (
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <svg
              viewBox="0 0 300 132"
              className="mt-2 h-[132px] w-full"
              role="img"
              aria-label="Synchronized Global Shared Context node graph"
            >
              {/* Subtle architectural reference plane */}
              {graphView === 'perspective' ? (
                <polygon
                  points="32,36 248,22 276,104 54,118"
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              ) : (
                <rect
                  x="26"
                  y="14"
                  width="252"
                  height="98"
                  rx="4"
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              )}

              {/* Memory Vein Edges */}
              {showVeins &&
                GRAPH_EDGES.map((edge) => {
                  const fromNode = GRAPH_NODES.find((n) => n.id === edge.from)!;
                  const toNode = GRAPH_NODES.find((n) => n.id === edge.to)!;
                  const isActive = activeEdgeSet.has(edge.id);
                  const x1 = graphView === 'perspective' ? fromNode.px : fromNode.tx;
                  const y1 = graphView === 'perspective' ? fromNode.py : fromNode.ty;
                  const x2 = graphView === 'perspective' ? toNode.px : toNode.tx;
                  const y2 = graphView === 'perspective' ? toNode.py : toNode.ty;

                  return (
                    <line
                      key={edge.id}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isActive ? '#7dd3fc' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isActive ? 1.85 : 1}
                    />
                  );
                })}

              {/* Context Nodes */}
              {GRAPH_NODES.map((node) => {
                const isActive = activeNodeSet.has(node.id);
                const cx = graphView === 'perspective' ? node.px : node.tx;
                const cy = graphView === 'perspective' ? node.py : node.ty;

                return (
                  <g key={node.id}>
                    {isActive && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="9"
                        fill="rgba(125, 211, 252, 0.2)"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 4.2 : 3}
                      fill={isActive ? '#f5f5f4' : 'rgba(255,255,255,0.34)'}
                    />
                    <text
                      x={cx}
                      y={cy + 14}
                      textAnchor="middle"
                      fill={isActive ? '#f5f5f4' : 'rgba(255,255,255,0.44)'}
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="8.5"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Pane 2: Verification & Branch State */}
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#090B0E] p-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-sans text-xs font-medium text-[#E4E4E7]">
                Verification state
              </span>
              <span className="font-mono text-[11px] text-[#7A7A85]">
                {stage.activeBranchLabel}
              </span>
            </div>

            <ul className="mt-3.5 space-y-2.5">
              {stage.checks.map((check) => (
                <li
                  key={check.label}
                  className="flex items-center gap-2.5 font-sans text-xs text-[#E4E4E7]"
                >
                  {check.state === 'verified' ? (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                  ) : check.state === 'running' ? (
                    <LoaderCircle
                      className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleDashed
                      className="h-3.5 w-3.5 shrink-0 text-[#52525B]"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={
                      check.state === 'pending' ? 'text-[#7A7A85]' : 'text-[#E4E4E7]'
                    }
                  >
                    {check.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Playback & Scrubber Bar */}
      <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'Pause session replay' : 'Play session replay'}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 font-sans text-xs font-medium text-[#F5F5F4] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:bg-white/[0.09]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>

        <div className="flex min-w-[160px] flex-1 items-center gap-3">
          <label htmlFor="thylas-timeline-scrubber" className="sr-only">
            Scrub workspace timeline
          </label>
          <input
            id="thylas-timeline-scrubber"
            type="range"
            min={0}
            max={WORKBENCH_DURATION_SEC}
            step={0.1}
            value={Number(resolved.timeSec.toFixed(1))}
            onChange={(e) => {
              setIsPlaying(false);
              handleSeekTo(Number(e.target.value));
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-white"
          />
          <span className="font-mono text-xs tabular-nums text-[#A1A1AA] whitespace-nowrap shrink-0">
            {resolved.clockLabel} / {resolved.durationLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowVeins((v) => !v)}
            aria-pressed={showVeins}
            className={cn(
              'inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-xs font-medium whitespace-nowrap transition-colors',
              showVeins
                ? 'border-white/25 bg-white/10 text-white'
                : 'border-white/12 bg-transparent text-[#A1A1AA] hover:text-white'
            )}
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showVeins ? 'Context veins on' : 'Context veins off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              handleSeekTo(0);
            }}
            aria-label="Reset session timeline"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-transparent text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 6-Track Interactive Event Timeline */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-sans text-xs font-medium text-white">
            Execution timeline
          </p>
          <p className="font-sans text-xs text-[#71717A]">
            Select any marker to inspect that workspace state.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto pb-1">
          <div className="min-w-[600px]">
            <svg
              viewBox="0 0 840 198"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Six-track interactive Thylas execution timeline"
            >
              {/* Left axis spine */}
              <line
                x1="138"
                y1="6"
                x2="138"
                y2="192"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              {/* Live vertical playhead */}
              <line
                x1={144 + (resolved.progressPercent / 100) * 684}
                y1="6"
                x2={144 + (resolved.progressPercent / 100) * 684}
                y2="192"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.25"
              />

              {WORKBENCH_TRACKS.map((track, idx) => {
                const y = 20 + idx * 31;
                const color = TRACK_COLORS[track.tone];

                return (
                  <g key={track.id}>
                    <text
                      x="0"
                      y={y + 4}
                      fill="#A1A1AA"
                      fontFamily="DM Sans, sans-serif"
                      fontSize="12"
                    >
                      {track.label}
                    </text>

                    <line
                      x1="138"
                      y1={y}
                      x2="832"
                      y2={y}
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="1"
                    />

                    {track.events.map((ev) => {
                      const xStart =
                        144 + (ev.startSec / WORKBENCH_DURATION_SEC) * 684;
                      const isActive = activeEventSet.has(ev.id);

                      if (ev.endSec !== undefined) {
                        const xEnd =
                          144 + (ev.endSec / WORKBENCH_DURATION_SEC) * 684;
                        const rectWidth = Math.max(14, xEnd - xStart);

                        return (
                          <g
                            key={ev.id}
                            className="cursor-pointer"
                            onClick={() => {
                              setIsPlaying(false);
                              handleSeekTo(ev.startSec);
                            }}
                          >
                            <title>
                              {`${track.label}: ${ev.label} (${ev.startSec.toFixed(1)}s)`}
                            </title>
                            {isActive && (
                              <rect
                                x={xStart - 3}
                                y={y - 6.5}
                                width={rectWidth + 6}
                                height="13"
                                rx="6.5"
                                fill="none"
                                stroke="#ffffff"
                                strokeOpacity="0.65"
                                strokeWidth="1.1"
                              />
                            )}
                            <rect
                              x={xStart}
                              y={y - 3.5}
                              width={rectWidth}
                              height="7"
                              rx="3.5"
                              fill={color}
                              fillOpacity={isActive ? 1 : 0.72}
                            />
                          </g>
                        );
                      }

                      return (
                        <g
                          key={ev.id}
                          className="cursor-pointer"
                          onClick={() => {
                            setIsPlaying(false);
                            handleSeekTo(ev.startSec);
                          }}
                        >
                          <title>
                            {`${track.label}: ${ev.label} (${ev.startSec.toFixed(1)}s)`}
                          </title>
                          {/* Larger transparent click target */}
                          <circle cx={xStart} cy={y} r="10" fill="transparent" />
                          {isActive && (
                            <circle
                              cx={xStart}
                              cy={y}
                              r="7"
                              fill="none"
                              stroke="#ffffff"
                              strokeOpacity="0.7"
                              strokeWidth="1.1"
                            />
                          )}
                          <circle
                            cx={xStart}
                            cy={y}
                            r={isActive ? 4 : 3.1}
                            fill={color}
                            fillOpacity={isActive ? 1 : 0.78}
                          />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Accessible quick-jump chapter buttons for keyboard & touch users */}
        <div
          role="group"
          aria-label="Jump to session phase"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {[
            { label: '01 Intent', sec: 1.2 },
            { label: '02 GSC + WAM', sec: 6.2 },
            { label: '03 Gate #1', sec: 11.6 },
            { label: '04 Synthesis', sec: 16.4 },
            { label: '05 Commit', sec: 25.2 },
          ].map((jump) => {
            const active = Math.abs(resolved.timeSec - jump.sec) < 2.2;
            return (
              <button
                key={jump.label}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  handleSeekTo(jump.sec);
                }}
                className={cn(
                  'rounded-md border px-2.5 py-1.5 font-mono text-[11px] tabular-nums transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'border-white/30 bg-white/12 text-white'
                    : 'border-white/10 bg-transparent text-[#A1A1AA] hover:border-white/20 hover:text-white'
                )}
              >
                {jump.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
