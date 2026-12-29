'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  X,
} from 'lucide-react';
import {
  CAREERS_RECIPIENT_EMAIL,
  formatRoleLocationMeta,
  validateApplicationInput,
  type ApplicationFieldErrors,
  type ApplicationFormInput,
  type CareerRole,
} from '@/lib/careersData';
import { cn } from '@/lib/utils';

export interface SubmittedApplicationReceipt {
  roleId: string;
  roleTitle: string;
  applicantName: string;
  applicantEmail: string;
  referenceCode: string;
  deliveryMode: 'direct' | 'mailto-fallback';
  recipient: string;
  mailtoHref: string;
  plainTextSummary: string;
  submittedAt: string;
}

export type ActiveDrawerTarget =
  | { kind: 'role'; role: CareerRole }
  | { kind: 'general' }
  | null;

interface RoleDetailDrawerProps {
  target: ActiveDrawerTarget;
  existingReceipt: SubmittedApplicationReceipt | null;
  onClose: () => void;
  onSubmitSuccess: (receipt: SubmittedApplicationReceipt) => void;
}

const EMPTY_FORM: ApplicationFormInput = {
  fullName: '',
  email: '',
  locationTimezone: '',
  portfolioUrl: '',
  note: '',
};

type DrawerView = 'details' | 'apply' | 'submitted';

interface RoleDrawerPanelProps {
  target: NonNullable<ActiveDrawerTarget>;
  existingReceipt: SubmittedApplicationReceipt | null;
  onClose: () => void;
  onSubmitSuccess: RoleDetailDrawerProps['onSubmitSuccess'];
}

interface ApplyApiResponse {
  ok?: boolean;
  error?: string;
  fieldErrors?: ApplicationFieldErrors;
  deliveryMode?: 'direct' | 'mailto-fallback';
  referenceCode?: string;
  recipient?: string;
  roleId?: string;
  roleTitle?: string;
  mailtoHref?: string;
  plainTextSummary?: string;
  submittedAt?: string;
}

