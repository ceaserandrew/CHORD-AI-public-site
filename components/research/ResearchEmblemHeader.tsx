import Link from 'next/link';
import {
  BookOpen,
  ChevronRight,
  Compass,
  Cpu,
  LayoutGrid,
  Layers,
  Network,
  ShieldCheck,
} from 'lucide-react';
import type { ResearchAreaIconKey } from '@/lib/researchPortal';

export interface ResearchBreadcrumbStep {
  label: string;
  href?: string;
}

interface ResearchEmblemHeaderProps {
  icon: ResearchAreaIconKey;
  breadcrumbs: readonly ResearchBreadcrumbStep[];
  title: string;
  paragraphs: readonly string[];
  metaNote?: string;
}

function renderEmblemIcon(icon: ResearchAreaIconKey) {
  const iconClass = 'h-8 w-8 text-white stroke-[1.6]';
  switch (icon) {
    case 'network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'grid':
    default:
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
  }
}

export function ResearchEmblemHeader({
  icon,
  breadcrumbs,
  title,
  paragraphs,
  metaNote,
}: ResearchEmblemHeaderProps) {
  return (
    <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: 80px Circular Matte-Charcoal Domain Emblem */}
          <div className="lg:col-span-3">
            <div
              aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2B2F36] shadow-[0_8px_24px_rgba(17,19,21,0.08)]"
            >
              {renderEmblemIcon(icon)}
            </div>
            {metaNote && (
              <p className="mt-4 font-mono text-[12px] text-[#5F6368] tabular-nums">
                {metaNote}
              </p>
            )}
          </div>

          {/* Right Rail: Underlined Breadcrumb Trail, Oversized DM Sans Headline & 2-Paragraph Editorial Overview */}
          <div className="lg:col-span-9">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-sans text-[13px] text-[#5F6368]"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="underline decoration-[#9AA0A6] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? 'text-[#111315]' : 'text-[#5F6368]'}>
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRight className="h-3.5 w-3.5 text-[#9AA0A6]" aria-hidden="true" />
                    )}
                  </span>
                );
              })}
            </nav>

            <h1 className="mt-5 font-sans text-[clamp(2.35rem,4.8vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.03em] text-[#111315]">
              {title}
            </h1>

            <div className="mt-7 max-w-[68ch] space-y-5 font-sans text-[16px] leading-[1.7] text-[#3C4043] sm:text-[17px]">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
