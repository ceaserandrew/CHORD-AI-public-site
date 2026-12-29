import { NextRequest, NextResponse } from 'next/server';
import {
  CAREERS_RECIPIENT_EMAIL,
  buildApplicationEmailPayload,
  buildApplicationMailtoHref,
  buildApplicationReference,
  isAllowedCareerRoleId,
  resolveCareerRoleTitle,
  sanitizeResumeFilename,
  validateApplicationInput,
  type ApplicationFormInput,
  type ResumeFileMeta,
} from '@/lib/careersData';

const RESEND_EMAILS_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'CHORD AI Careers <onboarding@resend.dev>';

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

interface ParsedSubmission {
  roleId: string;
  input: ApplicationFormInput;
  resumeAttachment: { filename: string; contentBase64: string } | null;
}

async function parseSubmission(
  req: NextRequest
): Promise<ParsedSubmission | null> {
  const contentType = req.headers.get('content-type') || '';

  if (contentType.includes('multipart/form-data')) {
    try {
      const formData = await req.formData();
      const roleId = asString(formData.get('roleId')).trim();
      const rawResume = formData.get('resume');

      let resumeMeta: ResumeFileMeta | null = null;
      let resumeAttachment: { filename: string; contentBase64: string } | null =
        null;

      if (rawResume && typeof rawResume !== 'string' && rawResume.size > 0) {
        const safeFilename = sanitizeResumeFilename(rawResume.name);
        resumeMeta = {
          name: safeFilename,
          size: rawResume.size,
          type: rawResume.type || 'application/octet-stream',
        };

        // Only read file bytes into memory when within the allowed 5 MB bound
        if (rawResume.size <= 5 * 1024 * 1024) {
          const arrayBuffer = await rawResume.arrayBuffer();
          resumeAttachment = {
            filename: safeFilename,
            contentBase64: Buffer.from(arrayBuffer).toString('base64'),
          };
        }
      }

      return {
        roleId,
        input: {
          fullName: asString(formData.get('fullName')),
          email: asString(formData.get('email')),
          personalWebsite: asString(formData.get('personalWebsite')),
          githubUrl: asString(formData.get('githubUrl')),
          otherProfiles: asString(formData.get('otherProfiles')),
          experience: asString(formData.get('experience')),
          personalPortrait: asString(formData.get('personalPortrait')),
          resumeFile: resumeMeta,
        },
        resumeAttachment,
      };
    } catch {
      return null;
    }
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    return {
      roleId: asString(body.roleId).trim(),
      input: {
        fullName: asString(body.fullName),
        email: asString(body.email),
        personalWebsite: asString(body.personalWebsite),
        githubUrl: asString(body.githubUrl),
        otherProfiles: asString(body.otherProfiles),
        experience: asString(body.experience),
        personalPortrait: asString(body.personalPortrait),
        resumeFile: null,
      },
      resumeAttachment: null,
    };
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const parsed = await parseSubmission(req);
  if (!parsed) {
    return NextResponse.json(
      { ok: false, error: 'Invalid application submission payload.' },
      { status: 400 }
    );
  }

  const { roleId, input, resumeAttachment } = parsed;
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
  const resumeFilename = input.resumeFile
    ? sanitizeResumeFilename(input.resumeFile.name)
    : null;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CAREERS_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (resendApiKey) {
    try {
      const resendBody: Record<string, unknown> = {
        from: fromEmail,
        to: [CAREERS_RECIPIENT_EMAIL],
        reply_to: emailPayload.replyTo,
        subject: emailPayload.subject,
        text: emailPayload.text,
      };

      if (resumeAttachment) {
        resendBody.attachments = [
          {
            filename: resumeAttachment.filename,
            content: resumeAttachment.contentBase64,
          },
        ];
      }

      const upstream = await fetch(RESEND_EMAILS_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendBody),
      });

      if (upstream.ok) {
        return NextResponse.json({
          ok: true,
          deliveryMode: 'direct' as const,
          referenceCode,
          recipient: CAREERS_RECIPIENT_EMAIL,
          roleId,
          roleTitle,
          resumeFilename,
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
    resumeFilename,
    mailtoHref,
    plainTextSummary: emailPayload.text,
    submittedAt,
  });
}
