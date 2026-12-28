'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Database,
  Folder,
  FolderKanban,
  Home,
  Layers,
  Mic,
  PanelLeft,
  Plus,
  RotateCw,
  ShieldCheck,
  SquarePen,
  Workflow,
} from 'lucide-react';
import {
  BUSINESS_PLATFORM_PILLARS,
  resolvePillarById,
  resolveThreadPreview,
  type BusinessPillarId,
} from '@/lib/businessData';
import { cn } from '@/lib/utils';

const PILLAR_ICONS: Record<BusinessPillarId, typeof Layers> = {
  thylas: Layers,
  gsc: Database,
  wam: Workflow,
};

export function BusinessPlatformShowcase() {
  const [pillarId, setPillarId] = useState<BusinessPillarId>('thylas');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [promptText, setPromptText] = useState<string>('');

  const pillar = resolvePillarById(pillarId);
  const activeThread = selectedThreadId
    ? resolveThreadPreview(pillar.id, selectedThreadId)
    : null;

  const handleSelectPillar = (nextPillar: BusinessPillarId) => {
    setPillarId(nextPillar);
    setSelectedThreadId(null);
    setPromptText('');
  };

  const handleSubmitPrompt = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = promptText.trim().toLowerCase();
    if (!cleaned) {
      setSelectedThreadId(pillar.threads[0].id);
      return;
    }
    const matched = pillar.threads.find(
      (t) =>
        t.title.toLowerCase().includes(cleaned) ||
        t.responseTitle.toLowerCase().includes(cleaned)
    );
    setSelectedThreadId(matched ? matched.id : pillar.threads[0].id);
  };

  return (
    <section
      aria-label="CHORD AI complete business platform"
      data-testid="business-platform-section"
      className="bg-white py-20 text-[#0A0A0A] sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Header & 3-Pillar Pill Switcher */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-sans text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
            A complete AI platform for business
          </h2>

          {/* Segmented Pill Switcher */}
          <div className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label="CHORD Business platform pillars"
              className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] bg-white p-1.5"
            >
              {BUSINESS_PLATFORM_PILLARS.map((item) => {
                const Icon = PILLAR_ICONS[item.id];
                const active = item.id === pillar.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectPillar(item.id)}
                    className={cn(
                      'inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 font-sans text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      active
                        ? 'bg-[#F3F4F6] text-[#0A0A0A]'
                        : 'text-[#525252] hover:text-[#0A0A0A]'
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-[54ch] font-sans text-[15px] leading-[1.6] text-[#404040]">
            {pillar.summary}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 font-sans text-sm font-medium text-[#0A0A0A]">
            <Link
              href={pillar.pricingHref}
              className="border-b border-[#0A0A0A] pb-0.5 transition-colors hover:border-[#1FA3FF] hover:text-[#1FA3FF]"
            >
              {pillar.pricingLabel}
            </Link>
            <span aria-hidden="true" className="text-[#D4D4D4]">
              |
            </span>
            <Link
              href={pillar.learnMoreHref}
              className="inline-flex items-center gap-0.5 border-b border-[#0A0A0A] pb-0.5 transition-colors hover:border-[#1FA3FF] hover:text-[#1FA3FF]"
            >
              <span>{pillar.learnMoreLabel}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Floating macOS-Style Interactive Desktop Workspace Window */}
        <div
          data-testid="business-macos-window"
          className="mx-auto mt-14 max-w-[1040px] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_24px_64px_rgba(0,0,0,0.08)]"
        >
          {/* macOS Window Title Bar */}
          <div className="flex items-center justify-between border-b border-[#F0F0F0] bg-[#FAFAFA] px-4 py-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="hidden items-center gap-2 text-[#A3A3A3] sm:flex">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                <PanelLeft className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </div>
            <span className="font-mono text-[11px] text-[#737373]">
              {pillar.workspaceAppTitle} · {pillar.projectName}
            </span>
            <div className="w-12" aria-hidden="true" />
          </div>

          {/* Window Body: Icon Rail + Thread Sidebar + Main Interactive Canvas */}
          <div className="grid min-h-[500px] grid-cols-1 md:grid-cols-[48px_228px_1fr]">
            {/* Far-Left Compact Icon Rail */}
            <div className="hidden flex-col items-center justify-between border-r border-[#F0F0F0] bg-[#FAFAFA]/60 py-4 md:flex">
              <div className="flex flex-col items-center gap-3 text-[#525252]">
                <button
                  type="button"
                  onClick={() => setSelectedThreadId(null)}
                  aria-label="Workspace home"
                  className={cn(
                    'flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors',
                    !activeThread
                      ? 'bg-[#EAEAEA] text-[#0A0A0A]'
                      : 'hover:bg-[#F0F0F0]'
                  )}
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedThreadId(pillar.threads[0].id)}
                  aria-label="Inspect project threads"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-[#F0F0F0]"
                >
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedThreadId(
                      pillar.threads[1]?.id ?? pillar.threads[0].id
                    )
                  }
                  aria-label="Inspect recent history"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-[#F0F0F0]"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedThreadId(null)}
                  aria-label="Reset workspace preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-[#F0F0F0]"
                >
                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D4ED8] font-sans text-[10px] font-semibold text-white"
              >
                MC
              </span>
            </div>

            {/* Sidebar: Projects & Threads */}
            <aside
              aria-label="Workspace sidebar"
              className="border-b border-[#F0F0F0] bg-[#FCFCFC] p-4 md:border-b-0 md:border-r"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-[#0A0A0A]">
                  <span>{pillar.workspaceAppTitle}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedThreadId(null);
                  setPromptText('');
                }}
                className="mt-3.5 flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left font-sans text-xs font-medium text-[#262626] transition-colors hover:bg-[#F0F0F0]"
              >
                <SquarePen className="h-3.5 w-3.5 text-[#525252]" aria-hidden="true" />
                <span>New session</span>
              </button>

              <div className="mt-5">
                <p className="px-2 font-sans text-[11px] font-medium text-[#8C8C8C]">
                  Projects
                </p>
                <div className="mt-1.5 flex items-center gap-2 rounded-lg bg-[#F3F4F6]/80 px-2 py-1.5 font-sans text-xs font-medium text-[#0A0A0A]">
                  <Folder className="h-3.5 w-3.5 text-[#525252]" aria-hidden="true" />
                  <span className="truncate">{pillar.projectName}</span>
                </div>
              </div>

              <div className="mt-5">
                <p className="px-2 font-sans text-[11px] font-medium text-[#8C8C8C]">
                  Threads
                </p>
                <ul className="mt-1.5 space-y-0.5">
                  {pillar.threads.map((thread) => {
                    const isCurrent = activeThread?.id === thread.id;
                    return (
                      <li key={thread.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedThreadId(thread.id)}
                          aria-pressed={isCurrent}
                          className={cn(
                            'w-full cursor-pointer truncate rounded-lg px-2 py-1.5 text-left font-sans text-xs transition-colors',
                            isCurrent
                              ? 'bg-[#EFEFEF] font-medium text-[#0A0A0A]'
                              : 'text-[#404040] hover:bg-[#F5F5F5] hover:text-[#0A0A0A]'
                          )}
                        >
                          {thread.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Right Interactive Workspace Stage */}
            <div className="flex flex-col items-center justify-center bg-white p-6 sm:p-10">
              {!activeThread ? (
                <div className="w-full max-w-[460px]">
                  <h3 className="text-center font-sans text-[1.45rem] font-medium tracking-[-0.025em] text-[#0A0A0A]">
                    {pillar.promptHeadline}
                  </h3>

                  {/* Iconic Elevated Floating Prompt Composer */}
                  <form onSubmit={handleSubmitPrompt} className="mt-6">
                    <div className="rounded-2xl border border-[#E5E5E5] bg-white p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.04)]">
                      <label htmlFor="workspace-preview-input" className="sr-only">
                        {pillar.promptPlaceholder}
                      </label>
                      <input
                        id="workspace-preview-input"
                        type="text"
                        value={promptText}
                        onChange={(e) => setPromptText(e.target.value)}
                        placeholder={pillar.promptPlaceholder}
                        className="w-full bg-transparent font-sans text-sm text-[#0A0A0A] placeholder:text-[#A3A3A3] focus:outline-none"
                      />

                      <div className="mt-5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs text-[#737373]">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#525252]"
                          >
                            <Plus className="h-4 w-4" />
                          </span>
                          <span className="inline-flex items-center gap-1 font-sans text-xs text-[#737373]">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{pillar.governanceLabel}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-7 w-7 items-center justify-center text-[#8C8C8C]"
                          >
                            <Mic className="h-3.5 w-3.5" />
                          </span>
                          <button
                            type="submit"
                            aria-label="Run workspace preview prompt"
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-colors hover:bg-[#262626]"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Recessed Project Tray */}
                    <div className="mx-3 flex items-center gap-2 rounded-b-xl border-x border-b border-[#EFEFEF] bg-[#F8F8F8] px-3.5 py-2 font-sans text-xs text-[#525252]">
                      <Folder className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                      <span>Choose project · {pillar.projectName}</span>
                    </div>
                  </form>

                  {/* Quick Interactive Starter Prompts */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                    {pillar.quickPrompts.map((qp) => (
                      <button
                        key={qp.id}
                        type="button"
                        onClick={() => setSelectedThreadId(qp.threadId)}
                        className="cursor-pointer rounded-full border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1.5 font-sans text-xs text-[#404040] whitespace-nowrap transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                      >
                        {qp.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div
                  data-testid="workspace-active-thread-view"
                  className="w-full max-w-[540px] space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] pb-3.5">
                    <div>
                      <p className="font-mono text-[11.5px] text-[#1FA3FF]">
                        {activeThread.contextUri}
                      </p>
                      <h3 className="mt-1 font-sans text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        {activeThread.responseTitle}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#737373]">
                      {activeThread.statusLabel}
                    </span>
                  </div>

                  <p className="font-sans text-sm leading-[1.6] text-[#404040]">
                    {activeThread.responseSummary}
                  </p>

                  <ul className="space-y-2.5 rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-4">
                    {activeThread.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-[#262626]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedThreadId(null)}
                      className="cursor-pointer font-sans text-xs font-medium text-[#525252] underline-offset-4 hover:text-[#0A0A0A] hover:underline"
                    >
                      Back to composer
                    </button>
                    <Link
                      href={pillar.learnMoreHref}
                      className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0A0A0A] hover:text-[#1FA3FF]"
                    >
                      <span>Open {pillar.label} product page</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
