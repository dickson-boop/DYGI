'use client';

import { useState, type FormEvent } from 'react';

const inputClass =
  'mt-1 w-full border border-line bg-canvas px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none';
const labelClass = 'font-label text-xs normal-case tracking-[0.08em] text-ink/80';

export function VolunteerForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const availability = String(formData.get('availability') ?? '');
    const shirt = String(formData.get('shirt') ?? '');
    const notes = String(formData.get('notes') ?? '');

    const payload = {
      variant: 'volunteer',
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      organization: String(formData.get('organization') ?? ''),
      message: `State Fair volunteer interest. Availability: ${availability}. Shirt: ${shirt}. Notes: ${notes}`,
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
        setMessage(data.message ?? 'Thanks — we will contact you when shifts open.');
        return;
      }

      setState('error');
      setMessage(
        data.message ??
          'We could not send this automatically. Please email hello@dygi.org and we will add you to the list.',
      );
    } catch {
      setState('error');
      setMessage('Network error. Please email hello@dygi.org and we will add you to the list.');
    }
  }

  if (state === 'ok') {
    return (
      <div className="cut border border-accent bg-panel p-8">
        <p className="font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
          Interest received
        </p>
        <h3 className="mt-3 font-label text-2xl font-semibold normal-case leading-none">You’re on the list</h3>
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="volunteer-name" className={labelClass}>
            Name
          </label>
          <input
            id="volunteer-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-email" className={labelClass}>
            Email
          </label>
          <input
            id="volunteer-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="volunteer-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-organization" className={labelClass}>
            Group or organisation <span className="normal-case tracking-normal text-ink/50">(optional)</span>
          </label>
          <input
            id="volunteer-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-availability" className={labelClass}>
            Availability
          </label>
          <select id="volunteer-availability" name="availability" required className={inputClass}>
            <option value="">Choose one</option>
            <option value="Weekday morning">Weekday morning</option>
            <option value="Weekday afternoon">Weekday afternoon</option>
            <option value="Weekday evening">Weekday evening</option>
            <option value="Weekend morning">Weekend morning</option>
            <option value="Weekend afternoon">Weekend afternoon</option>
            <option value="Weekend evening">Weekend evening</option>
            <option value="Flexible / any shift">Flexible / any shift</option>
          </select>
        </div>
        <div>
          <label htmlFor="volunteer-shirt" className={labelClass}>
            Shirt size
          </label>
          <select id="volunteer-shirt" name="shirt" required className={inputClass}>
            <option value="">Choose one</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
            <option value="XL">XL</option>
            <option value="2XL">2XL</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="volunteer-notes" className={labelClass}>
          Anything we should know?
        </label>
        <textarea
          id="volunteer-notes"
          name="notes"
          rows={4}
          placeholder="Experience with events, youth groups, or gaming — or anything else useful."
          className={inputClass}
        />
      </div>

      <div className="flex items-start gap-3">
        <input id="volunteer-consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4" />
        <label htmlFor="volunteer-consent" className="text-sm text-ink/70">
          I agree to DYGI storing this information to contact me about volunteering. See our{' '}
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
        {state === 'sending' ? 'Sending…' : 'Join the volunteer list'}
      </button>

      {state === 'error' ? (
        <p role="alert" className="cut border border-accent bg-panel p-4 text-sm">
          {message}
        </p>
      ) : null}
    </form>
  );
}
