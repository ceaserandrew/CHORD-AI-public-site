'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, ShieldCheck, X } from 'lucide-react';
import {
  THYLAS_DESKTOP_BUILDS,
  getInstallerDownloadUrl,
  getThylasDesktopBuild,
  type ThylasDesktopPlatformId,
} from '@/lib/thylasDownloadData';
import { cn } from '@/lib/utils';

interface ThylasReleaseModalProps {
  selectedBuildId: ThylasDesktopPlatformId | null;
  webAppUrl: string;
  onSelectBuild: (buildId: ThylasDesktopPlatformId) => void;
  onClose: () => void;
}

export function ThylasReleaseModal({
  selectedBuildId,
  webAppUrl,
  onSelectBuild,
  onClose,
}: ThylasReleaseModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedBuildId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBuildId, onClose]);

  const build = selectedBuildId ? getThylasDesktopBuild(selectedBuildId) : null;
  const directDownloadUrl = build ? getInstallerDownloadUrl(build.id) : null;
  const isCopied = build !== null && copiedId === build.id;

  const handleCopySha = async () => {
    if (!build) return;
    try {
      await navigator.clipboard.writeText(build.sha256);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = build.sha256;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(build.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === build.id ? null : current));
    }, 2000);
  };

  return (
    <AnimatePresence>
      {build && (
        <motion.div
          key="thylas-release-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="thylas-release-modal-title"
            data-testid="thylas-release-modal"
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B0E] text-[#F5F5F4] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.06em] text-[#8E8E98] uppercase">
                  {build.releaseChannel} · {build.releaseVersion}
                </p>
                <h2
                  id="thylas-release-modal-title"
                  className="mt-1.5 font-sans text-[19px] font-medium tracking-[-0.02em] text-white"
                >
                  {build.filename}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close release preview dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-[#A1A1AA] transition-colors duration-150 hover:border-white/[0.2] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 px-6 py-5">
              {/* Platform Switcher */}
              <div
                role="group"
                aria-label="Switch desktop installer platform"
                className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-[#060608] p-1"
              >
                {THYLAS_DESKTOP_BUILDS.map((item) => {
                  const active = item.id === build.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSelectBuild(item.id)}
                      className={cn(
                        'rounded-lg px-2.5 py-2 font-sans text-[12px] font-medium whitespace-nowrap transition-colors duration-150',
                        active
                          ? 'bg-[#ECECEB] text-[#09090B]'
                          : 'text-[#8E8E98] hover:text-white'
                      )}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Build Verification Grid */}
              <dl className="grid grid-cols-2 gap-4 rounded-xl border border-white/[0.08] bg-[#070709] p-4">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
                    Architecture
                  </dt>
                  <dd
                    data-testid="modal-build-arch"
                    className="mt-1 font-sans text-[13px] font-medium text-[#F5F5F4]"
                  >
                    {build.architecture}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
                    Package Size
                  </dt>
                  <dd className="mt-1 font-mono text-[13px] text-[#F5F5F4] tabular-nums">
                    {build.fileSize}
                  </dd>
                </div>
                <div className="col-span-2 border-t border-white/[0.07] pt-3">
                  <dt className="font-mono text-[10px] tracking-[0.06em] text-[#71717A] uppercase">
                    Minimum System Requirement
                  </dt>
                  <dd className="mt-1 font-sans text-[13px] text-[#D4D4D8]">{build.minimumOs}</dd>
                </div>
              </dl>

              {/* SHA-256 Digest Block */}
              <div className="rounded-xl border border-white/[0.08] bg-[#070709] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D4D4D8]" aria-hidden="true" />
                    <span>SHA-256 Checksum</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySha}
                    data-testid="copy-sha256-button"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-[#E4E4E7] transition-colors duration-150 hover:border-white/[0.24] hover:bg-white/[0.08] hover:text-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy SHA-256</span>
                      </>
                    )}
                  </button>
                </div>

                <p
                  data-testid="modal-build-sha256"
                  className="mt-2.5 break-all font-mono text-[11px] leading-[1.6] text-[#8E8E98] select-all"
                >
                  {build.sha256}
                </p>
              </div>

              <p className="font-sans text-[13px] leading-[1.6] text-[#8A8A93]">
                {build.installNotes}
              </p>

              {/* Footer Actions */}
              <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {directDownloadUrl ? (
                    <a
                      href={directDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#ECECEB] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-[#09090B] transition-colors duration-150 hover:bg-white"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download {build.shortLabel}</span>
                    </a>
                  ) : (
                    <a
                      href={webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#ECECEB] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-[#09090B] transition-colors duration-150 hover:bg-white"
                    >
                      <span>Launch Thylas Web App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-white/[0.12] px-4 font-sans text-[13px] font-medium whitespace-nowrap text-[#D4D4D8] transition-colors duration-150 hover:border-white/[0.24] hover:text-white"
                  >
                    Done
                  </button>
                </div>

                {!directDownloadUrl && (
                  <p className="font-mono text-[11px] text-[#71717A]">
                    Desktop binary packaging in preview — use Thylas Web App immediately while
                    installers finalize.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
