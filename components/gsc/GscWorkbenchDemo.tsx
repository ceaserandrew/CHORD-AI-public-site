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
  GSC_WORKBENCH_DURATION_SEC,
  GSC_WORKBENCH_TRACKS,
  resolveGscWorkbenchState,
  type GscWorkbenchTrackTone,
} from '@/lib/gscData';
import { cn } from '@/lib/utils';

const TRACK_COLORS: Record<GscWorkbenchTrackTone, string> = {
  emerald: '#4ade80',
  amber: '#f59e0b',
  sky: '#38bdf8',
  violet: '#a78bfa',
  rose: '#f472b6',
  teal: '#2dd4bf',
};

const GRAPH_NODES = [
  { id: 'session', label: 'Session', px: 50, py: 34, tx: 48, ty: 28 },
  { id: 'uri', label: 'URI', px: 112, py: 52, tx: 108, ty: 38 },
  { id: 'branchA', label: 'Diff #A', px: 82, py: 92, tx: 76, ty: 82 },
  { id: 'branchB', label: 'Diff #B', px: 144, py: 104, tx: 140, ty: 88 },
  { id: 'gate', label: 'Gate', px: 196, py: 84, tx: 198, ty: 66 },
  { id: 'project', label: 'Project', px: 232, py: 52, tx: 238, ty: 38 },
  { id: 'org', label: 'Org', px: 270, py: 28, tx: 272, ty: 22 },
] as const;

const GRAPH_EDGES = [
  { id: 'session-uri', from: 'session', to: 'uri' },
  { id: 'uri-branchA', from: 'uri', to: 'branchA' },
  { id: 'uri-branchB', from: 'uri', to: 'branchB' },
  { id: 'branchB-gate', from: 'branchB', to: 'gate' },
  { id: 'gate-project', from: 'gate', to: 'project' },
  { id: 'uri-project', from: 'uri', to: 'project' },
  { id: 'project-org', from: 'project', to: 'org' },
] as const;

