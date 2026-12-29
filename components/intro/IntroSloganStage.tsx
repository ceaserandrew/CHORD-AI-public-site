'use client';

import { useState } from 'react';
import { ArrowDown, Volume2 } from 'lucide-react';
import type { IntroActDetail } from '@/lib/intro/actsConfig';
import { cn } from '@/lib/utils';
import { IntroPortalStage } from './IntroPortalStage';
import { SceneBioBrief } from './SceneBioBrief';

interface IntroSloganStageProps {
  act: IntroActDetail;
  contentDivRef: React.RefObject<HTMLDivElement | null>;
  tone: 'light' | 'dark';
  reducedMotion: boolean;
  voiceEnabled: boolean;
  onEnableVoice: () => void;
  onScrollToNext: () => void;
  onEnterHome?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onReplayNarrative: () => void;
}

/**
 * Semantic HTML Overlay Stage (z-20).
 * Acts 01–11 render their monumental Anthropic Serif slogans natively inside the
 * Three.js 3D WebGL world so foreground 3D wildflowers, fern fronds, ceramic mosaic
 * blocks, and glossy hexagonal columns genuinely occlude the typography in the real
 * GPU Z-buffer ("字在花丛后面"). Act 12 opens the full Editorial Portal on a clean
 * warm archival #FAF9F6 surface matching CHORD AI's flagship pages.
 */
export function IntroSloganStage({
  act,
  contentDivRef,
  tone,
  reducedMotion,
  voiceEnabled,
  onEnableVoice,
  onScrollToNext,
  onEnterHome,
  onReplayNarrative,
}: IntroSloganStageProps) {
  const [bioOpen, setBioOpen] = useState(false);
  const isOpeningAct = act.index === 0;
  const isPortalAct = act.index === 11;

  return (
    <main
      aria-live="polite"
      className={cn(
        'fixed inset-0 z-20 flex flex-col px-6 transition-colors duration-300 sm:px-10 md:px-16 lg:px-20',
        isPortalAct
          ? 'pointer-events-auto items-center justify-start overflow-y-auto bg-[#FAF9F6] pt-24 pb-28 sm:justify-center sm:pt-24 sm:pb-20 md:pr-24 lg:pr-28'
          : 'pointer-events-none items-center justify-center bg-transparent'
      )}
    >
      <div
        ref={contentDivRef}
        className={cn(
          'relative z-10 w-full will-change-transform',
          isPortalAct ? 'max-w-[1080px]' : 'max-w-[940px] text-center'
        )}
      >
        {isPortalAct ? (
          <IntroPortalStage
            act={act}
            tone={tone}
            reducedMotion={reducedMotion}
            bioOpen={bioOpen}
            onBioOpenChange={setBioOpen}
            onEnterHome={onEnterHome}
            onReplayNarrative={onReplayNarrative}
          />
        ) : (
          <>
            <h1 className="sr-only">{act.referenceSlogan}</h1>
            <SceneBioBrief
              actIndex={act.index}
              title={act.referenceSlogan}
              bioTag={act.bioTag}
              bioBrief={act.bioBrief}
              tone={tone}
              reducedMotion={reducedMotion}
              variant="overlay3d"
              onOpenChange={setBioOpen}
            />
          </>
        )}

        {/* Act 01 interactive entry cue anchored cleanly beneath the 3D headline */}
        {isOpeningAct && (
          <div
            className={cn(
              'pointer-events-auto mt-[28vh] flex flex-wrap items-center justify-center gap-3.5 transition-opacity duration-200 sm:mt-[30vh]',
              bioOpen ? 'opacity-0' : 'opacity-100'
            )}
          >
            {!voiceEnabled && (
              <button
                type="button"
                onClick={onEnableVoice}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#161B22] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF7F0] whitespace-nowrap shadow-sm transition-colors duration-150 hover:bg-accent"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enable Voice Narration</span>
              </button>
            )}

            <button
              type="button"
              onClick={onScrollToNext}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#161B22]/22 bg-[#FAF7F0]/95 px-4 py-2 text-xs font-medium text-[#161B22] whitespace-nowrap shadow-sm transition-colors duration-150 hover:border-[#161B22]/45 hover:bg-[#FAF7F0]"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
