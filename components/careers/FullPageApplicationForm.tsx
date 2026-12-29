'use client';

import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  FileText,
  Loader2,
  Mail,
  Upload,
  X,
} from 'lucide-react';
import {
  ALLOWED_RESUME_EXTENSIONS,
  CAREERS_RECIPIENT_EMAIL,
  CAREER_ROLES,
  formatFileSize,
  formatRoleLocationMeta,
  resolveCareerRoleTitle,
  sanitizeResumeFilename,
  validateApplicationInput,
  validateResumeFileMeta,
  type ApplicationFieldErrors,
  type ApplicationFormInput,
  type CareerRole,
  type ResumeFileMeta,
} from '@/lib/careersData';
import { cn } from '@/lib/utils';

export interface FullPageApplicationFormProps {
  initialRoleId: string;
}

interface SubmittedApplicationReceipt {
  roleId: string;
  roleTitle: string;
  applicantName: string;
  applicantEmail: string;
  referenceCode: string;
  deliveryMode: 'direct' | 'mailto-fallback';
  recipient: string;
  mailtoHref: string;
  plainTextSummary: string;
  resumeFilename: string | null;
  submittedAt: string;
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
  resumeFilename?: string | null;
  submittedAt?: string;
}

const EMPTY_FORM: ApplicationFormInput = {
  fullName: '',
  email: '',
  personalWebsite: '',
  githubUrl: '',
  otherProfiles: '',
  experience: '',
  personalPortrait: '',
  resumeFile: null,
};

const RESUME_ACCEPT_ATTR = ALLOWED_RESUME_EXTENSIONS.join(',');

