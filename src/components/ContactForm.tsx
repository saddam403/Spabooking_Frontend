'use client';

import { useState, type FormEvent } from 'react';
import { business } from '@/config/business';

/**
 * Contact form (UI only for Phase 1).
 *
 * Submission is handled client-side with a success state for now; it will be
 * wired to the Express backend (with validation + rate limiting) in a later
 * phase. Deliberately no localStorage/sessionStorage — state is in-memory only.
 */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-linen">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-light/40 text-2xl">
          ✓
        </div>
        <h3 className="mt-5 font-serif text-2xl text-sage-deep">Thank you!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/70">
          We&apos;ve received your message and will get back to you within one
          business day. Need us sooner? Call{' '}
          <a href={business.phoneHref} className="font-semibold text-sage-deep hover:underline">
            {business.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-linen"
    >
      <h3 className="font-serif text-xl text-sage-deep">Send us a message</h3>
      <p className="mt-2 text-sm text-charcoal/70">
        Questions about a treatment, gift cards, or group bookings? We&apos;d
        love to hear from you.
      </p>

      <div className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-charcoal/80">Name</span>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Jane Doe"
              className="mt-1.5 w-full rounded-lg border border-linen bg-cream/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-charcoal/35 focus:border-sage focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-charcoal/80">Phone</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="(912) 555-0100"
              className="mt-1.5 w-full rounded-lg border border-linen bg-cream/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-charcoal/35 focus:border-sage focus:bg-white"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-charcoal/80">Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="jane@example.com"
            className="mt-1.5 w-full rounded-lg border border-linen bg-cream/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-charcoal/35 focus:border-sage focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-charcoal/80">Message</span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="I'd like to ask about..."
            className="mt-1.5 w-full resize-none rounded-lg border border-linen bg-cream/50 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-charcoal/35 focus:border-sage focus:bg-white"
          />
        </label>

        <button type="submit" className="btn-primary mt-2 w-full sm:w-auto">
          Send Message
        </button>
      </div>
    </form>
  );
}
