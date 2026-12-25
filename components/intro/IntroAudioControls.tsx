'use client';

import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { VoiceEngineStatus } from '@/lib/intro/audioEngine';
import { cn } from '@/lib/utils';

interface IntroAudioControlsProps {
  voiceEnabled: boolean;
  voiceStatus: VoiceEngineStatus;
  tone: 'light' | 'dark';
  actCode: string;
  actTitle: string;
  onToggleVoice: () => void;
  onReplayActVoice: () => void;
}

export function IntroAudioControls({
  voiceEnabled,
  voiceStatus,
  tone,
  actCode,
  actTitle,
  onToggleVoice,
  onReplayActVoice,
}: IntroAudioControlsProps) {
  const isDarkSurface = tone === 'dark';

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-3 sm:bottom-8 sm:right-10">
      {/* Subtle chapter caption (desktop) */}
      <div className="pointer-events-none hidden items-center gap-2.5 sm:flex">
        <span
          className={cn(
            'text-xs transition-colors duration-300',
            isDarkSurface ? 'text-intro-muted' : 'text-ink-muted'
          )}
        >
          {actTitle}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'h-px w-5 transition-colors duration-300',
            isDarkSurface ? 'bg-intro-ivory/25' : 'bg-ink/20'
          )}
        />
        <span
          className={cn(
            'font-mono text-xs tabular-nums transition-colors duration-300',
            isDarkSurface ? 'text-intro-ivory' : 'text-ink'
          )}
        >
          {actCode} / 12
        </span>
      </div>

      {/* Replay current act narration when voice is active */}
      {voiceEnabled && (
        <button
          type="button"
          onClick={onReplayActVoice}
          aria-label="Replay current act narration"
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors duration-150',
            isDarkSurface
              ? 'border-white/15 bg-black/25 text-intro-ivory/80 hover:border-white/35 hover:text-intro-ivory'
              : 'border-ink/15 bg-canvas/75 text-ink-secondary hover:border-ink/35 hover:text-ink'
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {/* Primary voice narration toggle */}
      <button
        type="button"
        onClick={onToggleVoice}
        aria-pressed={voiceEnabled}
        aria-label={voiceEnabled ? 'Mute voice narration' : 'Enable voice narration'}
        className={cn(
          'inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap backdrop-blur-sm transition-colors duration-150',
          isDarkSurface
            ? voiceEnabled
              ? 'border-intro-brass/60 bg-black/45 text-intro-ivory hover:border-intro-brass'
              : 'border-white/18 bg-black/30 text-intro-muted hover:border-white/35 hover:text-intro-ivory'
            : voiceEnabled
              ? 'border-accent/55 bg-canvas/85 text-ink hover:border-accent'
              : 'border-ink/18 bg-canvas/75 text-ink-secondary hover:border-ink/35 hover:text-ink'
        )}
      >
        {voiceEnabled ? (
          <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>
          {!voiceEnabled
            ? 'Voice Off'
            : voiceStatus === 'speaking'
              ? 'Speaking'
              : voiceStatus === 'loading'
                ? 'Preparing'
                : 'Voice On'}
        </span>
      </button>
    </div>
  );
}