export function FullPageApplicationForm({
  initialRoleId,
}: FullPageApplicationFormProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(initialRoleId);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [formValues, setFormValues] =
    useState<ApplicationFormInput>(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [errors, setErrors] = useState<ApplicationFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedApplicationReceipt | null>(
    null
  );
  const [copiedSummary, setCopiedSummary] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const roleSelectId = useId();
  const fullNameId = useId();
  const emailId = useId();
  const websiteId = useId();
  const githubId = useId();
  const otherProfilesId = useId();
  const experienceId = useId();
  const portraitId = useId();
  const resumeId = useId();

  const selectedRole: CareerRole | undefined = CAREER_ROLES.find(
    (role) => role.id === selectedRoleId
  );
  const activeRoleTitle =
    resolveCareerRoleTitle(selectedRoleId) ?? 'Founder Team — General Interest';

  const handleRoleChange = (nextRoleId: string) => {
    setSelectedRoleId(nextRoleId);
    setDetailsOpen(false);
    if (typeof window !== 'undefined') {
      const nextUrl = `/company/careers/apply?role=${encodeURIComponent(nextRoleId)}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const handleTextChange = (
    field: Exclude<keyof ApplicationFormInput, 'resumeFile'>,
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

  const attachResumeFile = (file: File | null) => {
    if (!file) {
      setSelectedFile(null);
      setFormValues((prev) => ({ ...prev, resumeFile: null }));
      setErrors((prev) => {
        if (!prev.resumeFile) return prev;
        const next = { ...prev };
        delete next.resumeFile;
        return next;
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    const meta: ResumeFileMeta = {
      name: sanitizeResumeFilename(file.name),
      size: file.size,
      type: file.type,
    };

    const validationError = validateResumeFileMeta(meta);
    if (validationError) {
      setSelectedFile(null);
      setFormValues((prev) => ({ ...prev, resumeFile: null }));
      setErrors((prev) => ({ ...prev, resumeFile: validationError }));
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    setSelectedFile(file);
    setFormValues((prev) => ({ ...prev, resumeFile: meta }));
    setErrors((prev) => {
      if (!prev.resumeFile) return prev;
      const next = { ...prev };
      delete next.resumeFile;
      return next;
    });
  };

  const handleFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0] ?? null;
    attachResumeFile(file);
  };

  const handleDropFile = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingFile(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    if (file) {
      attachResumeFile(file);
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
      const payload = new FormData();
      payload.set('roleId', selectedRoleId);
      payload.set('fullName', formValues.fullName.trim());
      payload.set('email', formValues.email.trim());
      payload.set('personalWebsite', formValues.personalWebsite.trim());
      payload.set('githubUrl', formValues.githubUrl.trim());
      payload.set('otherProfiles', formValues.otherProfiles.trim());
      payload.set('experience', formValues.experience.trim());
      payload.set('personalPortrait', formValues.personalPortrait.trim());
      if (selectedFile) {
        payload.set('resume', selectedFile, sanitizeResumeFilename(selectedFile.name));
      }

      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        body: payload,
      });

      const data = (await response.json()) as ApplyApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            `We could not process your application right now. You may also email ${CAREERS_RECIPIENT_EMAIL} directly.`
        );
        return;
      }

      setReceipt({
        roleId: data.roleId || selectedRoleId,
        roleTitle: data.roleTitle || activeRoleTitle,
        applicantName: formValues.fullName.trim(),
        applicantEmail: formValues.email.trim(),
        referenceCode: data.referenceCode || 'CHRD-01000',
        deliveryMode: data.deliveryMode || 'mailto-fallback',
        recipient: data.recipient || CAREERS_RECIPIENT_EMAIL,
        mailtoHref: data.mailtoHref || `mailto:${CAREERS_RECIPIENT_EMAIL}`,
        plainTextSummary: data.plainTextSummary || '',
        resumeFilename: data.resumeFilename ?? formValues.resumeFile?.name ?? null,
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
      setErrors({});
      setSubmitError(null);
      setCopiedSummary(false);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setSubmitError(
        `Network error while sending your application. Please try again or email ${CAREERS_RECIPIENT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!receipt?.plainTextSummary) return;
    try {
      await navigator.clipboard.writeText(receipt.plainTextSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard may be restricted; mailto link remains available.
    }
  };

  const handleResetForNewApplication = () => {
    setReceipt(null);
    setFormValues(EMPTY_FORM);
    setSelectedFile(null);
    setErrors({});
    setSubmitError(null);
    setCopiedSummary(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const inputBaseClass =
    'mt-2.5 block w-full rounded-lg border bg-[#FAFAFB] px-3.5 py-3 font-sans text-[0.9375rem] text-[#0D0D0D] placeholder:text-[#8E8E95] transition-colors duration-150 focus:bg-white focus:outline-none';

  return (
    <div className="min-h-dvh bg-white text-[#0D0D0D]">
      {/* Minimal Distraction-Free Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#EFEFF2] bg-white">
        <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/company/careers"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-sm font-medium text-[#5C5C62] whitespace-nowrap transition-colors duration-150 hover:text-[#0D0D0D]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Careers</span>
          </Link>

          <div className="flex items-center gap-5">
            <span className="hidden font-sans text-xs text-[#76767D] whitespace-nowrap sm:inline">
              Founder Team · Equity Pool
            </span>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center font-sans text-[0.9375rem] font-semibold tracking-[-0.02em] text-[#0D0D0D] whitespace-nowrap transition-opacity hover:opacity-75"
            >
              CHORD AI
            </Link>
          </div>
        </div>
      </header>

      {/* Centered Single-Column Application Canvas */}
      <main className="mx-auto w-full max-w-[640px] px-5 pt-12 pb-24 sm:px-6 sm:pt-16 sm:pb-28">
        {receipt ? (
          <motion.section
            key="receipt"
            data-testid="application-receipt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-labelledby="receipt-heading"
          >
            <div className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[#166534]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {receipt.deliveryMode === 'direct'
                  ? `Application delivered to ${receipt.recipient}`
                  : `Application packet ready for ${receipt.recipient}`}
              </span>
            </div>

            <h1
              id="receipt-heading"
              className="mt-5 font-serif text-[2.25rem] font-normal leading-[1.12] tracking-[-0.03em] text-[#0D0D0D] sm:text-[2.75rem]"
            >
              Thank you, {receipt.applicantName}.
            </h1>

            {receipt.deliveryMode === 'direct' ? (
              <p className="mt-4 font-sans text-[0.9375rem] leading-[1.7] text-[#4A4A50]">
                Your application for{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {receipt.roleTitle}
                </span>{' '}
                has been sent directly to{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {receipt.recipient}
                </span>
                . We read every submission carefully.
              </p>
            ) : (
              <p className="mt-4 font-sans text-[0.9375rem] leading-[1.7] text-[#4A4A50]">
                Your application for{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {receipt.roleTitle}
                </span>{' '}
                is structured and validated. Dispatch it via your email client
                to{' '}
                <span className="font-medium text-[#0D0D0D]">
                  {receipt.recipient}
                </span>
                , or copy the plain-text packet below.
                {receipt.resumeFilename
                  ? ` Please remember to attach ${receipt.resumeFilename} if sending from your local email app.`
                  : ''}
              </p>
            )}

            <dl className="mt-10 divide-y divide-[#ECECEF] border-t border-b border-[#ECECEF] font-sans text-sm">
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[#6E6E73]">Reference</dt>
                <dd className="font-mono text-xs text-[#0D0D0D] tabular-nums">
                  {receipt.referenceCode}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[#6E6E73]">Recipient</dt>
                <dd className="text-right font-mono text-xs text-[#0D0D0D]">
                  {receipt.recipient}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[#6E6E73]">Position</dt>
                <dd className="text-right font-medium text-[#0D0D0D]">
                  {receipt.roleTitle}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-[#6E6E73]">Contact email</dt>
                <dd className="text-right text-[#0D0D0D]">
                  {receipt.applicantEmail}
                </dd>
              </div>
              {receipt.resumeFilename && (
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#6E6E73]">Resume</dt>
                  <dd className="truncate text-right font-mono text-xs text-[#0D0D0D]">
                    {receipt.resumeFilename}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {receipt.deliveryMode === 'mailto-fallback' ? (
                <a
                  data-testid="mailto-handoff-link"
                  href={receipt.mailtoHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              ) : (
                <Link
                  href="/company/careers"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0D0D0D] px-6 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626]"
                >
                  Return to Careers
                </Link>
              )}

              {receipt.plainTextSummary && (
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DFDFE5] bg-white px-5 py-2.5 font-sans text-sm font-medium text-[#0D0D0D] whitespace-nowrap transition-colors duration-150 hover:bg-[#F7F7F9]"
                >
                  {copiedSummary ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0 text-[#166534]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copy summary</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[#EFEFF2] pt-6">
              {receipt.deliveryMode === 'mailto-fallback' && (
                <Link
                  href="/company/careers"
                  className="inline-flex min-h-[40px] items-center font-sans text-sm font-medium text-[#5C5C62] whitespace-nowrap transition-colors hover:text-[#0D0D0D]"
                >
                  Back to Careers
                </Link>
              )}
              <button
                type="button"
                onClick={handleResetForNewApplication}
                className="inline-flex min-h-[40px] items-center font-sans text-sm font-medium text-[#5C5C62] whitespace-nowrap transition-colors hover:text-[#0D0D0D]"
              >
                Submit another application
              </button>
            </div>
          </motion.section>
        ) : (
          <motion.div
            key="application-form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header & Role Context */}
            <div className="pb-9">
              <p className="font-sans text-xs font-medium tracking-[0.04em] text-[#6E6E73] uppercase">
                {selectedRole
                  ? `${selectedRole.team} · ${formatRoleLocationMeta(selectedRole)}`
                  : 'Founder Team · Equity Pool · Open Application'}
              </p>

              <h1 className="mt-4 font-serif text-[2.25rem] font-normal leading-[1.12] tracking-[-0.03em] text-[#0D0D0D] sm:text-[2.875rem] [text-wrap:balance]">
                {selectedRole ? selectedRole.title : 'General Interest'}
              </h1>

              <p className="mt-4 font-sans text-[0.9375rem] leading-[1.68] text-[#5C5C62]">
                Share your background, links, and how you see yourself. Every
                application is read directly by the founding team and routed to{' '}
                <span className="text-[#0D0D0D]">{CAREERS_RECIPIENT_EMAIL}</span>
                .
              </p>

              {/* Position Selector & Optional Role Details Disclosure */}
              <div className="mt-8 border-t border-b border-[#ECECEF] py-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <label
                    htmlFor={roleSelectId}
                    className="font-sans text-xs font-medium text-[#5C5C62] whitespace-nowrap"
                  >
                    Applying for
                  </label>

                  <div className="relative w-full sm:max-w-[360px]">
                    <select
                      id={roleSelectId}
                      value={selectedRoleId}
                      onChange={(e) => handleRoleChange(e.target.value)}
                      className="min-h-[42px] w-full cursor-pointer appearance-none rounded-lg border border-[#E2E2E7] bg-[#FAFAFB] py-2 pr-10 pl-3.5 font-sans text-sm font-medium text-[#0D0D0D] transition-colors focus:border-[#0D0D0D] focus:bg-white focus:outline-none"
                    >
                      {CAREER_ROLES.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.title} ({role.location})
                        </option>
                      ))}
                      <option value="general-interest">
                        Founder Team — General Interest
                      </option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#4A4A50]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {selectedRole && (
                  <div className="mt-4">
                    <button
                      type="button"
                      aria-expanded={detailsOpen}
                      onClick={() => setDetailsOpen((prev) => !prev)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-sans text-xs font-medium text-[#5C5C62] transition-colors hover:text-[#0D0D0D]"
                    >
                      <span>
                        {detailsOpen ? 'Hide role details' : 'View role details'}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          detailsOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {detailsOpen && (
                        <motion.div
                          key="role-details-panel"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-5 border-t border-[#F0F0F3] pt-5 font-sans text-sm leading-[1.68] text-[#4A4A50]">
                            <p className="text-[#0D0D0D]">
                              {selectedRole.summary}
                            </p>
                            <p>{selectedRole.teamContext}</p>

                            <div>
                              <h2 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
                                In this role, you will
                              </h2>
                              <ul className="mt-2.5 space-y-2">
                                {selectedRole.responsibilities.map((item) => (
                                  <li key={item} className="flex gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#76767D]"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h2 className="font-sans text-xs font-semibold tracking-[0.02em] text-[#0D0D0D]">
                                What we look for
                              </h2>
                              <ul className="mt-2.5 space-y-2">
                                {selectedRole.qualifications.map((item) => (
                                  <li key={item} className="flex gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#76767D]"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-8 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3.5 font-sans text-sm leading-relaxed text-[#991B1B]"
              >
                {submitError}
              </div>
            )}

            {/* 8-Field OpenAI-Minimalist Application Form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              data-testid="full-page-application-form"
              className="space-y-8"
            >
              {/* 01. Name */}
              <div>
                <label
                  htmlFor={fullNameId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    01
                  </span>
                  <span>
                    Name <span className="font-normal text-[#76767D]">*</span>
                  </span>
                </label>
                <input
                  id={fullNameId}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={formValues.fullName}
                  onChange={(e) => handleTextChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? `${fullNameId}-error` : undefined
                  }
                  placeholder="Your full name"
                  className={cn(
                    inputBaseClass,
                    errors.fullName
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.fullName && (
                  <p
                    id={`${fullNameId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* 02. Email */}
              <div>
                <label
                  htmlFor={emailId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    02
                  </span>
                  <span>
                    Email <span className="font-normal text-[#76767D]">*</span>
                  </span>
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formValues.email}
                  onChange={(e) => handleTextChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? `${emailId}-error` : undefined
                  }
                  placeholder="you@domain.com"
                  className={cn(
                    inputBaseClass,
                    errors.email
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.email && (
                  <p
                    id={`${emailId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* 03. Personal website (optional) */}
              <div>
                <label
                  htmlFor={websiteId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    03
                  </span>
                  <span>
                    Personal website{' '}
                    <span className="font-normal text-[#76767D]">(optional)</span>
                  </span>
                </label>
                <input
                  id={websiteId}
                  name="personalWebsite"
                  type="url"
                  value={formValues.personalWebsite}
                  onChange={(e) =>
                    handleTextChange('personalWebsite', e.target.value)
                  }
                  aria-invalid={Boolean(errors.personalWebsite)}
                  aria-describedby={
                    errors.personalWebsite ? `${websiteId}-error` : undefined
                  }
                  placeholder="https://yourdomain.com"
                  className={cn(
                    inputBaseClass,
                    errors.personalWebsite
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.personalWebsite && (
                  <p
                    id={`${websiteId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.personalWebsite}
                  </p>
                )}
              </div>

              {/* 04. GitHub (optional) */}
              <div>
                <label
                  htmlFor={githubId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    04
                  </span>
                  <span>
                    GitHub{' '}
                    <span className="font-normal text-[#76767D]">(optional)</span>
                  </span>
                </label>
                <input
                  id={githubId}
                  name="githubUrl"
                  type="url"
                  value={formValues.githubUrl}
                  onChange={(e) => handleTextChange('githubUrl', e.target.value)}
                  aria-invalid={Boolean(errors.githubUrl)}
                  aria-describedby={
                    errors.githubUrl ? `${githubId}-error` : undefined
                  }
                  placeholder="https://github.com/username"
                  className={cn(
                    inputBaseClass,
                    errors.githubUrl
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.githubUrl && (
                  <p
                    id={`${githubId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.githubUrl}
                  </p>
                )}
              </div>

              {/* 05. Other profiles (X, LinkedIn, Instagram...) */}
              <div>
                <label
                  htmlFor={otherProfilesId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    05
                  </span>
                  <span>
                    Other profiles{' '}
                    <span className="font-normal text-[#76767D]">(optional)</span>
                  </span>
                </label>
                <input
                  id={otherProfilesId}
                  name="otherProfiles"
                  type="text"
                  value={formValues.otherProfiles}
                  onChange={(e) =>
                    handleTextChange('otherProfiles', e.target.value)
                  }
                  aria-invalid={Boolean(errors.otherProfiles)}
                  aria-describedby={
                    errors.otherProfiles ? `${otherProfilesId}-error` : undefined
                  }
                  placeholder="X, LinkedIn, Instagram, Are.na, Substack..."
                  className={cn(
                    inputBaseClass,
                    errors.otherProfiles
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.otherProfiles && (
                  <p
                    id={`${otherProfilesId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.otherProfiles}
                  </p>
                )}
              </div>

              {/* Subtle Section Break between Identity & Reflection */}
              <div className="border-t border-[#EFEFF2] pt-2" />

              {/* 06. Brief personal experience */}
              <div>
                <label
                  htmlFor={experienceId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    06
                  </span>
                  <span>
                    Tell us briefly about your experience.{' '}
                    <span className="font-normal text-[#76767D]">*</span>
                  </span>
                </label>
                <textarea
                  id={experienceId}
                  name="experience"
                  rows={5}
                  required
                  value={formValues.experience}
                  onChange={(e) =>
                    handleTextChange('experience', e.target.value)
                  }
                  aria-invalid={Boolean(errors.experience)}
                  aria-describedby={
                    errors.experience ? `${experienceId}-error` : undefined
                  }
                  placeholder="Projects you have built, research you have explored, or chapters that shaped how you work."
                  className={cn(
                    inputBaseClass,
                    'resize-y leading-[1.68]',
                    errors.experience
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.experience && (
                  <p
                    id={`${experienceId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.experience}
                  </p>
                )}
              </div>

              {/* 07. Personal portrait */}
              <div>
                <label
                  htmlFor={portraitId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    07
                  </span>
                  <span>
                    In your own eyes, how would you paint your personal portrait?{' '}
                    <span className="font-normal text-[#76767D]">*</span>
                  </span>
                </label>
                <textarea
                  id={portraitId}
                  name="personalPortrait"
                  rows={5}
                  required
                  value={formValues.personalPortrait}
                  onChange={(e) =>
                    handleTextChange('personalPortrait', e.target.value)
                  }
                  aria-invalid={Boolean(errors.personalPortrait)}
                  aria-describedby={
                    errors.personalPortrait ? `${portraitId}-error` : undefined
                  }
                  placeholder="How you think, what obsesses you, what kind of builder or thinker you believe you are."
                  className={cn(
                    inputBaseClass,
                    'resize-y leading-[1.68]',
                    errors.personalPortrait
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#E2E2E7] focus:border-[#0D0D0D]'
                  )}
                />
                {errors.personalPortrait && (
                  <p
                    id={`${portraitId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.personalPortrait}
                  </p>
                )}
              </div>

              {/* 08. Resume upload (optional) */}
              <div>
                <label
                  htmlFor={resumeId}
                  className="flex items-baseline gap-2.5 font-sans text-sm font-medium text-[#0D0D0D]"
                >
                  <span className="font-mono text-xs font-normal text-[#8E8E95] tabular-nums">
                    08
                  </span>
                  <span>
                    Resume{' '}
                    <span className="font-normal text-[#76767D]">(optional)</span>
                  </span>
                </label>

                <input
                  ref={fileInputRef}
                  id={resumeId}
                  name="resume"
                  type="file"
                  accept={RESUME_ACCEPT_ATTR}
                  onChange={handleFileInputChange}
                  aria-invalid={Boolean(errors.resumeFile)}
                  aria-describedby={
                    errors.resumeFile ? `${resumeId}-error` : `${resumeId}-hint`
                  }
                  className="sr-only"
                />

                {formValues.resumeFile ? (
                  <div
                    data-testid="resume-attached-card"
                    className="mt-2.5 flex items-center justify-between gap-4 rounded-lg border border-[#D8D8DF] bg-[#FAFAFB] px-4 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText
                        className="h-4 w-4 shrink-0 text-[#0D0D0D]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-sans text-sm font-medium text-[#0D0D0D]">
                          {formValues.resumeFile.name}
                        </p>
                        <p className="font-mono text-xs text-[#6E6E73] tabular-nums">
                          {formatFileSize(formValues.resumeFile.size)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => attachResumeFile(null)}
                      aria-label={`Remove ${formValues.resumeFile.name}`}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-md px-2.5 font-sans text-xs font-medium text-[#5C5C62] transition-colors hover:bg-[#EFEFF2] hover:text-[#0D0D0D]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingFile(true);
                    }}
                    onDragLeave={() => setIsDraggingFile(false)}
                    onDrop={handleDropFile}
                    className={cn(
                      'mt-2.5 flex flex-col items-center justify-center rounded-lg border border-dashed px-5 py-7 text-center transition-colors duration-150',
                      isDraggingFile
                        ? 'border-[#0D0D0D] bg-[#F5F5F7]'
                        : errors.resumeFile
                          ? 'border-[#B91C1C] bg-[#FEF2F2]/40'
                          : 'border-[#D8D8DF] bg-[#FAFAFB] hover:border-[#A8A8B2]'
                    )}
                  >
                    <Upload
                      className="h-5 w-5 text-[#5C5C62]"
                      aria-hidden="true"
                    />
                    <p className="mt-2.5 font-sans text-sm text-[#4A4A50]">
                      Drag and drop your resume, or{' '}
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="font-medium text-[#0D0D0D] underline decoration-[#C8C8D0] underline-offset-4 transition-colors hover:decoration-[#0D0D0D]"
                      >
                        choose a file
                      </button>
                    </p>
                    <p
                      id={`${resumeId}-hint`}
                      className="mt-1 font-sans text-xs text-[#76767D]"
                    >
                      PDF, DOC, DOCX, TXT, or Markdown · up to 5 MB
                    </p>
                  </div>
                )}

                {errors.resumeFile && (
                  <p
                    id={`${resumeId}-error`}
                    role="alert"
                    className="mt-2 font-sans text-xs text-[#B91C1C]"
                  >
                    {errors.resumeFile}
                  </p>
                )}
              </div>

              {/* Submit Action Bar */}
              <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#ECECEF] pt-8 sm:flex-row sm:items-center">
                <p className="font-sans text-xs text-[#76767D]">
                  Direct to{' '}
                  <span className="font-mono text-[#4A4A50]">
                    {CAREERS_RECIPIENT_EMAIL}
                  </span>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-7 py-2.5 font-sans text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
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
            </form>
          </motion.div>
        )}
      </main>
    </div>
  );
}
