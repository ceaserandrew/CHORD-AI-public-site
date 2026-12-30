'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { GSC_SDK_EXAMPLES, type GscSdkTabId } from '@/lib/gscData';
import { cn } from '@/lib/utils';

export function GscSdkInspector() {
  const [activeTab, setActiveTab] = useState<GscSdkTabId>('hydrate');
  const [copiedId, setCopiedId] = useState<GscSdkTabId | null>(null);

  const current =
    GSC_SDK_EXAMPLES.find((ex) => ex.id === activeTab) ?? GSC_SDK_EXAMPLES[0];

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(current.code);
      }
      setCopiedId(current.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === current.id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(current.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === current.id ? null : prev));
      }, 1800);
    }
  };

  const isCopied = copiedId === current.id;

  return (
    <div
      data-testid="gsc-sdk-inspector"
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080B] bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(255,255,255,0.032),transparent_70%)] p-6 sm:p-9"
    >
      {/* 1px Top-Edge Optical Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Top Bar: Endpoint Metadata + Tabs + Copy */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#7DD3FC]">
            {current.endpointMeta}
          </p>
          <p className="mt-1.5 max-w-[54ch] font-serif text-[0.98rem] leading-[1.6] text-[#C8C8CE]">
            {current.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="GSC SDK operations"
          className="inline-flex items-center gap-1 self-start rounded-lg border border-white/[0.09] bg-black/60 p-1 sm:self-auto"
        >
          {GSC_SDK_EXAMPLES.map((ex) => {
            const selected = ex.id === activeTab;
            return (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(ex.id)}
                className={cn(
                  'cursor-pointer rounded-md px-3 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  selected
                    ? 'bg-[#F5F5F4] text-black'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                )}
              >
                {ex.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Code & Live Protocol Payload */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-black/80 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <span className="font-mono text-[11px] text-[#7A7A85]">
              TypeScript · @chord-ai/gsc
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${current.label} TypeScript snippet`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-sans text-[11px] font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-white"
            >
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                  <span className="text-[#7DD3FC]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.68] text-[#E4E4E7]">
            <code>{current.code}</code>
          </pre>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-black/60 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <span className="font-mono text-[11px] text-[#7A7A85]">
              Structured Response · JSON
            </span>
            <span className="font-mono text-[11px] text-[#7DD3FC]">
              deterministic
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.64] text-[#A1A1AA]">
            <code>{current.responseJson}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
