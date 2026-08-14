'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/components/admin/AdminContext';
import { adminFetch, ApiError } from '@/lib/adminApi';
import { ErrorNote, Spinner, formatUsd } from '@/components/admin/ui';

interface Stats {
  revenueCents: number;
  statusCounts: Record<string, number>;
  upcomingBookedSlots: number;
}

/** Dashboard home — deposit revenue and booking counts at a glance. */
export default function AdminDashboardPage() {
  const { token } = useAdmin();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    adminFetch<Stats>('/api/admin/stats', token)
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof ApiError ? err.message : 'Failed to load stats.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (error) return <ErrorNote message={error} />;
  if (!stats) return <Spinner />;

  const cards = [
    {
      label: 'Deposit revenue',
      value: formatUsd(stats.revenueCents),
      note: 'from confirmed bookings',
    },
    {
      label: 'Confirmed',
      value: String(stats.statusCounts.confirmed ?? 0),
      note: 'bookings, all time',
    },
    {
      label: 'Pending payment',
      value: String(stats.statusCounts.pending_payment ?? 0),
      note: 'holds awaiting deposit',
    },
    {
      label: 'Upcoming booked slots',
      value: String(stats.upcomingBookedSlots),
      note: 'incl. manually blocked',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-linen bg-white p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
              {card.label}
            </p>
            <p className="mt-2 font-serif text-3xl text-charcoal">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-charcoal/50">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-linen bg-white p-5">
          <h2 className="font-serif text-lg text-charcoal">
            Needs attention
          </h2>
          <p className="mt-1 text-sm text-charcoal/60">
            {stats.statusCounts.payment_failed ?? 0} failed payment
            {(stats.statusCounts.payment_failed ?? 0) === 1 ? '' : 's'} and{' '}
            {stats.statusCounts.cancelled ?? 0} cancellation
            {(stats.statusCounts.cancelled ?? 0) === 1 ? '' : 's'} on record.
          </p>
          <Link
            href="/admin/appointments"
            className="mt-4 inline-block text-sm font-semibold text-sage-deep hover:underline"
          >
            Review appointments →
          </Link>
        </div>

        <div className="rounded-2xl border border-linen bg-white p-5">
          <h2 className="font-serif text-lg text-charcoal">Availability</h2>
          <p className="mt-1 text-sm text-charcoal/60">
            Add openings, or block times the room isn&apos;t available.
          </p>
          <Link
            href="/admin/slots"
            className="mt-4 inline-block text-sm font-semibold text-sage-deep hover:underline"
          >
            Manage slots →
          </Link>
        </div>
      </div>
    </div>
  );
}
