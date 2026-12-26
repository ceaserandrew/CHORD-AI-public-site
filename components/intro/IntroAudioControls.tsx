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
      {/* Subtle chapter caption (desktop) with high-contrast warm-ivory backing */}
      <div
        className={cn(
          'pointer-events-none hidden min-h-[40px] items-center gap-2.5 rounded-md border px-3.5 py-2 shadow-xs transition-colors duration-300 sm:flex',
          isDarkSurface
            ? 'border-white/15 bg-black/75'
            : 'border-ink/12 bg-[#FAF7F0]/94'
        )}
      >
        <span
          className={cn(
            'text-xs font-medium transition-colors duration-300',
            isDarkSurface ? 'text-intro-ivory/90' : 'text-ink'
          )}
        >
          {actTitle}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'h-px w-4 transition-colors duration-300',
            isDarkSurface ? 'bg-intro-ivory/35' : 'bg-ink/30'
          )}
        />
        <span
          className={cn(
            'font-mono text-xs font-medium tabular-nums transition-colors duration-300',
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
            'inline-flex h-10 w-10 items-center justify-center rounded-md border shadow-xs transition-colors duration-150',
            isDarkSurface
              ? 'border-white/15 bg-black/75 text-intro-ivory/85 hover:border-white/35 hover:text-intro-ivory'
              : 'border-ink/12 bg-[#FAF7F0]/94 text-ink hover:border-ink/35'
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
          'inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shadow-xs transition-colors duration-150',
          isDarkSurface
            ? voiceEnabled
              ? 'border-intro-brass/60 bg-black/80 text-intro-ivory hover:border-intro-brass'
              : 'border-white/18 bg-black/75 text-intro-muted hover:border-white/35 hover:text-intro-ivory'
            : voiceEnabled
              ? 'border-accent/60 bg-[#FAF7F0] text-ink hover:border-accent'
              : 'border-ink/15 bg-[#FAF7F0]/94 text-ink hover:border-ink/35'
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
