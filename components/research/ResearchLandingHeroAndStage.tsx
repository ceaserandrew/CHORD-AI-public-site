'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import heroSpecimenImg from '@/src/assets/images/research_hero_specimen_1798682621998.jpg';
import heroInstrumentImg from '@/src/assets/images/research_hero_instrument_1798682622374.jpg';
import breakthroughLatticeImg from '@/src/assets/images/research_breakthrough_lattice_1798682622841.jpg';
import { RESEARCH_AREA_DETAILS } from '@/lib/researchPortal';

export function ResearchLandingHeroAndStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArea = RESEARCH_AREA_DETAILS[activeIndex] ?? RESEARCH_AREA_DETAILS[0];

  return (
    <>
      {/* Staggered Editorial Hero (Google Research Daylight Composition) */}
      <section className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Upper Row: Staggered "Research," + Isolated Optical Specimen */}
            <div className="lg:col-span-8">
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#5F6368] uppercase">
                CHORD AI Lab · Non-Profit Research Arm
              </p>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-sans text-[clamp(3.1rem,8vw,6.5rem)] leading-[0.98] font-normal tracking-[-0.04em] text-[#111315]"
              >
                <span className="block">Research,</span>
                <span className="mt-1 block sm:pl-[14%]">to reality.</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto flex w-full max-w-[240px] items-center justify-center sm:max-w-[270px] lg:col-span-4"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={heroSpecimenImg}
                  alt="Translucent geometric optical crystal refracting subtle cobalt and amber light"
                  fill
                  priority
                  sizes="(max-width: 1024px) 260px, 280px"
                  referrerPolicy="no-referrer"
                  className="object-contain mix-blend-multiply brightness-[1.03] contrast-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full bg-[#2563EB]"
                />
              </div>
            </motion.div>
          </div>

          {/* Lower Editorial Band: Scientific Instrument Cutout + Mission Statement & Actions */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 border-t border-dashed border-[#D1D5DB] pt-12 lg:mt-16 lg:grid-cols-12 lg:pt-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto flex w-full max-w-[280px] items-center justify-center lg:col-span-4 lg:mx-0"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={heroInstrumentImg}
                  alt="Precision matte-charcoal optical research instrument isolated on white"
                  fill
                  sizes="(max-width: 1024px) 280px, 320px"
                  referrerPolicy="no-referrer"
                  className="object-contain mix-blend-multiply brightness-[1.02] contrast-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-2 h-2.5 w-2.5 rounded-full bg-[#F59E0B]"
                />
              </div>
            </motion.div>

            <div className="lg:col-span-8">
              <p className="max-w-[60ch] font-sans text-[18px] leading-[1.6] font-normal tracking-[-0.01em] text-[#3C4043] sm:text-[21px]">
                CHORD AI Lab investigates the foundational mechanisms of multi-agent
                collaboration, foundation models, human–computer interaction, and
                meta-cognition—turning open scientific inquiry into durable, verifiable
                systems.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/research/areas"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#111315] px-6 font-sans text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                >
                  <span>Explore Research Areas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/research/reports"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-6 font-sans text-[14px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315] hover:bg-[#F8F9FA]"
                >
                  <span>Technical Reports</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Breakthroughs Stage: Editorial Manifesto Left + Deep Obsidian Interactive Stage Right */}
      <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Manifesto Column */}
            <div className="lg:col-span-4">
              <p className="font-mono text-[12px] text-[#5F6368] uppercase">
                Foundational Inquiry
              </p>
              <h2 className="mt-3 font-sans text-[clamp(1.85rem,3.2vw,2.6rem)] leading-[1.12] font-normal tracking-[-0.025em] text-[#111315]">
                Breakthroughs built for long-horizon thinking.
              </h2>
              <p className="mt-5 font-sans text-[15px] leading-[1.7] text-[#4B5563]">
                Alongside the commercial CHORD AI Group, our non-profit lab keeps research
                and system design in one tight loop—studying how independent software
                primitives like Thylas and Global Shared Context (GSC) reshape how humans
                and machines think together.
              </p>

              <div className="mt-7 border-t border-[#E5E7EB] pt-5">
                <p className="font-mono text-[12px] text-[#5F6368]">
                  Active Track · {activeArea.index} / 04
                </p>
                <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#3C4043]">
                  {activeArea.methodology}
                </p>
                <Link
                  href={`/research/areas/${activeArea.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-[#111315] underline decoration-[#C4C7CC] underline-offset-4 transition-colors duration-150 hover:decoration-[#111315]"
                >
                  <span>Read {activeArea.shortLabel} overview</span>
                  <ArrowUpRight className="h-4 w-4 text-[#5F6368]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Obsidian Photonic Stage */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-3xl bg-[#14161B] text-white shadow-[0_20px_60px_rgba(17,19,21,0.12)]">
                {/* Macro Photonic Hardware Header Image */}
                <div className="relative h-[220px] w-full sm:h-[290px]">
                  <Image
                    src={breakthroughLatticeImg}
                    alt="Macro view of gold-plated photonic and neural silicon processor array on dark slate"
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#14161B] via-[#14161B]/35 to-transparent"
                  />
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.06em] text-white/70 uppercase">
                        CHORD AI Lab · Focus Area {activeArea.index}
                      </p>
                      <p className="mt-1 font-sans text-[20px] leading-[1.25] font-normal tracking-[-0.02em] text-white sm:text-[24px]">
                        {activeArea.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive 4-Domain Stage Selector Grid */}
                <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
                  {RESEARCH_AREA_DETAILS.map((area, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <div
                        key={area.slug}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onFocus={() => setActiveIndex(idx)}
                        className={`flex flex-col justify-between p-5 transition-colors duration-150 sm:p-6 ${
                          isSelected ? 'bg-[#1D2028]' : 'bg-[#14161B] hover:bg-[#191C23]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] text-white/55 tabular-nums">
                              {area.index}
                            </span>
                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-white"
                              />
                            )}
                          </div>
                          <h3 className="mt-2 font-sans text-[16px] font-medium tracking-[-0.015em] text-white">
                            {area.shortLabel}
                          </h3>
                          <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-white/70">
                            {area.cardDescription}
                          </p>
                        </div>

                        <Link
                          href={`/research/areas/${area.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-white/90 transition-colors duration-150 hover:text-white"
                        >
                          <span>Explore domain</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
