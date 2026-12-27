'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

const COMPANY_TRACKS = [
  'Researcher',
  'Engineer',
  'Independent Research Group',
  'Academic or Institutional Partner',
] as const;

const ENTERPRISE_TRACKS = [
  'Enterprise Solutions',
  'Agent Infrastructure',
  'Custom Private Deployment',
  'Strategic Partnership',
] as const;

export interface CollaborateBriefFormProps {
  context?: 'company' | 'enterprise';
}

export function CollaborateBriefForm({
  context = 'company',
}: CollaborateBriefFormProps) {
  const tracks = context === 'enterprise' ? ENTERPRISE_TRACKS : COMPANY_TRACKS;
  const [track, setTrack] = useState<string>(tracks[0]);
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [topic, setTopic] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isEnterprise = context === 'enterprise';

  function handlePrepareBrief(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedTopic = topic.trim();

    if (!trimmedName || !trimmedTopic) {
      setError(
        isEnterprise
          ? 'Please provide both your name and a short summary of your enterprise inquiry.'
          : 'Please provide both your name and a brief description of your proposed collaboration.'
      );
      setPreparedBrief(null);
      return;
    }

    setError(null);
    const lines = [
      `${isEnterprise ? 'Enterprise Inquiry' : 'Collaboration Track'}: ${track}`,
      `Name: ${trimmedName}`,
      affiliation.trim()
        ? `${isEnterprise ? 'Organization' : 'Affiliation / Group'}: ${affiliation.trim()}`
        : null,
      '',
      'Inquiry:',
      trimmedTopic,
    ].filter((line): line is string => line !== null);

    setPreparedBrief(lines.join('\n'));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <span className="block text-xs font-medium text-ink-muted">
          {isEnterprise ? 'Inquiry scope' : 'Collaboration pathway'}
        </span>
        <div
          role="group"
          aria-label={isEnterprise ? 'Inquiry scope' : 'Collaboration pathway'}
          className="mt-3 flex flex-wrap gap-2"
        >
          {tracks.map((option) => {
            const selected = track === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setTrack(option)}
                aria-pressed={selected}
                className={cn(
                  'min-h-[40px] cursor-pointer rounded-md border px-3.5 py-2 text-sm whitespace-nowrap transition-colors duration-150',
                  selected
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:text-ink'
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handlePrepareBrief} noValidate className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="collab-name"
              className="block text-sm font-medium text-ink"
            >
              Name
            </label>
            <input
              id="collab-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="mt-2 block w-full rounded-md border border-border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="collab-affiliation"
              className="block text-sm font-medium text-ink"
            >
              {isEnterprise
                ? 'Organization (optional)'
                : 'Affiliation or group (optional)'}
            </label>
            <input
              id="collab-affiliation"
              name="affiliation"
              type="text"
              value={affiliation}
              onChange={(e) => setAffiliation(e.target.value)}
              placeholder={
                isEnterprise
                  ? 'Company or institution'
                  : 'Lab, institution, or independent'
              }
              className="mt-2 block w-full rounded-md border border-border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="collab-topic"
            className="block text-sm font-medium text-ink"
          >
            {isEnterprise
              ? 'Deployment goals or commercial inquiry'
              : 'Research interest or collaboration proposal'}
          </label>
          <textarea
            id="collab-topic"
            name="topic"
            rows={4}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={
              isEnterprise
                ? 'Outline your workflow scope, security or residency requirements, and target timeline.'
                : 'Outline the problem space, research question, or system you would like to explore together.'
            }
            required
            className="mt-2 block w-full rounded-md border border-border-hairline bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-[#8B2E2E]">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap transition-colors duration-150 hover:bg-accent"
          >
            {isEnterprise
              ? 'Prepare Enterprise Brief'
              : 'Prepare Collaboration Brief'}
          </button>
          <span className="text-xs text-ink-muted">
            Direct submission endpoint will be connected once CHORD AI&apos;s
            official contact channels are configured.
          </span>
        </div>
      </form>

      {preparedBrief && (
        <div
          aria-live="polite"
          className="rounded-md border border-border-hairline bg-surface p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 border-b border-border-hairline pb-3">
            <h3 className="font-serif text-lg font-normal text-ink">
              Structured Brief Ready
            </h3>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-border-hairline px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-surface-subtle whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink-secondary">
            {preparedBrief}
          </pre>
        </div>
      )}
    </div>
  );
}
