'use client';

import { useState, type FormEvent } from 'react';

type Variant = 'business' | 'enroll';

const inputClass =
  'mt-1 w-full border border-line bg-canvas px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none';
const labelClass = 'font-label text-xs normal-case tracking-[0.08em] text-ink/80';

export function ContactForm({ variant }: { variant: Variant }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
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
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
      };

      if (data.delivered) {
        setState('ok');
        setMessage(data.message ?? 'Thanks — we will reply within two business days.');
        return;
      }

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

  if (state === 'ok') {
    return (
      <div className="cut border border-accent bg-panel p-8">
        <p className="font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
          Message sent
        </p>
        <h2 className="mt-3 font-label text-2xl font-semibold normal-case leading-none">Thanks — we have it</h2>
        <p className="mt-3 text-ink/75">{message}</p>
        <a
          href="mailto:hello@dygi.org"
          className="mt-5 inline-block font-label text-sm normal-case tracking-[0.06em] text-accent-ink hover:text-accent-hover"
        >
          Need to add something? Email us →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {isBusiness ? 'Your name' : 'Parent / guardian name'}
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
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
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="normal-case tracking-normal text-ink/50">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        {isBusiness ? (
          <div>
            <label htmlFor="organization" className={labelClass}>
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
              <label htmlFor="youthName" className={labelClass}>
                Youth first name
              </label>
              <input id="youthName" name="youthName" type="text" className={inputClass} />
            </div>
            <div>
              <label htmlFor="youthAge" className={labelClass}>
                Age
              </label>
              <input id="youthAge" name="youthAge" type="number" min="5" max="19" className={inputClass} />
            </div>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className={inputClass} />
      </div>

      <div className="flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4" />
        <label htmlFor="consent" className="text-sm text-ink/70">
          I agree to DYGI storing this information to respond to my enquiry. See our{' '}
          <a href="/privacy" className="font-semibold text-link underline">
            privacy policy
          </a>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={state === 'sending'}
        className="cut bg-accent px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      {state === 'error' ? (
        <p role="alert" className="cut border border-accent bg-panel p-4 text-sm">
          {message}
        </p>
      ) : null}
    </form>
  );
}

