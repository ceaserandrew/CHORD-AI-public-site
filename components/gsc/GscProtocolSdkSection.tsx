'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { GSC_SDK_EXAMPLES, type GscSdkTabId } from '@/lib/gscData';
import { cn } from '@/lib/utils';

export function GscProtocolSdkSection() {
  const [activeTab, setActiveTab] = useState<GscSdkTabId>('hydrate');
  const [copiedTab, setCopiedTab] = useState<GscSdkTabId | null>(null);

  const currentExample =
    GSC_SDK_EXAMPLES.find((ex) => ex.id === activeTab) ?? GSC_SDK_EXAMPLES[0];

  const isCopied = copiedTab === currentExample.id;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentExample.code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentExample.code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedTab(currentExample.id);
    window.setTimeout(() => {
      setCopiedTab((curr) => (curr === currentExample.id ? null : curr));
    }, 2000);
  };

  return (
    <div
      data-testid="gsc-protocol-sdk-stage"
      className="mx-auto mt-10 max-w-[1040px]"
    >
      {/* Centered SDK Operation Tabs */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="GSC SDK code examples"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#E5E5E5] bg-[#F7F7F8] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GSC_SDK_EXAMPLES.map((example) => {
            const active = example.id === activeTab;
            return (
              <button
                key={example.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`sdk-tab-${example.id}`}
                onClick={() => setActiveTab(example.id)}
                className={cn(
                  'h-9 shrink-0 cursor-pointer rounded-full px-4 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]',
                  active
                    ? 'bg-[#0D0D0D] text-white'
                    : 'text-[#5D5D5D] hover:text-[#0D0D0D]'
                )}
              >
                {example.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Card */}
      <div className="mt-6 rounded-3xl border border-[#E5E5E5] bg-[#F7F7F8] p-5 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-[#E5E5E5] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[12px] font-medium text-[#0F62FE]">
              {currentExample.endpointMeta}
            </p>
            <p className="mt-1 font-sans text-[14px] leading-[1.6] text-[#3A3A3D]">
              {currentExample.description}
            </p>
          </div>

          <button
            type="button"
            data-testid="sdk-copy-button"
            onClick={handleCopyCode}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#D4D4D8] bg-white px-4 font-sans text-[12px] font-medium whitespace-nowrap text-[#0D0D0D] transition-colors duration-150 hover:border-[#0D0D0D] sm:self-auto"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0E6F3A]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#5D5D5D]" aria-hidden="true" />
                <span>Copy snippet</span>
              </>
            )}
          </button>
        </div>

        {/* Side-by-Side Request & Deterministic Envelope */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#EFEFEF] px-4 py-2.5">
              <span className="font-mono text-[11px] text-[#6E6E73]">
                TypeScript SDK
              </span>
              <span className="font-mono text-[11px] text-[#8E939A]">
                @chord-ai/gsc
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.68] text-[#0D0D0D] sm:p-5">
              <code>{currentExample.code}</code>
            </pre>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#EFEFEF] px-4 py-2.5">
              <span className="font-mono text-[11px] text-[#6E6E73]">
                Structured Response
              </span>
              <span className="font-mono text-[11px] text-[#0E6F3A]">
                JSON Envelope
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.68] text-[#3A3A3D] sm:p-5">
              <code>{currentExample.responseJson}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
