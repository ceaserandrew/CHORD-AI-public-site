'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import {
  GITHUB_ORG_URL,
  TRACK_LABEL_BY_ID,
  buildGitCloneCommand,
  formatArchivalDate,
  type ForthcomingTrackSpec,
  type OpenSourceRepository,
} from '@/lib/githubOpenSource';

export type GitHubPreviewItem =
  | { kind: 'repository'; repo: OpenSourceRepository }
  | { kind: 'forthcoming'; track: ForthcomingTrackSpec };

interface RepositoryPreviewModalProps {
  item: GitHubPreviewItem | null;
  onClose: () => void;
}

export function RepositoryPreviewModal({
  item,
  onClose,
}: RepositoryPreviewModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const activeKey =
    item?.kind === 'repository'
      ? `repo:${item.repo.name}`
      : item?.kind === 'forthcoming'
        ? `forthcoming:${item.track.id}`
        : null;

  const isCopied = activeKey !== null && copiedKey === activeKey;

  const handleCopyClone = async (repoName: string, key: string) => {
    const command = buildGitCloneCommand(repoName);
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = command;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="github-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/55 px-4 py-6 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="github-preview-modal-title"
            data-testid="github-preview-modal"
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[86vh] w-full max-w-[640px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-[#111315] shadow-[0_24px_70px_rgba(17,19,21,0.18)]"
          >
            {item.kind === 'repository' ? (
              <>
                {/* Pinned Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E7EB] bg-white px-6 py-5 sm:px-7">
                  <div className="min-w-0">
                    <p className="font-mono text-[12px] text-[#5F6368] tabular-nums">
                      {TRACK_LABEL_BY_ID[item.repo.track]}
                      {item.repo.language ? ` · ${item.repo.language}` : ''}
                      {item.repo.license ? ` · ${item.repo.license}` : ''}
                    </p>
                    <h2
                      id="github-preview-modal-title"
                      className="mt-2 font-sans text-[20px] leading-[1.3] font-medium tracking-[-0.02em] text-[#111315] sm:text-[22px]"
                    >
                      {item.repo.name}
                    </h2>
                    <p className="mt-1 font-mono text-[12px] text-[#5F6368]">
                      {item.repo.fullName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close repository preview dialog"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#5F6368] transition-colors duration-150 hover:border-[#111315] hover:text-[#111315]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-7">
                  <div>
                    <p className="font-sans text-[12px] font-medium text-[#5F6368]">
                      Overview
                    </p>
                    <p className="mt-2 font-sans text-[15px] leading-[1.7] text-[#3C4043]">
                      {item.repo.description}
                    </p>
                  </div>

                  {/* Repository Telemetry Grid */}
                  <dl className="grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-4">
                    <div>
                      <dt className="font-sans text-[12px] text-[#5F6368]">
                        Stars
                      </dt>
                      <dd className="mt-1 font-mono text-[14px] font-medium text-[#111315] tabular-nums">
                        {item.repo.stars}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[12px] text-[#5F6368]">
                        Forks
                      </dt>
                      <dd className="mt-1 font-mono text-[14px] font-medium text-[#111315] tabular-nums">
                        {item.repo.forks}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[12px] text-[#5F6368]">
                        Open Issues
                      </dt>
                      <dd className="mt-1 font-mono text-[14px] font-medium text-[#111315] tabular-nums">
                        {item.repo.openIssues}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[12px] text-[#5F6368]">
                        Default Branch
                      </dt>
                      <dd className="mt-1 font-mono text-[14px] font-medium text-[#111315]">
                        {item.repo.defaultBranch}
                      </dd>
                    </div>
                  </dl>

                  {/* Secondary Metadata Row */}
                  <div className="border-t border-[#E5E7EB] pt-5">
                    <p className="font-mono text-[12px] text-[#5F6368] tabular-nums">
                      Updated {formatArchivalDate(item.repo.pushedAt)}
                      {item.repo.topics.length > 0
                        ? ` · Topics: ${item.repo.topics.join(' / ')}`
                        : ` · Track: ${TRACK_LABEL_BY_ID[item.repo.track]}`}
                    </p>
                  </div>

                  {/* Wrapped HTTPS Clone Block */}
                  <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-sans text-[12px] font-medium text-[#3C4043]">
                        Clone via HTTPS
                      </span>
                      <button
                        type="button"
                        data-testid="copy-clone-button"
                        onClick={() =>
                          handleCopyClone(item.repo.name, `repo:${item.repo.name}`)
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-1.5 font-sans text-[12px] font-medium whitespace-nowrap text-[#111315] transition-colors duration-150 hover:border-[#111315]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Clone</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre
                      data-testid="modal-clone-command"
                      className="mt-3 whitespace-pre-wrap break-all font-mono text-[12px] leading-[1.6] text-[#111315]"
                    >
                      {buildGitCloneCommand(item.repo.name)}
                    </pre>
                  </div>
                </div>

                {/* Pinned Footer */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] bg-white px-6 py-4 sm:px-7">
                  {item.repo.homepage ? (
                    <a
                      href={item.repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-[13px] font-medium text-[#3C4043] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
                    >
                      <span>Project homepage</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="font-sans text-[13px] font-medium text-[#3C4043] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
                    >
                      Close preview
                    </button>
                  )}

                  <a
                    href={item.repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="modal-open-github-link"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                  >
                    <span>Open on GitHub</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <>
                {/* Forthcoming Track Preview Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E7EB] bg-white px-6 py-5 sm:px-7">
                  <div className="min-w-0">
                    <p className="font-mono text-[12px] text-[#5F6368] tabular-nums">
                      {item.track.index} · {item.track.trackLabel} · {item.track.status}
                    </p>
                    <h2
                      id="github-preview-modal-title"
                      className="mt-2 font-sans text-[20px] leading-[1.3] font-medium tracking-[-0.02em] text-[#111315] sm:text-[22px]"
                    >
                      {item.track.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close forthcoming release preview dialog"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] text-[#5F6368] transition-colors duration-150 hover:border-[#111315] hover:text-[#111315]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Forthcoming Track Body */}
                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-7">
                  <div>
                    <p className="font-sans text-[12px] font-medium text-[#5F6368]">
                      Planned Technical Scope
                    </p>
                    <p className="mt-2 font-sans text-[15px] leading-[1.7] text-[#3C4043]">
                      {item.track.scope}
                    </p>
                  </div>

                  <div className="border-t border-[#E5E7EB] pt-5">
                    <p className="font-sans text-[12px] font-medium text-[#5F6368]">
                      Expected Artifacts
                    </p>
                    <p className="mt-2 font-mono text-[13px] text-[#111315]">
                      {item.track.expectedArtifacts}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                    <p className="font-sans text-[13px] leading-[1.6] text-[#5F6368]">
                      This track is listed transparently ahead of its initial public
                      repository cut. Once published under{' '}
                      <span className="font-mono text-[#111315]">@CHORD-ai-org</span>,
                      it will automatically appear in the live repository index above.
                    </p>
                  </div>
                </div>

                {/* Pinned Footer */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#E5E7EB] bg-white px-6 py-4 sm:px-7">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-sans text-[13px] font-medium text-[#3C4043] underline decoration-[#D1D5DB] underline-offset-4 transition-colors duration-150 hover:text-[#111315] hover:decoration-[#111315]"
                  >
                    Done
                  </button>

                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#111315] px-5 font-sans text-[13px] font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#2B2F36]"
                  >
                    <span>Follow CHORD-ai-org</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
