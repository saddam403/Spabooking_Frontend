'use client';

import { useState, type FormEvent } from 'react';
import { API_URL } from '@/config/api';
import { business } from '@/config/business';

interface FoundBooking {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  serviceType: string;
  serviceName: string | null;
  status: string;
  slotLabel: string | null;
  depositAmountCents: number | null;
  servicePriceCents: number | null;
  confirmationCode: string | null;
  invoiceUrl: string | null;
}

type Step = 'phone' | 'otp' | 'results';

function formatUsd(cents: number | null): string {
  if (cents == null) return '—';
  return `$${(cents / 100).toFixed(2)}`;
}

/**
 * Public lookup: phone → SMS OTP → list bookings + invoice download.
 */
export default function FindBookingPage() {
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [masked, setMasked] = useState<string | null>(null);
  const [bookings, setBookings] = useState<FoundBooking[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function requestOtp(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/find-booking/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = (await res.json()) as {
        error?: string;
        phoneMasked?: string;
        message?: string;
      };
      if (!res.ok) throw new Error(data.error ?? 'Could not send code.');
      setMasked(data.phoneMasked ?? null);
      setStep('otp');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send code.');
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/find-booking/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code }),
      });
      const data = (await res.json()) as {
        error?: string;
        appointments?: FoundBooking[];
      };
      if (!res.ok) throw new Error(data.error ?? 'Verification failed.');
      setBookings(data.appointments ?? []);
      setStep('results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="bg-cream">
      <section className="relative overflow-hidden border-b border-linen">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(92,111,88,0.12),_transparent_55%)]" />
        <div className="container-content relative py-16 sm:py-20">
          <p className="eyebrow">Guest services</p>
          <h1 className="mt-2 max-w-xl font-serif text-4xl text-sage-deep sm:text-5xl">
            Find your booking
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/70">
            Enter the phone number used when you booked. We will text a one-time
            code so you can view your appointment details and invoice.
          </p>
        </div>
      </section>

      <section className="container-content py-12 sm:py-16">
        <div className="mx-auto max-w-lg">
          {step === 'phone' && (
            <form onSubmit={requestOtp} className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                  Phone number
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 912 555 0142"
                  className="w-full rounded-xl border border-linen bg-white px-4 py-3 text-sm outline-none focus:border-sage-dark"
                />
              </label>
              {error && <p className="text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={busy}
                className="btn-primary w-full disabled:opacity-50"
              >
                {busy ? 'Sending…' : 'Text me a code'}
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={verifyOtp} className="space-y-4">
              <p className="text-sm text-charcoal/70">
                Enter the 6-digit code we sent
                {masked ? ` to ${masked}` : ' to your phone'}.
              </p>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                  Verification code
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="\d{6}"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full rounded-xl border border-linen bg-white px-4 py-3 text-center font-mono text-lg tracking-[0.3em] outline-none focus:border-sage-dark"
                />
              </label>
              {error && <p className="text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={busy || code.length !== 6}
                className="btn-primary w-full disabled:opacity-50"
              >
                {busy ? 'Checking…' : 'View my bookings'}
              </button>
              <button
                type="button"
                className="w-full text-sm text-sage-deep underline-offset-2 hover:underline"
                onClick={() => {
                  setStep('phone');
                  setCode('');
                  setError(null);
                }}
              >
                Use a different number
              </button>
            </form>
          )}

          {step === 'results' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <p className="rounded-2xl border border-linen bg-white p-6 text-center text-sm text-charcoal/60">
                  No active bookings found for this number. Need help? Call{' '}
                  {business.phone}.
                </p>
              ) : (
                bookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="rounded-2xl border border-linen bg-white p-5 shadow-sm"
                  >
                    <p className="font-serif text-xl text-sage-deep">
                      {booking.serviceName ?? booking.serviceType}
                    </p>
                    <p className="mt-1 text-sm text-charcoal/70">
                      {booking.slotLabel ?? 'Time to be confirmed'}
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <dt className="text-xs uppercase tracking-wide text-charcoal/45">
                          Guest
                        </dt>
                        <dd className="font-medium">{booking.customerName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wide text-charcoal/45">
                          Status
                        </dt>
                        <dd className="capitalize">{booking.status.replace('_', ' ')}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wide text-charcoal/45">
                          Deposit
                        </dt>
                        <dd>{formatUsd(booking.depositAmountCents)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wide text-charcoal/45">
                          Service total
                        </dt>
                        <dd>{formatUsd(booking.servicePriceCents)}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-xs uppercase tracking-wide text-charcoal/45">
                          Confirmation
                        </dt>
                        <dd className="font-mono text-sm">
                          {booking.confirmationCode ?? '—'}
                        </dd>
                      </div>
                    </dl>
                    {booking.invoiceUrl && (
                      <a
                        href={booking.invoiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-4 inline-flex !py-2.5 text-sm"
                      >
                        Download invoice PDF
                      </a>
                    )}
                  </article>
                ))
              )}
              <button
                type="button"
                className="text-sm text-sage-deep underline-offset-2 hover:underline"
                onClick={() => {
                  setStep('phone');
                  setCode('');
                  setBookings([]);
                  setError(null);
                }}
              >
                Look up another number
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
