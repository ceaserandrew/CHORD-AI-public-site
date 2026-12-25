import { cn } from '@/lib/utils';

interface ContentSlotProps {
  index?: string;
  title: string;
  scope: string;
  statusNote?: string;
  className?: string;
}

/**
 * Honest, editorial placeholder row used in Phase 1 before official CHORD AI
 * documents are supplied. Never fabricates company facts or marketing filler.
 */
export function ContentSlot({
  index,
  title,
  scope,
  statusNote = 'Awaiting official CHORD AI source material',
  className,
}: ContentSlotProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 border-t border-border-hairline py-8 md:grid-cols-12 md:gap-8',
        className
      )}
    >
      <div className="md:col-span-4 flex items-baseline gap-4">
        {index && (
          <span className="font-mono text-xs tabular-nums text-ink-muted">
            {index}
          </span>
        )}
        <h3 className="font-serif text-xl font-normal text-ink">{title}</h3>
      </div>
      <div className="md:col-span-5">
        <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
          {scope}
        </p>
      </div>
      <div className="md:col-span-3 md:text-right">
        <p className="text-xs text-ink-muted">{statusNote}</p>
      </div>
    </div>
  );
}