function RoleDrawerPanel({
  target,
  existingReceipt,
  onClose,
  onSubmitSuccess,
}: RoleDrawerPanelProps) {
  const [view, setView] = useState<DrawerView>(() =>
    target.kind === 'general'
      ? existingReceipt
        ? 'submitted'
        : 'apply'
      : 'details'
  );
  const [formValues, setFormValues] =
    useState<ApplicationFormInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<ApplicationFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [latestReceipt, setLatestReceipt] =
    useState<SubmittedApplicationReceipt | null>(existingReceipt);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const locationId = useId();
  const urlId = useId();
  const noteId = useId();

  // Lock background scroll, move focus to close control, and bind Escape key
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

  const activeTitle =
    target.kind === 'general'
      ? 'Founder Team — General Interest'
      : target.role.title;
  const activeRoleId =
    target.kind === 'general' ? 'general-interest' : target.role.id;
  const activeReceipt = latestReceipt ?? existingReceipt;

  const handleFieldChange = (
    field: keyof ApplicationFormInput,
    value: string
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (submitError) {
      setSubmitError(null);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validation = validateApplicationInput(formValues);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roleId: activeRoleId,
          fullName: formValues.fullName.trim(),
          email: formValues.email.trim(),
          locationTimezone: formValues.locationTimezone.trim(),
          portfolioUrl: formValues.portfolioUrl.trim(),
          note: formValues.note.trim(),
        }),
      });

      const data = (await response.json()) as ApplyApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            `We could not process your submission right now. You may also email ${CAREERS_RECIPIENT_EMAIL} directly.`
        );
        return;
      }

      const receipt: SubmittedApplicationReceipt = {
        roleId: data.roleId || activeRoleId,
        roleTitle: data.roleTitle || activeTitle,
        applicantName: formValues.fullName.trim(),
        applicantEmail: formValues.email.trim(),
        referenceCode: data.referenceCode || 'CHRD-01000',
        deliveryMode: data.deliveryMode || 'mailto-fallback',
        recipient: data.recipient || CAREERS_RECIPIENT_EMAIL,
        mailtoHref: data.mailtoHref || `mailto:${CAREERS_RECIPIENT_EMAIL}`,
        plainTextSummary: data.plainTextSummary || '',
        submittedAt: data.submittedAt || new Date().toISOString(),
      };

      onSubmitSuccess(receipt);
      setLatestReceipt(receipt);
      setErrors({});
      setFormValues(EMPTY_FORM);
      setCopiedSummary(false);
      setView('submitted');
    } catch {
      setSubmitError(
        `Network error while sending your application. Please try again or email ${CAREERS_RECIPIENT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!activeReceipt?.plainTextSummary) return;
    try {
      await navigator.clipboard.writeText(activeReceipt.plainTextSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts; mailto link remains active.
    }
  };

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
      className="relative z-10 flex h-dvh w-full max-w-[620px] flex-col bg-white text-[#0D0D0D] shadow-[-16px_0_48px_rgba(13,13,13,0.12)]"
    >
      {/* Top Bar inside Drawer */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E8E8EC] px-6 py-4 sm:px-8">
        <div className="min-w-0 font-sans text-xs text-[#6E6E73]">
          {target.kind === 'role' ? (
            <p className="truncate">
              <span>{target.role.team}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{formatRoleLocationMeta(target.role)}</span>
            </p>
          ) : (
            <p className="truncate">
              CHORD AI · Founder Team · Open application
            </p>
          )}
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close role drawer"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4A4A50] transition-colors duration-150 hover:bg-[#F3F3F5] hover:text-[#0D0D0D]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Segmented Mode Switcher for Specific Roles */}
      {target.kind === 'role' && (
        <div className="flex items-center justify-between gap-4 border-b border-[#E8E8EC] px-6 py-3 sm:px-8">
          <div
            role="tablist"
            aria-label="Role view"
            className="inline-flex items-center gap-1 rounded-lg bg-[#F5F5F7] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'details'}
              onClick={() => setView('details')}
              className={cn(
                'rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap transition-colors duration-150',
                view === 'details'
                  ? 'bg-white text-[#0D0D0D] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                  : 'text-[#5C5C62] hover:text-[#0D0D0D]'
              )}
            >
              Role overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'apply' || view === 'submitted'}
              onClick={() => setView(activeReceipt ? 'submitted' : 'apply')}
              className={cn(
                'rounded-md px-3.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap transition-colors duration-150',
                view === 'apply' || view === 'submitted'
                  ? 'bg-white text-[#0D0D0D] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                  : 'text-[#5C5C62] hover:text-[#0D0D0D]'
              )}
            >
              {activeReceipt ? 'Submission receipt' : 'Apply'}
            </button>
          </div>

          <span className="font-sans text-xs text-[#76767D]">
            {target.role.employmentType}
          </span>
        </div>
      )}

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-12 sm:px-8">
        {view === 'details' && target.kind === 'role' && (
          <div>
            <h2
              id={titleId}
              className="font-serif text-[1.875rem] font-normal leading-[1.15] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2.125rem] [text-wrap:balance]"
            >
              {target.role.title}
            </h2>

            <p className="mt-4 font-serif text-[1.0625rem] leading-[1.65] text-[#4A4A50]">
              {target.role.summary}
            </p>

            <p className="mt-4 font-sans text-xs text-[#76767D]">
              Founder Team · Pre-salary stage compensated via founding equity
              pool · Applications route to {CAREERS_RECIPIENT_EMAIL}.
            </p>

            <div className="mt-9 space-y-8 border-t border-[#E8E8EC] pt-8">
              <section>
                <h3 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
                  About the role
                </h3>
                <p className="mt-3 font-sans text-[0.9375rem] leading-[1.68] text-[#4A4A50]">
                  {target.role.teamContext}
                </p>
              </section>

              <section className="border-t border-[#E8E8EC] pt-7">
                <h3 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
                  In this role, you will
                </h3>
                <ul className="mt-3.5 space-y-3 font-sans text-[0.9375rem] leading-[1.65] text-[#4A4A50]">
                  {target.role.responsibilities.map((item) => (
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
                  {target.role.qualifications.map((item) => (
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
        )}

        {view === 'apply' && (
          <div>
            <h2
              id={titleId}
              className="font-serif text-[1.75rem] font-normal leading-[1.16] tracking-[-0.025em] text-[#0D0D0D] sm:text-[2rem] [text-wrap:balance]"
            >
              {target.kind === 'general'
                ? 'Submit general interest'
                : `Apply for ${target.role.title}`}
            </h2>
            <p className="mt-3 font-sans text-sm leading-[1.65] text-[#5C5C62]">
              {target.kind === 'general'
                ? `Tell us what you are studying or building. Submissions route directly to ${CAREERS_RECIPIENT_EMAIL}.`
                : `Share a brief introduction and links to work you are proud of. Submissions route directly to ${CAREERS_RECIPIENT_EMAIL}.`}
            </p>

            {submitError && (
              <div
                role="alert"
                className="mt-6 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 font-sans text-xs leading-relaxed text-[#991B1B]"
              >
                {submitError}
              </div>
            )}

            <form
              id="careers-application-form"
              noValidate
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <div>
                <label
                  htmlFor={nameId}
                  className="block font-sans text-xs font-medium text-[#0D0D0D]"
                >
                  Full name <span className="text-[#76767D]">(required)</span>
                </label>
                <input
                  id={nameId}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formValues.fullName}
                  onChange={(e) =>
                    handleFieldChange('fullName', e.target.value)
                  }
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? `${nameId}-error` : undefined
                  }
                  placeholder="Ada Lovelace"
                  className={cn(
                    'mt-2 block w-full rounded-lg border bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-sm text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors focus:bg-white focus:outline-none',
                    errors.fullName
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.fullName && (
                  <p
                    id={`${nameId}-error`}
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="block font-sans text-xs font-medium text-[#0D0D0D]"
                >
                  Email address{' '}
                  <span className="text-[#76767D]">(required)</span>
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formValues.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? `${emailId}-error` : undefined
                  }
                  placeholder="ada@example.org"
                  className={cn(
                    'mt-2 block w-full rounded-lg border bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-sm text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors focus:bg-white focus:outline-none',
                    errors.email
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.email && (
                  <p
                    id={`${emailId}-error`}
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={locationId}
                  className="block font-sans text-xs font-medium text-[#0D0D0D]"
                >
                  Location / Timezone{' '}
                  <span className="text-[#76767D]">(optional)</span>
                </label>
                <input
                  id={locationId}
                  name="locationTimezone"
                  type="text"
                  value={formValues.locationTimezone}
                  onChange={(e) =>
                    handleFieldChange('locationTimezone', e.target.value)
                  }
                  aria-invalid={Boolean(errors.locationTimezone)}
                  aria-describedby={
                    errors.locationTimezone ? `${locationId}-error` : undefined
                  }
                  placeholder="e.g., Chengdu (UTC+8) or Remote (UTC-5)"
                  className={cn(
                    'mt-2 block w-full rounded-lg border bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-sm text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors focus:bg-white focus:outline-none',
                    errors.locationTimezone
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.locationTimezone && (
                  <p
                    id={`${locationId}-error`}
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.locationTimezone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={urlId}
                  className="block font-sans text-xs font-medium text-[#0D0D0D]"
                >
                  Portfolio, GitHub, or LinkedIn{' '}
                  <span className="text-[#76767D]">(optional)</span>
                </label>
                <input
                  id={urlId}
                  name="portfolioUrl"
                  type="url"
                  value={formValues.portfolioUrl}
                  onChange={(e) =>
                    handleFieldChange('portfolioUrl', e.target.value)
                  }
                  aria-invalid={Boolean(errors.portfolioUrl)}
                  aria-describedby={
                    errors.portfolioUrl ? `${urlId}-error` : undefined
                  }
                  placeholder="https://github.com/username"
                  className={cn(
                    'mt-2 block w-full rounded-lg border bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-sm text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors focus:bg-white focus:outline-none',
                    errors.portfolioUrl
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.portfolioUrl && (
                  <p
                    id={`${urlId}-error`}
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.portfolioUrl}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={noteId}
                  className="block font-sans text-xs font-medium text-[#0D0D0D]"
                >
                  Why CHORD AI &amp; relevant work{' '}
                  <span className="text-[#76767D]">(required)</span>
                </label>
                <textarea
                  id={noteId}
                  name="note"
                  rows={5}
                  value={formValues.note}
                  onChange={(e) => handleFieldChange('note', e.target.value)}
                  aria-invalid={Boolean(errors.note)}
                  aria-describedby={
                    errors.note ? `${noteId}-error` : undefined
                  }
                  placeholder="Share a project, paper, visual portfolio, or system you built and what draws you to the Founder Team."
                  className={cn(
                    'mt-2 block w-full resize-y rounded-lg border bg-[#FAFAFB] px-3.5 py-2.5 font-sans text-sm leading-relaxed text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors focus:bg-white focus:outline-none',
                    errors.note
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.note && (
                  <p
                    id={`${noteId}-error`}
                    role="alert"
                    className="mt-1.5 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.note}
                  </p>
                )}
              </div>
            </form>
          </div>
        )}

        {view === 'submitted' && activeReceipt && (
          <div data-testid="application-receipt" className="py-4">
            <div className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[#166534]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {activeReceipt.deliveryMode === 'direct'
                  ? `Application sent to ${activeReceipt.recipient}`
                  : `Application packet prepared for ${activeReceipt.recipient}`}
              </span>
            </div>

            <h2
              id={titleId}
              className="mt-4 font-serif text-[2rem] font-normal leading-[1.15] tracking-[-0.025em] text-[#0D0D0D]"
            >
              Thank you, {activeReceipt.applicantName}.
            </h2>

            {activeReceipt.deliveryMode === 'direct' ? (
              <p className="mt-3 font-sans text-sm leading-[1.68] text-[#5C5C62]">
                Your application for{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {activeReceipt.roleTitle}
                </span>{' '}
                has been delivered directly to{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {activeReceipt.recipient}
                </span>
                .
              </p>
            ) : (
              <p className="mt-3 font-sans text-sm leading-[1.68] text-[#5C5C62]">
                Your application for{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {activeReceipt.roleTitle}
                </span>{' '}
                is formatted and ready. Use the button below to dispatch it via
                your email client to{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {activeReceipt.recipient}
                </span>
                , or copy the plain-text summary directly.
              </p>
            )}

            <dl className="mt-8 divide-y divide-[#E8E8EC] border-t border-b border-[#E8E8EC] font-sans text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#6E6E73]">Reference</dt>
                <dd className="font-mono text-xs text-[#0D0D0D] tabular-nums">
                  {activeReceipt.referenceCode}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#6E6E73]">Recipient</dt>
                <dd className="text-right font-mono text-xs text-[#0D0D0D]">
                  {activeReceipt.recipient}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#6E6E73]">Role</dt>
                <dd className="text-right font-medium text-[#0D0D0D]">
                  {activeReceipt.roleTitle}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[#6E6E73]">Contact email</dt>
                <dd className="text-right text-[#0D0D0D]">
                  {activeReceipt.applicantEmail}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {activeReceipt.deliveryMode === 'mailto-fallback' ? (
                <a
                  data-testid="mailto-handoff-link"
                  href={activeReceipt.mailtoHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email ({activeReceipt.recipient})</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D0D0D] px-5 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
                >
                  Return to open roles
                </button>
              )}

              {activeReceipt.plainTextSummary && (
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#E2E2E7] px-4 py-2.5 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-colors hover:bg-[#F5F5F7]"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy summary</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              {activeReceipt.deliveryMode === 'mailto-fallback' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center font-sans text-sm font-medium text-[#4A4A50] whitespace-nowrap transition-colors hover:text-[#0D0D0D]"
                >
                  Return to open roles
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setFormValues(EMPTY_FORM);
                  setErrors({});
                  setSubmitError(null);
                  setView('apply');
                }}
                className="inline-flex min-h-[40px] items-center font-sans text-sm font-medium text-[#4A4A50] whitespace-nowrap transition-colors hover:text-[#0D0D0D]"
              >
                Submit updated note
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar */}
      {view === 'details' && target.kind === 'role' && (
        <div className="flex items-center justify-between gap-4 border-t border-[#E8E8EC] bg-white px-6 py-4 sm:px-8">
          <p className="font-sans text-xs text-[#6E6E73]">
            {activeReceipt
              ? `Submitted · Ref ${activeReceipt.referenceCode}`
              : formatRoleLocationMeta(target.role)}
          </p>
          <button
            type="button"
            onClick={() => setView(activeReceipt ? 'submitted' : 'apply')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#262626]"
          >
            <span>
              {activeReceipt
                ? 'View submission receipt'
                : 'Apply for this role'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {view === 'apply' && (
        <div className="flex items-center justify-between gap-4 border-t border-[#E8E8EC] bg-white px-6 py-4 sm:px-8">
          {target.kind === 'role' ? (
            <button
              type="button"
              onClick={() => setView('details')}
              disabled={isSubmitting}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-[#5C5C62] whitespace-nowrap transition-colors hover:text-[#0D0D0D] disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to overview</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="inline-flex min-h-[44px] items-center font-sans text-sm font-medium text-[#5C5C62] whitespace-nowrap transition-colors hover:text-[#0D0D0D] disabled:opacity-50"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            form="careers-application-form"
            disabled={isSubmitting}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit application</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </motion.aside>
  );
}

export function RoleDetailDrawer({
  target,
  existingReceipt,
  onClose,
  onSubmitSuccess,
}: RoleDetailDrawerProps) {
  const panelKey =
    target === null
      ? 'closed'
      : target.kind === 'general'
        ? 'general'
        : target.role.id;

  return (
    <AnimatePresence>
      {target && (
        <div
          key="careers-drawer-shell"
          className="fixed inset-0 z-[70] flex justify-end"
          role="presentation"
        >
          {/* Backdrop scrim */}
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

          <RoleDrawerPanel
            key={panelKey}
            target={target}
            existingReceipt={existingReceipt}
            onClose={onClose}
            onSubmitSuccess={onSubmitSuccess}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