export function GscWorkbenchDemo() {
  const [timeSec, setTimeSec] = useState<number>(6.4);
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
        if (next >= GSC_WORKBENCH_DURATION_SEC) {
          return 0;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const resolved = resolveGscWorkbenchState(timeSec);
  const { stage } = resolved;
  const activeNodeSet = new Set(stage.activeNodeIds);
  const activeEdgeSet = new Set(stage.activeEdgeIds);
  const activeEventSet = new Set(resolved.activeEventIds);

  const handleSeekTo = (targetSec: number) => {
    setTimeSec(targetSec);
  };

  return (
    <div
      data-testid="gsc-workbench-demo"
      className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#07080B] bg-[radial-gradient(ellipse_80%_35%_at_50%_0%,rgba(125,211,252,0.045),transparent_70%)] p-6 sm:p-8"
    >
      {/* 1px Top-Edge Optical Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Instrument Header */}
      <div className="max-w-2xl">
        <h3 className="font-serif text-[1.45rem] font-normal tracking-[-0.02em] text-[#F5F5F4] sm:text-[1.75rem]">
          Reconstructing a multi-runtime GSC memory lifecycle
        </h3>
        <p className="mt-2.5 font-serif text-[0.98rem] leading-[1.68] text-[#A1A1AA]">
          Play or scrub through a live Global Shared Context cycle to observe
          session writes, O(1) URI hydration, optimistic branch conflicts,
          superseded archival, and atomic promotion into organization grammar.
        </p>
      </div>

      {/* Multi-Pane Visual Workbench (Left Main Stage + Right 2 Inspector Panes) */}
      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Main Stage: Active Protocol Operation & Envelope */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0C10] p-5 lg:col-span-8 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3.5">
              <span className="font-sans text-xs font-medium text-[#E4E4E7]">
                Active Protocol State
              </span>
              <span
                data-testid="gsc-workbench-phase"
                className="font-mono text-xs tabular-nums text-[#7DD3FC]"
              >
                {stage.phaseLabel}
              </span>
            </div>

            <p className="mt-4 font-serif text-[1.2rem] font-normal leading-snug text-[#F5F5F4] sm:text-[1.32rem]">
              {stage.headline}
            </p>

            {/* Live Protocol Actor Trace */}
            <div className="mt-4 rounded-lg border border-white/[0.07] bg-black/45 p-4">
              <p className="font-sans text-[11px] font-medium tracking-[0.02em] text-[#7A7A85]">
                {stage.dialogueActor}
              </p>
              <p className="mt-2 font-serif text-[0.98rem] italic leading-[1.68] text-[#E4E4E7]">
                {stage.dialogueBody}
              </p>
            </div>
          </div>

          {/* Synchronized Structured URI Revision Block */}
          <div className="mt-5 rounded-lg border border-white/[0.07] bg-[#060709] p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium text-[#D4D4D8]">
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
                {graphView === 'perspective'
                  ? 'Perspective strata'
                  : 'Top-down strata'}
              </span>
              <button
                type="button"
                onClick={() =>
                  setGraphView((v) =>
                    v === 'perspective' ? 'top' : 'perspective'
                  )
                }
                aria-label="Switch GSC context graph projection"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-black/50 text-[#D4D4D8] transition-colors hover:border-white/25 hover:bg-black/80 hover:text-white"
              >
                {graphView === 'perspective' ? (
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <svg
              viewBox="0 0 300 132"
              className="mt-2 h-[132px] w-full"
              role="img"
              aria-label="Synchronized Global Shared Context node graph"
            >
              {graphView === 'perspective' ? (
                <polygon
                  points="26,34 260,18 282,104 48,118"
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              ) : (
                <rect
                  x="22"
                  y="12"
                  width="264"
                  height="100"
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
                  const x1 =
                    graphView === 'perspective' ? fromNode.px : fromNode.tx;
                  const y1 =
                    graphView === 'perspective' ? fromNode.py : fromNode.ty;
                  const x2 =
                    graphView === 'perspective' ? toNode.px : toNode.tx;
                  const y2 =
                    graphView === 'perspective' ? toNode.py : toNode.ty;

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

          {/* Pane 2: Protocol Invariant Checks */}
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#090B0E] p-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-sans text-xs font-medium text-[#E4E4E7]">
                Protocol verification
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
                      check.state === 'pending'
                        ? 'text-[#7A7A85]'
                        : 'text-[#E4E4E7]'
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
          aria-label={
            isPlaying ? 'Pause GSC lifecycle replay' : 'Play GSC lifecycle replay'
          }
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 font-sans text-xs font-medium text-[#F5F5F4] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:bg-white/[0.09]"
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
          <label htmlFor="gsc-timeline-scrubber" className="sr-only">
            Scrub GSC lifecycle timeline
          </label>
          <input
            id="gsc-timeline-scrubber"
            type="range"
            min={0}
            max={GSC_WORKBENCH_DURATION_SEC}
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
              'inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-xs font-medium whitespace-nowrap transition-colors',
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
            aria-label="Reset GSC lifecycle timeline"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-transparent text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 6-Track Interactive GSC Event Timeline */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-sans text-xs font-medium text-white">
            Protocol lifecycle timeline
          </p>
          <p className="font-sans text-xs text-[#71717A]">
            Select any event span or marker to inspect that memory state.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto pb-1">
          <div className="min-w-[600px]">
            <svg
              viewBox="0 0 840 198"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Six-track interactive GSC protocol lifecycle timeline"
            >
              <line
                x1="146"
                y1="6"
                x2="146"
                y2="192"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              {/* Live vertical playhead */}
              <line
                x1={152 + (resolved.progressPercent / 100) * 676}
                y1="6"
                x2={152 + (resolved.progressPercent / 100) * 676}
                y2="192"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.25"
              />

              {GSC_WORKBENCH_TRACKS.map((track, idx) => {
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
                      x1="146"
                      y1={y}
                      x2="832"
                      y2={y}
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="1"
                    />

                    {track.events.map((ev) => {
                      const xStart =
                        152 +
                        (ev.startSec / GSC_WORKBENCH_DURATION_SEC) * 676;
                      const isActive = activeEventSet.has(ev.id);

                      if (ev.endSec !== undefined) {
                        const xEnd =
                          152 +
                          (ev.endSec / GSC_WORKBENCH_DURATION_SEC) * 676;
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
          aria-label="Jump to GSC lifecycle phase"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {[
            { label: '01 Session Write', sec: 1.5 },
            { label: '02 URI Hydration', sec: 6.4 },
            { label: '03 Conflict Gate', sec: 11.4 },
            { label: '04 Supersede', sec: 19.2 },
            { label: '05 Org Promotion', sec: 24.5 },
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
                  'cursor-pointer rounded-md border px-2.5 py-1.5 font-mono text-[11px] tabular-nums transition-colors whitespace-nowrap shrink-0',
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
