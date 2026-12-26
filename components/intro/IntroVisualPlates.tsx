'use client';

import Image, { type StaticImageData } from 'next/image';
import vividMosaicPlate from '@/src/assets/images/vivid_bg_mosaic_1798260660427.jpg';
import vividFlowersPlate from '@/src/assets/images/vivid_bg_flowers_1798260660778.jpg';
import vividFernsPlate from '@/src/assets/images/vivid_bg_ferns_1798260662139.jpg';
import vividSpiralsPlate from '@/src/assets/images/vivid_bg_spirals_1798260664714.jpg';
import vividHexagonsPlate from '@/src/assets/images/vivid_bg_hexagons_1798260665714.jpg';
import vividRipplesPlate from '@/src/assets/images/vivid_bg_ripples_1798260664745.jpg';
import {
  INTRO_PLATES,
  computePlateTransforms,
  type IntroPlateId,
} from '@/lib/intro/plateChoreography';

const PLATE_IMAGES: Record<IntroPlateId, StaticImageData> = {
  mosaic: vividMosaicPlate,
  flowers: vividFlowersPlate,
  ferns: vividFernsPlate,
  spirals: vividSpiralsPlate,
  hexagons: vividHexagonsPlate,
  ripples: vividRipplesPlate,
};

const INITIAL_TRANSFORMS = computePlateTransforms({
  progress: 0,
  pointerNormX: 0,
  pointerNormY: 0,
  voiceEnergy: 0,
  stutterDesaturate: 0,
  reducedMotion: false,
});

interface IntroVisualPlatesProps {
  /** Array of 6 DOM refs updated imperatively inside IntroExperience's RAF loop */
  plateRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

/**
 * Layer Z-1: Vivid Text-Free Scenic Artwork Plates.
 * Renders the 6 bright mixed-media mosaic & natural-fractal worlds behind the
 * live Anthropic Serif typography plane (Z-0) and foreground occlusion stage (Z+1).
 */
export function IntroVisualPlates({ plateRefs }: IntroVisualPlatesProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="intro-visual-plates"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {INTRO_PLATES.map((plate, index) => {
        const init = INITIAL_TRANSFORMS[index];
        return (
          <div
            key={plate.id}
            ref={(el) => {
              plateRefs.current[index] = el;
            }}
            data-plate-id={plate.id}
            className="absolute inset-0 will-change-transform"
            style={{
              opacity: init.opacity,
              visibility: init.visible ? 'visible' : 'hidden',
              transform: `translate3d(${init.translateXPercent.toFixed(2)}%, ${init.translateYPercent.toFixed(2)}%, 0) scale(${init.scale.toFixed(4)}) rotate(${init.rotateDeg.toFixed(2)}deg)`,
            }}
          >
            <Image
              src={PLATE_IMAGES[plate.id]}
              alt=""
              fill
              priority={index <= 1}
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center select-none"
            />
          </div>
        );
      })}
    </div>
  );
}
