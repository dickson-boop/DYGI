import { NextResponse } from 'next/server';
import { getCrmAdapter } from '@/lib/crm';
import type { LeadType } from '@/lib/crm/types';

/**
 * Contact endpoint. Validates, maps the form variant to a lead type, and hands
 * off to the configured CRM adapter (Supabase today, HubSpot later).
 * It never pretends a message was delivered when it was not.
 */
const variantToType: Record<string, LeadType> = {
  business: 'organisation',
  enroll: 'family',
  drive: 'drive_inquiry',
  sponsor: 'sponsor',
  volunteer: 'volunteer',
};

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, delivered: false, message: 'Invalid request.' }, { status: 400 });
  }

  const email = asString(payload.email) ?? '';
  const message = asString(payload.message) ?? '';
  const consent = payload.consent === 'on' || payload.consent === true;

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, delivered: false, message: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, delivered: false, message: 'Please add a little more detail to your message.' },
      { status: 400 },
    );
  }

  if (!consent) {
    return NextResponse.json(
      { ok: false, delivered: false, message: 'Please accept the privacy notice before sending.' },
      { status: 400 },
    );
  }

  const adapter = getCrmAdapter();
  const source =
    payload.variant === 'drive'
      ? 'website-drive-quote'
      : payload.variant === 'volunteer'
        ? 'website-volunteer'
        : 'website-contact';

  const result = await adapter.submit({
    type: variantToType[String(payload.variant)] ?? 'organisation',
    name: asString(payload.name),
    email,
    phone: asString(payload.phone),
    organization: asString(payload.organization),
    message,
    youthName: asString(payload.youthName),
    youthAge: asString(payload.youthAge),
    source,
    consentVersion: 'v1',
    consentAt: new Date().toISOString(),
  });

  return NextResponse.json(result, { status: result.delivered ? 200 : 503 });
}

