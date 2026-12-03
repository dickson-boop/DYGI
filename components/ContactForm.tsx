'use client';

import { useState, type FormEvent } from 'react';

type Variant = 'business' | 'enroll';

const inputClass =
  'mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-navy focus:outline-none';

export function ContactForm({ variant }: { variant: Variant }) {
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const isBusiness = variant === 'business';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, variant }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      setState('error');
      setMessage(
        data.message ??
          'We could not send this automatically. Please email hello@dygi.org and we will reply.',
      );
    } catch {
      setState('error');
      setMessage('Network error. Please email hello@dygi.org and we will reply.');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            {isBusiness ? 'Your name' : 'Parent / guardian name'}
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold">
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        {isBusiness ? (
          <div>
            <label htmlFor="organization" className="text-sm font-semibold">
              Organisation
            </label>
            <input
              id="organization"
              name="organization"
              type="text"
              autoComplete="organization"
              className={inputClass}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="youthName" className="text-sm font-semibold">
                Youth first name
              </label>
              <input id="youthName" name="youthName" type="text" className={inputClass} />
            </div>
            <div>
              <label htmlFor="youthAge" className="text-sm font-semibold">
                Age
              </label>
              <input id="youthAge" name="youthAge" type="number" min="5" max="19" className={inputClass} />
            </div>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className={inputClass} />
      </div>

      <div className="flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4" />
        <label htmlFor="consent" className="text-sm text-muted">
          I agree to DYGI storing this information to respond to my enquiry. See our{' '}
          <a href="/privacy" className="font-semibold text-orange-dark underline">
            privacy policy
          </a>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={state === 'sending'}
        className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      {state === 'error' ? (
        <p role="alert" className="rounded-lg border border-orange-dark bg-line/30 p-4 text-sm">
          {message}
        </p>
      ) : null}
    </form>
  );
}
