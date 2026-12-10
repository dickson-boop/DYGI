'use client';

import { useState, type FormEvent } from 'react';

const inputClass =
  'mt-1 w-full rounded-xl border border-[#3A322B] bg-[#12100F] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#8F877D] focus:border-[#FB8500] focus:outline-none';
const labelClass = 'font-sans text-sm font-medium text-[#D8D0C5]';

export function DriveQuoteForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const eventDate = String(formData.get('eventDate') ?? '');
    const venue = String(formData.get('venue') ?? '');
    const headcount = String(formData.get('headcount') ?? '');
    const audience = String(formData.get('audience') ?? '');
    const notes = String(formData.get('notes') ?? '');

    const payload = {
      variant: 'drive',
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      organization: String(formData.get('organization') ?? ''),
      message: [
        'DYGI Drive quote request.',
        `Date: ${eventDate || 'flexible'}.`,
        `Venue: ${venue}.`,
        `Headcount: ${headcount}.`,
        `Audience: ${audience}.`,
        `Notes: ${notes || 'none'}.`,
      ].join(' '),
      consent: true,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
      };

      if (data.delivered) {
        setState('ok');
        setMessage(data.message ?? 'Thanks — we will confirm availability and a quote within two business days.');
        return;
      }

      setState('error');
      setMessage(
        data.message ??
          'We could not send this automatically. Please email hello@dygi.org with your date, venue and headcount.',
      );
    } catch {
      setState('error');
      setMessage('Network error. Please email hello@dygi.org with your date, venue and headcount.');
    }
  }

  if (state === 'ok') {
    return (
      <div className="rounded-2xl border border-[#FB8500] bg-[#1A1715] p-8">
        <p className="font-sans text-sm font-semibold text-[#FB8500]">
          Request received
        </p>
        <h3 className="mt-3 font-sans text-2xl font-bold">We have your request</h3>
        <p className="mt-3 text-[#C9C2B8]">{message}</p>
        <a
          href="mailto:hello@dygi.org"
          className="mt-5 inline-block font-sans text-sm font-semibold text-[#FB8500] hover:text-[#FFA23A]"
        >
          Add something? Email us →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="drive-org" className={labelClass}>
            School or organisation
          </label>
          <input
            id="drive-org"
            name="organization"
            type="text"
            autoComplete="organization"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="drive-name" className={labelClass}>
            Your name
          </label>
          <input
            id="drive-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="drive-email" className={labelClass}>
            Email
          </label>
          <input
            id="drive-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="drive-phone" className={labelClass}>
            Phone <span className="normal-case tracking-normal text-[#8F877D]">(optional)</span>
          </label>
          <input
            id="drive-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="drive-date" className={labelClass}>
            Preferred date
          </label>
          <input id="drive-date" name="eventDate" type="date" className={inputClass} />
        </div>
        <div>
          <label htmlFor="drive-headcount" className={labelClass}>
            Expected headcount
          </label>
          <input
            id="drive-headcount"
            name="headcount"
            type="number"
            min="1"
            inputMode="numeric"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="drive-venue" className={labelClass}>
            Venue and city
          </label>
          <input
            id="drive-venue"
            name="venue"
            type="text"
            required
            placeholder="School gym, community centre, festival site…"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="drive-audience" className={labelClass}>
            Who is it for?
          </label>
          <select id="drive-audience" name="audience" required className={inputClass}>
            <option value="">Choose one</option>
            <option value="Youth 10–13">Youth 10–13</option>
            <option value="Youth 14–18">Youth 14–18</option>
            <option value="Young adults 19–35">Young adults 19–35</option>
            <option value="Mixed ages">Mixed ages</option>
            <option value="Families and community">Families and community</option>
            <option value="Adults / corporate">Adults / corporate</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="drive-notes" className={labelClass}>
          Goals or anything else we should know?
        </label>
        <textarea
          id="drive-notes"
          name="notes"
          rows={4}
          placeholder="Curriculum goals, power access, indoor/outdoor, schedule constraints…"
          className={inputClass}
        />
      </div>

      <div className="flex items-start gap-3">
        <input id="drive-consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4" />
        <label htmlFor="drive-consent" className="text-sm text-[#C9C2B8]">
          I agree to DYGI storing this information to respond to my request. See our{' '}
          <a href="/privacy" className="font-semibold text-[#FB8500] underline">
            privacy policy
          </a>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={state === 'sending'}
        className="rounded-full bg-[#FB8500] px-7 py-4 font-sans text-base font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A] disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Request a quote'}
      </button>

      {state === 'error' ? (
        <p role="alert" className="rounded-xl border border-[#FB8500] bg-[#1A1715] p-4 text-sm text-[#F4F1EA]">
          {message}
        </p>
      ) : null}
    </form>
  );
}
