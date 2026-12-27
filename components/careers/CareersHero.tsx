'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';

const TWILIGHT_CAMPUS_PHOTO = '/assets/aistudio/image_46b60595.png';

export function CareersHero() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <section
        aria-labelledby="careers-hero-heading"
        className="bg-[#081F3D] text-white"
      >
        <PageContainer
          width="wide"
          className="py-14 sm:py-18 lg:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:min-h-[580px] lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column — OpenAI Split Hero Rhythm with Anthropic Serif Display */}
            <div className="lg:col-span-5">
              <h1
                id="careers-hero-heading"
                className="font-serif text-[clamp(2.625rem,4.5vw,4.125rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance]"
              >
                Do the work that builds the future.
              </h1>

              <p className="mt-6 max-w-[29rem] font-sans text-[1.0625rem] leading-[1.6] text-white/80">
                Join the researchers, engineers, and designers advancing
                structured reasoning and helping bring verifiable human–agent
                collaboration into the world.
              </p>

              <div className="mt-9">
                <a
                  href="#open-roles"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:bg-white/90"
                >
                  <span>Explore roles at CHORD AI</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Framed Architectural Twilight Photograph */}
            <div className="lg:col-span-7">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#041022] ring-1 ring-white/12 shadow-[0_28px_72px_rgba(2,9,20,0.45)] lg:aspect-[16/13]">
                <Image
                  src={TWILIGHT_CAMPUS_PHOTO}
                  alt="CHORD AI twilight architectural lawn and illuminated white pavilion at dusk"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />

                {/* Subtle twilight atmospheric vignette blending frame edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041022]/45 via-transparent to-[#081F3D]/15"
                />

                {/* Bottom-left circular affordance echoing reference composition — real lightbox preview */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Inspect full twilight campus photograph"
                  className="absolute bottom-5 left-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[#0D0D0D] shadow-[0_6px_20px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-transform duration-150 hover:scale-105 hover:bg-white"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Accessible Fullscreen Lightbox for the Twilight Campus Photo */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="campus-photo-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Twilight campus photograph full view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040D1B]/90 p-5 backdrop-blur-md sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photograph view"
              className="fixed top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-[1040px] overflow-hidden rounded-[20px] bg-black ring-1 ring-white/15"
            >
              <Image
                src={TWILIGHT_CAMPUS_PHOTO}
                alt="CHORD AI twilight architectural lawn and illuminated white pavilion at dusk"
                fill
                sizes="(max-width: 1120px) 95vw, 1040px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
