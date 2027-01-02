import Image from 'next/image';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface GscPlaceholderPlateData {
  id: string;
  figureNumber: string;
  uri: string;
  title: string;
  caption?: string;
  aspectRatio?: '16:9' | '16:10';
  reservedHint: string;
  alt: string;
  src: string | null;
}

interface GscPlaceholderPlateProps {
  slot: GscPlaceholderPlateData;
  prominent?: boolean;
  className?: string;
}

export function GscPlaceholderPlate({
  slot,
  prominent = false,
  className,
}: GscPlaceholderPlateProps) {
  const aspectClass =
    slot.aspectRatio === '16:9' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  return (
    <figure
      data-testid={`gsc-placeholder-${slot.id}`}
      className={cn('w-full', className)}
    >
      <div
        className={cn(
          'relative overflow-hidden border border-[#E5E5E5] bg-[#F7F7F8]',
          prominent ? 'rounded-3xl' : 'rounded-2xl'
        )}
      >
        <div
          className={cn(
            'relative w-full overflow-hidden',
            slot.src ? aspectClass : cn(aspectClass, 'min-h-[248px] sm:min-h-0')
          )}
        >
          {slot.src ? (
            <Image
              src={slot.src}
              alt={slot.alt}
              fill
              sizes={
                prominent
                  ? '(min-width: 1200px) 1120px, 100vw'
                  : '(min-width: 1080px) 1040px, 100vw'
              }
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(rgba(13,13,13,0.08)_1px,transparent_1px)] [background-size:24px_24px] p-4 text-center sm:p-6">
              {/* Top-left & Top-right Editorial Frame Coordinates (in normal flow to prevent mobile overlap) */}
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#6E6E73] tabular-nums">
                <span className="min-w-0 truncate text-left">{slot.uri}</span>
                <span className="shrink-0">
                  {slot.figureNumber} · {slot.aspectRatio ?? '16:10'}
                </span>
              </div>

              {/* Centered Swappable Visual Placeholder Brief */}
              <div className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-2 py-5 sm:py-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-white text-[#0D0D0D] shadow-[0_2px_8px_rgba(0,0,0,0.03)] sm:h-12 sm:w-12">
                  <ImageIcon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <p className="mt-3.5 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#0D0D0D] sm:mt-4 sm:text-[19px]">
                  {slot.title}
                </p>
                <p className="mt-1.5 max-w-[44ch] font-mono text-[11px] leading-[1.6] text-[#6E6E73] sm:text-[12px]">
                  {slot.reservedHint}
                </p>
              </div>

              {/* Optical balance spacer matching top coordinate line */}
              <div aria-hidden="true" className="h-4 shrink-0" />
            </div>
          )}
        </div>
      </div>

      {slot.caption && (
        <figcaption className="mt-3.5 text-center font-sans text-[13px] leading-[1.6] text-[#6E6E73]">
          {slot.caption}
        </figcaption>
      )}
    </figure>
  );
}
