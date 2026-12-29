import { NextRequest, NextResponse } from 'next/server';
import {
  CAREERS_RECIPIENT_EMAIL,
  buildApplicationEmailPayload,
  buildApplicationMailtoHref,
  buildApplicationReference,
  isAllowedCareerRoleId,
  resolveCareerRoleTitle,
  validateApplicationInput,
  type ApplicationFormInput,
} from '@/lib/careersData';

const RESEND_EMAILS_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'CHORD AI Careers <onboarding@resend.dev>';

interface CareersApplyBody {
  roleId?: unknown;
  fullName?: unknown;
  email?: unknown;
  locationTimezone?: unknown;
  portfolioUrl?: unknown;
  note?: unknown;
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export async function POST(req: NextRequest) {
  let body: CareersApplyBody;
  try {
    body = (await req.json()) as CareersApplyBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const roleId = asString(body.roleId).trim();
  if (!isAllowedCareerRoleId(roleId)) {
    return NextResponse.json(
      { ok: false, error: 'Selected role is not recognized.' },
      { status: 400 }
    );
  }

  const roleTitle = resolveCareerRoleTitle(roleId);
  if (!roleTitle) {
    return NextResponse.json(
      { ok: false, error: 'Selected role could not be resolved.' },
      { status: 400 }
    );
  }

  const input: ApplicationFormInput = {
    fullName: asString(body.fullName),
    email: asString(body.email),
    locationTimezone: asString(body.locationTimezone),
    portfolioUrl: asString(body.portfolioUrl),
    note: asString(body.note),
  };

  const validation = validateApplicationInput(input);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();
  const sequenceSeed = (Date.now() % 89) + 1;
  const referenceCode = buildApplicationReference(roleId, sequenceSeed);

  const emailPayload = buildApplicationEmailPayload({
    roleTitle,
    referenceCode,
    input,
    submittedAt,
  });
  const mailtoHref = buildApplicationMailtoHref(emailPayload);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CAREERS_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (resendApiKey) {
    try {
      const upstream = await fetch(RESEND_EMAILS_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [CAREERS_RECIPIENT_EMAIL],
          reply_to: emailPayload.replyTo,
          subject: emailPayload.subject,
          text: emailPayload.text,
        }),
      });

      if (upstream.ok) {
        return NextResponse.json({
          ok: true,
          deliveryMode: 'direct' as const,
          referenceCode,
          recipient: CAREERS_RECIPIENT_EMAIL,
          roleId,
          roleTitle,
          mailtoHref,
          plainTextSummary: emailPayload.text,
          submittedAt,
        });
      }
    } catch {
      // Fall through cleanly to the structured mailto handoff so the applicant never loses their submission.
    }
  }

  return NextResponse.json({
    ok: true,
    deliveryMode: 'mailto-fallback' as const,
    referenceCode,
    recipient: CAREERS_RECIPIENT_EMAIL,
    roleId,
    roleTitle,
    mailtoHref,
    plainTextSummary: emailPayload.text,
    submittedAt,
  });
}
