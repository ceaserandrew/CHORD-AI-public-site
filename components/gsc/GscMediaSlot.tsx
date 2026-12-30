import Image from 'next/image';
import { Image as ImageIcon } from 'lucide-react';
import type { GscScreenshotSlot } from '@/lib/gscData';

interface GscMediaSlotProps {
  slot: GscScreenshotSlot;
}

export function GscMediaSlot({ slot }: GscMediaSlotProps) {
  return (
    <figure data-testid={`gsc-media-slot-${slot.id}`} className="mt-10">
      <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#07080B] ring-1 ring-inset ring-white/[0.04]">
        {/* 1px Top-Edge Optical Specular Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Minimal Dark Capture Window Chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0B0C10]/90 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </span>
            <span className="truncate font-mono text-[11px] text-[#7DD3FC]">
              {slot.uri}
            </span>
          </div>
          <span className="font-mono text-[10.5px] tabular-nums text-[#7A7A85] shrink-0">
            {slot.figureNumber} · {slot.aspectLabel}
          </span>
        </div>

        {/* Image Stage or Dignified Swappable Placeholder */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050608]">
          {slot.src ? (
            <>
              <Image
                src={slot.src}
                alt={slot.alt}
                fill
                sizes="(min-width: 1024px) 920px, 100vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"
              />
            </>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] px-6 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_48%_at_50%_46%,rgba(125,211,252,0.09),transparent_72%)]"
              />
              <div className="relative z-10 flex max-w-md flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.12] bg-black/70 text-[#7DD3FC]">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-serif text-[1.2rem] font-normal tracking-[-0.015em] text-[#F5F5F4]">
                  {slot.title}
                </p>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#7A7A85]">
                  {slot.reservedHint}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-3.5 font-serif text-[0.875rem] italic text-[#8A8A94]">
        {slot.caption}
      </figcaption>
    </figure>
  );
}
