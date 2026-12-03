import { NextResponse } from 'next/server';

/**
 * Contact endpoint. Validation and the honest fallback message are live now;
 * delivery (Resend + HubSpot routing) lands with T-13 once the keys exist.
 *
 * Deliberately returns a failure until delivery is configured — it never
 * pretends a message was sent when it was not.
 */
export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 });
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const consent = payload.consent === 'on' || payload.consent === true;

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, message: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, message: 'Please add a little more detail to your message.' },
      { status: 400 },
    );
  }

  if (!consent) {
    return NextResponse.json(
      { ok: false, message: 'Please accept the privacy notice before sending.' },
      { status: 400 },
    );
  }

  const deliveryConfigured = Boolean(process.env.RESEND_API_KEY);

  return NextResponse.json(
    {
      ok: false,
      configured: deliveryConfigured,
      message:
        'Form delivery is not switched on yet. Please email hello@dygi.org and we will route it to the right person — we reply within two business days.',
    },
    { status: 503 },
  );
}
