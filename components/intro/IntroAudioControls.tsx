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

  const voiceLabel = !voiceEnabled
    ? 'Enable voice narration'
    : voiceStatus === 'speaking'
      ? 'Mute voice narration (speaking)'
      : voiceStatus === 'loading'
        ? 'Mute voice narration (preparing)'
        : 'Mute voice narration';

  return (
    <div
      data-testid="intro-mini-controls"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5 sm:bottom-6 sm:right-7"
    >
      {/* Compact chapter index mini block (hover tooltip exposes act title) */}
      <div
        title={`${actCode} / 12 · ${actTitle}`}
        aria-label={`Chapter ${actCode} of 12: ${actTitle}`}
        className={cn(
          'inline-flex h-9 items-center justify-center rounded-[5px] border px-2 font-mono text-[11px] font-medium tracking-tight tabular-nums shadow-xs transition-colors duration-200 sm:h-8',
          isDarkSurface
            ? 'border-white/15 bg-black/75 text-intro-ivory'
            : 'border-ink/12 bg-[#FAF7F0]/94 text-ink'
        )}
      >
        <span className="sr-only">{actTitle}</span>
        <span>{actCode}</span>
        <span
          aria-hidden="true"
          className={cn(
            'mx-0.5 text-[10px]',
            isDarkSurface ? 'text-intro-ivory/45' : 'text-ink/40'
          )}
        >
          /
        </span>
        <span className={isDarkSurface ? 'text-intro-ivory/65' : 'text-ink/55'}>
          12
        </span>
      </div>

      {/* Compact square replay mini block (visible only while voice is enabled) */}
      {voiceEnabled && (
        <button
          type="button"
          onClick={onReplayActVoice}
          aria-label="Replay current act narration"
          title="Replay narration"
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-[5px] border shadow-xs transition-colors duration-150 sm:h-8 sm:w-8',
            isDarkSurface
              ? 'border-white/15 bg-black/75 text-intro-ivory/85 hover:border-white/35 hover:text-intro-ivory'
              : 'border-ink/12 bg-[#FAF7F0]/94 text-ink hover:border-ink/35'
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {/* Compact square voice narration toggle mini block */}
      <button
        type="button"
        onClick={onToggleVoice}
        aria-pressed={voiceEnabled}
        aria-label={voiceLabel}
        title={voiceLabel}
        className={cn(
          'inline-flex h-9 w-9 items-center justify-center rounded-[5px] border shadow-xs transition-colors duration-150 sm:h-8 sm:w-8',
          isDarkSurface
            ? voiceEnabled
              ? 'border-intro-brass/75 bg-intro-ivory text-ink hover:bg-white'
              : 'border-white/18 bg-black/75 text-intro-muted hover:border-white/35 hover:text-intro-ivory'
            : voiceEnabled
              ? 'border-ink bg-ink text-[#FAF7F0] hover:bg-ink/90'
              : 'border-ink/15 bg-[#FAF7F0]/94 text-ink hover:border-ink/35'
        )}
      >
        {voiceEnabled ? (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
