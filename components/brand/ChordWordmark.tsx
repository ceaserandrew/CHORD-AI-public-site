import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ChordWordmarkProps {
  href?: string;
  tone?: 'dark' | 'light';
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function ChordWordmark({
  href = '/',
  tone = 'dark',
  className,
  onClick,
}: ChordWordmarkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="CHORD AI Home"
      className={cn(
        'inline-flex items-baseline font-serif text-[1.125rem] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75',
        tone === 'dark' ? 'text-ink' : 'text-intro-ivory',
        className
      )}
    >
      CHORD AI
    </Link>
  );
}
