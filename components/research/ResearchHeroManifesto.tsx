import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { RESEARCH_DUAL_ARM, RESEARCH_MANIFESTO } from '@/lib/researchOverview';

export function ResearchHeroManifesto() {
  return (
    <section
      aria-labelledby="research-hero-heading"
      className="bg-white pt-10 pb-18 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered OpenAI-style Editorial Hero */}
        <div className="mx-auto max-w-[820px] text-center">
          <p className="font-mono text-[12px] tracking-[0.12em] text-[#71717A] uppercase">
            {RESEARCH_MANIFESTO.eyebrow}
          </p>

          <h1
            id="research-hero-heading"
            className="mt-4 font-sans text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#0A0A0A] [text-wrap:balance]"
          >
            {RESEARCH_MANIFESTO.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-[62ch] text-[15px] leading-[1.66] text-[#52525B] sm:text-[17px]">
            {RESEARCH_MANIFESTO.lead}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#research-tracks"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#27272A]"
            >
              <span>Explore Research Tracks</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#research-collaboration"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4D4D8] bg-white px-6 py-3 text-[14px] font-medium whitespace-nowrap text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A] hover:bg-[#F7F7F8]"
            >
              <span>Open Research Roles</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Curated Wide Optical Minimalist Editorial Plate */}
        <figure className="mt-10 sm:mt-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#EAECEF] bg-[#F4F4F5] md:aspect-[16/8.2]">
            <Image
              src="/images/research/hero-plate.jpg"
              alt="Minimalist optical glass prisms and frosted borosilicate planes arranged on a bright white studio surface, representing structural inquiry into reasoning coherence."
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover object-[center_58%]"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 text-[12px] leading-[1.5] text-[#71717A]">
            <span>
              Fig. 01 — Structural inquiry into reasoning coherence, shared state, and
              human-centered surfaces.
            </span>
            <span className="font-mono tabular-nums">{RESEARCH_MANIFESTO.accessionCode}</span>
          </figcaption>
        </figure>

        {/* Unboxed Two-Column Institutional Architecture Strip */}
        <div className="mt-16 border-t border-[#EAECEF] pt-10 sm:mt-20 sm:pt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
            {RESEARCH_DUAL_ARM.map((arm, index) => (
              <div
                key={arm.id}
                className={
                  index === 1 ? 'md:border-l md:border-[#EAECEF] md:pl-14' : undefined
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-sans text-[19px] font-medium tracking-[-0.02em] text-[#0A0A0A]">
                    {arm.name}
                  </h2>
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[#71717A] uppercase">
                    {arm.designation}
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#52525B]">{arm.focus}</p>
                <p className="mt-3.5 font-mono text-[12px] leading-[1.6] text-[#71717A]">
                  {arm.output}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
