'use client';

import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Cloud,
  Download,
  Folder,
  Monitor,
} from 'lucide-react';
import {
  THYLAS_DESKTOP_BUILDS,
  THYLAS_DESKTOP_FEATURES,
  THYLAS_DOWNLOAD_FAQS,
  detectRecommendedBuildId,
  type ThylasDesktopOsGroup,
  type ThylasDesktopPlatformId,
} from '@/lib/thylasDownloadData';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/layout/PageContainer';
import { ThylasDesktopIllustration } from './ThylasDesktopIllustration';
import { ThylasReleaseModal } from './ThylasReleaseModal';

const subscribeNoop = () => () => {};
const getClientRecommendedBuild = (): ThylasDesktopPlatformId =>
  typeof navigator !== 'undefined'
    ? detectRecommendedBuildId(navigator.userAgent)
    : 'macos-arm64';
const getServerRecommendedBuild = (): ThylasDesktopPlatformId => 'macos-arm64';

interface ThylasDownloadExperienceProps {
  webAppUrl: string;
}

function FeatureIcon({ icon }: { icon: 'folder' | 'monitor' | 'cloud' }) {
  switch (icon) {
    case 'folder':
      return <Folder className="h-[18px] w-[18px] text-[#A1A1AA]" strokeWidth={1.6} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className="h-[18px] w-[18px] text-[#A1A1AA]" strokeWidth={1.6} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className="h-[18px] w-[18px] text-[#A1A1AA]" strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function ThylasDownloadExperience({ webAppUrl }: ThylasDownloadExperienceProps) {
  const [selectedBuildId, setSelectedBuildId] = useState<ThylasDesktopPlatformId | null>(null);
  const [hoveredOs, setHoveredOs] = useState<ThylasDesktopOsGroup | null>(null);
  const recommendedBuildId = useSyncExternalStore(
    subscribeNoop,
    getClientRecommendedBuild,
    getServerRecommendedBuild
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(THYLAS_DOWNLOAD_FAQS[0].id);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenBuild = useCallback(
    (buildId: ThylasDesktopPlatformId, trigger: HTMLButtonElement | null) => {
      lastTriggerRef.current = trigger;
      setSelectedBuildId(buildId);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setSelectedBuildId(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  }, []);

  const macBuilds = THYLAS_DESKTOP_BUILDS.filter((b) => b.osGroup === 'macOS');
  const winBuilds = THYLAS_DESKTOP_BUILDS.filter((b) => b.osGroup === 'Windows');

  return (
    <div data-testid="thylas-download-page" className="bg-[#050506] text-[#F5F5F4]">
      {/* Section 1: Obsidian Minimalist Split Hero */}
      <section
        aria-labelledby="thylas-download-heading"
        className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-16 lg:pb-16"
      >
        <PageContainer width="wide">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column — Headline, Platform Download Groups & Web App Entry */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] tracking-[0.06em] text-[#8E8E98]">
                macOS · Windows
              </p>

              <h1
                id="thylas-download-heading"
                className="mt-4 font-sans text-[clamp(2.5rem,4.8vw,4.15rem)] leading-[1.06] font-medium tracking-[-0.035em] text-[#F5F5F4] [text-wrap:balance]"
              >
                Thylas for
                <br />
                Desktop
              </h1>

              <p className="mt-5 max-w-[46ch] font-sans text-[16px] leading-[1.68] text-[#8E8E98] sm:text-[17px]">
                Let AI coworkers work directly on local files and run code on this computer. Your
                structured research workspace, now native to desktop.
              </p>

              {/* macOS Download Group */}
              <div className="mt-9">
                <p className="font-sans text-[13px] font-medium text-[#E4E4E7]">macOS</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {macBuilds.map((build) => {
                    const isPrimary = build.id === 'macos-arm64';
                    return (
                      <button
                        key={build.id}
                        type="button"
                        data-testid={`download-btn-${build.id}`}
                        onMouseEnter={() => setHoveredOs('macOS')}
                        onMouseLeave={() => setHoveredOs(null)}
                        onClick={(event) => handleOpenBuild(build.id, event.currentTarget)}
                        className={cn(
                          'inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 font-sans text-[14px] font-medium whitespace-nowrap transition-colors duration-150',
                          isPrimary
                            ? 'bg-[#F5F5F4] text-[#09090B] hover:bg-white'
                            : 'border border-white/[0.14] bg-white/[0.03] text-[#E4E4E7] hover:border-white/[0.28] hover:bg-white/[0.07] hover:text-white'
                        )}
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{build.buttonLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Windows Download Group */}
              <div className="mt-6">
                <div className="flex items-baseline gap-2.5">
                  <p className="font-sans text-[13px] font-medium text-[#E4E4E7]">Windows</p>
                  {recommendedBuildId === 'windows-x64' && (
                    <span className="font-mono text-[11px] text-[#71717A]">
                      · Recommended for this device
                    </span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {winBuilds.map((build) => (
                    <button
                      key={build.id}
                      type="button"
                      data-testid={`download-btn-${build.id}`}
                      onMouseEnter={() => setHoveredOs('Windows')}
                      onMouseLeave={() => setHoveredOs(null)}
                      onClick={(event) => handleOpenBuild(build.id, event.currentTarget)}
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 font-sans text-[14px] font-medium whitespace-nowrap text-[#E4E4E7] transition-colors duration-150 hover:border-white/[0.28] hover:bg-white/[0.07] hover:text-white"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{build.buttonLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dedicated Web App Entry */}
              <div className="mt-8">
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="thylas-web-app-link"
                  className="group inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-[#D4D4D8] transition-colors duration-150 hover:text-white"
                >
                  <span className="border-b border-white/30 pb-0.5 transition-colors duration-150 group-hover:border-white">
                    Use Web App
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[#8E8E98] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Column — Crisp Monochrome Vector Laptop & Local Folders Illustration */}
            <div className="lg:col-span-6">
              <ThylasDesktopIllustration highlightedOs={hoveredOs} />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 2: Minimalist 3-Column Desktop Capabilities Strip */}
      <section
        aria-label="Desktop capabilities"
        className="border-y border-white/[0.08] py-16 sm:py-20"
      >
        <PageContainer width="wide">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {THYLAS_DESKTOP_FEATURES.map((feature) => (
              <div key={feature.id}>
                <FeatureIcon icon={feature.icon} />
                <h2 className="mt-4 font-sans text-[16px] font-medium tracking-[-0.015em] text-[#F5F5F4]">
                  {feature.title}
                </h2>
                <p className="mt-2.5 font-sans text-[14px] leading-[1.68] text-[#8A8A93]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Section 3: Onboarding Heading + Interactive FAQ Accordion */}
      <section
        aria-labelledby="thylas-onboarding-heading"
        className="py-20 sm:py-24 lg:py-28"
      >
        <PageContainer width="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Onboarding Lead */}
            <div className="lg:col-span-5">
              <h2
                id="thylas-onboarding-heading"
                className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.14] font-medium tracking-[-0.03em] text-[#F5F5F4] [text-wrap:balance]"
              >
                Create your first workspace
              </h2>
              <p className="mt-4 max-w-[40ch] font-sans text-[15px] leading-[1.7] text-[#8A8A93]">
                Download, install, and sign in to connect this computer to Thylas. Whenever you
                start a new task, choose local execution or a cloud worker.
              </p>

              <div className="mt-7">
                <Link
                  href="/products/thylas"
                  className="group inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-[#D4D4D8] transition-colors duration-150 hover:text-white"
                >
                  <span>Explore Thylas features</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#8E8E98] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Elevated Dark Accordion FAQ */}
            <div className="lg:col-span-7">
              <div
                data-testid="thylas-download-faq"
                className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E]"
              >
                {THYLAS_DOWNLOAD_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`thylas-faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-white/[0.02]"
                      >
                        <span className="font-sans text-[15px] font-medium tracking-[-0.01em] text-[#F5F5F4]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-[#8E8E98] transition-transform duration-200',
                            isOpen ? 'rotate-180 text-[#F5F5F4]' : 'rotate-0'
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`thylas-faq-panel-${faq.id}`}
                          className="px-6 pb-5 font-sans text-[14px] leading-[1.7] text-[#8E8E98]"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Release Preview & SHA-256 Verification Modal */}
      <ThylasReleaseModal
        selectedBuildId={selectedBuildId}
        webAppUrl={webAppUrl}
        onSelectBuild={setSelectedBuildId}
        onClose={handleCloseModal}
      />
    </div>
  );
}
