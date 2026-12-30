import Image from 'next/image';
import { RESEARCH_MONOGRAPHS } from '@/lib/researchDemos';

export function ResearchMonographsSection() {
  return (
    <section
      aria-labelledby="research-monographs-heading"
      className="border-t border-[#EAECEF] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[680px]">
          <p className="font-mono text-[12px] tracking-[0.12em] text-[#71717A] uppercase">
            02 · Inquiry Themes
          </p>
          <h2
            id="research-monographs-heading"
            className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]"
          >
            Three architectural commitments behind every experiment.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#52525B]">
            Rather than treating model capability, memory structure, and interface design as
            separate disciplines, CHORD AI Lab studies where they reinforce—or quietly break—each
            other.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {RESEARCH_MONOGRAPHS.map((plate) => (
            <article key={plate.id} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#EAECEF] bg-[#F4F4F5]">
                <Image
                  src={plate.imageSrc}
                  alt={plate.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[#71717A]">
                <span className="tabular-nums">{plate.index}</span>
                <span aria-hidden="true">·</span>
                <span>{plate.category}</span>
              </div>

              <h3 className="mt-2 font-sans text-[20px] leading-[1.25] font-medium tracking-[-0.02em] text-[#0A0A0A]">
                {plate.title}
              </h3>

              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#52525B]">{plate.excerpt}</p>

              <p className="mt-4 border-t border-[#EAECEF] pt-3 text-[12px] leading-[1.5] text-[#71717A]">
                {plate.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
