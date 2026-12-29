'use client';

import { useEffect, useId, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import {
  CAREERS_RECIPIENT_EMAIL,
  formatRoleLocationMeta,
  type CareerRole,
} from '@/lib/careersData';

interface RoleDetailDrawerProps {
  role: CareerRole | null;
  onClose: () => void;
}

interface RoleDrawerPanelProps {
  role: CareerRole;
  onClose: () => void;
}

function RoleDrawerPanel({ role, onClose }: RoleDrawerPanelProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const applyHref = `/company/careers/apply?role=${encodeURIComponent(role.id)}`;

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid="role-detail-drawer"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex h-dvh w-full max-w-[600px] flex-col bg-white text-[#0D0D0D] shadow-[-16px_0_48px_rgba(13,13,13,0.12)]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E8E8EC] px-6 py-4 sm:px-8">
        <p className="min-w-0 truncate font-sans text-xs text-[#6E6E73]">
          <span>{role.team}</span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span>{formatRoleLocationMeta(role)}</span>
        </p>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close role overview"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4A4A50] transition-colors duration-150 hover:bg-[#F3F3F5] hover:text-[#0D0D0D]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Role Overview Body */}
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-12 sm:px-8">
        <h2
          id={titleId}
          className="font-serif text-[1.875rem] font-normal leading-[1.15] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.125rem] [text-wrap:balance]"
        >
          {role.title}
        </h2>

        <p className="mt-4 font-serif text-[1.0625rem] leading-[1.65] text-[#4A4A50]">
          {role.summary}
        </p>

        <p className="mt-4 font-sans text-xs text-[#76767D]">
          Founder Team · Pre-salary stage compensated via founding equity pool ·
          Applications route to {CAREERS_RECIPIENT_EMAIL}.
        </p>

        <div className="mt-9 space-y-8 border-t border-[#E8E8EC] pt-8">
          <section>
            <h3 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
              About the role
            </h3>
            <p className="mt-3 font-sans text-[0.9375rem] leading-[1.68] text-[#4A4A50]">
              {role.teamContext}
            </p>
          </section>

          <section className="border-t border-[#E8E8EC] pt-7">
            <h3 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
              In this role, you will
            </h3>
            <ul className="mt-3.5 space-y-3 font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#76767D]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-[#E8E8EC] pt-7">
            <h3 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
              What we look for
            </h3>
            <ul className="mt-3.5 space-y-3 font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
              {role.qualifications.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#76767D]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Sticky Bottom Action Bar -> Dedicated Full-Page Application */}
      <div className="flex items-center justify-between gap-4 border-t border-[#E8E8EC] bg-white px-6 py-4 sm:px-8">
        <p className="font-sans text-xs text-[#6E6E73]">
          {formatRoleLocationMeta(role)}
        </p>
        <Link
          href={applyHref}
          onClick={onClose}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
        >
          <span>Apply for this role</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.aside>
  );
}

export function RoleDetailDrawer({ role, onClose }: RoleDetailDrawerProps) {
  return (
    <AnimatePresence>
      {role && (
        <div
          key="careers-drawer-shell"
          className="fixed inset-0 z-[70] flex justify-end"
          role="presentation"
        >
          <motion.div
            key="careers-drawer-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0D0D]/32 backdrop-blur-[2px]"
          />

          <RoleDrawerPanel key={role.id} role={role} onClose={onClose} />
        </div>
      )}
    </AnimatePresence>
  );
}
