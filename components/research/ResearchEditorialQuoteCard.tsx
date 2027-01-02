'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import quoteDeltaImg from '@/src/assets/images/research_quote_delta_1798682620704.jpg';
import type { EditorialQuoteSpec } from '@/lib/researchPortal';

interface ResearchEditorialQuoteCardProps {
  quote: EditorialQuoteSpec;
}

export function ResearchEditorialQuoteCard({ quote }: ResearchEditorialQuoteCardProps) {
  return (
    <section
      aria-label="Research perspective"
      data-testid={`research-quote-${quote.id}`}
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.figure
          initial={{ opacity: 0.92, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#151A1C] px-7 py-12 sm:px-14 sm:py-16 lg:px-16 lg:py-18"
        >
          {/* Aerial Braided River Delta Photography Background */}
          <Image
            src={quoteDeltaImg}
            alt="Aerial view of dark braided river channels weaving across volcanic terrain"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            referrerPolicy="no-referrer"
            className="object-cover object-center opacity-70"
          />

          {/* Measured Dark Contrast Scrim (>= 4.5:1 text legibility across all luminance frames) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0B0F11]/82 via-[#0E1315]/68 to-[#090D0E]/86"
          />

          <div className="relative z-10 max-w-[920px]">
            <blockquote className="font-sans text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.24] font-normal tracking-[-0.025em]">
              <span className="text-white">{quote.leadText} </span>
              <span className="text-white/55 transition-colors duration-300 hover:text-white/85">
                {quote.continuationText}
              </span>
            </blockquote>

            <figcaption className="mt-10 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/12 font-sans text-[13px] font-medium tracking-[0.04em] text-white backdrop-blur-xs"
              >
                {quote.monogram}
              </div>
              <div>
                <p className="font-sans text-[15px] font-medium text-white">
                  {quote.authorName}
                </p>
                <p className="mt-0.5 font-sans text-[13px] text-white/75">
                  {quote.authorRole}
                </p>
              </div>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
