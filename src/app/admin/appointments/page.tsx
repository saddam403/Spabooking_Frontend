'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAdmin } from '@/components/admin/AdminContext';
import { adminFetch, ApiError } from '@/lib/adminApi';
import {
  ErrorNote,
  Spinner,
  StatusChip,
  formatUsd,
} from '@/components/admin/ui';

interface AdminAppointment {
  _id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  serviceType: string;
  serviceName?: string;
  servicePriceCents?: number;
  status: string;
  depositAmountCents?: number;
  confirmationCode?: string;
  createdAt: string;
  slot?: { label?: string; startTime?: string; serviceType?: string } | null;
}

const STATUS_FILTERS = [
  { value: '', label: 'All statuses' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'pending_payment', label: 'Pending payment' },
  { value: 'payment_failed', label: 'Payment failed' },
  { value: 'cancelled', label: 'Cancelled' },
];

/** Appointment list with search + filters for customer care lookups. */
export default function AdminAppointmentsPage() {
  const { token, isDemo } = useAdmin();
  const [appointments, setAppointments] = useState<AdminAppointment[] | null>(
    null
  );
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [q, setQ] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    setError(null);
    try {
      const params = new URLSearchParams();
      if (date) params.set('date', date);
      if (status) params.set('status', status);
      if (q.trim().length >= 2) params.set('q', q.trim());
      const query = params.toString();
      const data = await adminFetch<{ appointments: AdminAppointment[] }>(
        `/api/admin/appointments${query ? `?${query}` : ''}`,
        token
      );
      setAppointments(data.appointments);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to load appointments.'
      );
    }
  }, [token, date, status, q]);

  useEffect(() => {
    void load();
  }, [load]);

  async function updateStatus(id: string, next: 'confirmed' | 'cancelled') {
    if (!token || busyId) return;
    setActionError(null);
    setBusyId(id);
    try {
      await adminFetch(`/api/admin/appointments/${id}`, token, {
        method: 'PATCH',
        body: { status: next },
      });
      await load();
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : 'Update failed. Try again.'
      );
    } finally {
      setBusyId(null);
    }
  }

  function clearFilters() {
    setDate('');
    setStatus('');
    setSearchInput('');
    setQ('');
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-linen bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] flex-1">
            <label
              htmlFor="filter-search"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
            >
              Search guest
            </label>
            <input
              id="filter-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') setQ(searchInput.trim());
              }}
              placeholder="Name, phone, email, or confirmation code"
              className="w-full rounded-lg border border-linen bg-cream/40 px-3 py-2 text-sm text-charcoal outline-none focus:border-sage-dark"
            />
          </div>
          <button
            type="button"
            onClick={() => setQ(searchInput.trim())}
            className="rounded-full bg-sage-dark px-4 py-2 text-xs font-semibold text-cream hover:bg-sage-deep"
          >
            Search
          </button>
          <div>
            <label
              htmlFor="filter-date"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
            >
              Appointment date
            </label>
            <input
              id="filter-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="rounded-lg border border-linen bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-sage-dark"
            />
          </div>
          <div>
            <label
              htmlFor="filter-status"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
            >
              Status
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-linen bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-sage-dark"
            >
              {STATUS_FILTERS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          {(date || status || q) && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border border-linen px-4 py-2 text-xs font-semibold text-charcoal/60 hover:border-sage-dark hover:text-sage-deep"
            >
              Clear
            </button>
          )}
        </div>
        <p className="mt-3 text-xs text-charcoal/45">
          Customer care tip: search by phone or confirmation code when a guest
          forgets their appointment details.
        </p>
      </div>

      {actionError && <ErrorNote message={actionError} />}
      {error && <ErrorNote message={error} />}

      {!error && appointments === null && <Spinner />}

      {appointments !== null && appointments.length === 0 && (
        <p className="rounded-2xl border border-linen bg-white p-8 text-center text-sm text-charcoal/50">
          No appointments match these filters.
        </p>
      )}

      {appointments !== null && appointments.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-linen bg-white shadow-sm">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead>
              <tr className="border-b border-linen bg-cream/50 text-xs uppercase tracking-wide text-charcoal/50">
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">When</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Paid / Due</th>
                <th className="px-4 py-3 font-semibold">Code</th>
                <th className="px-4 py-3 font-semibold">Booked</th>
                {!isDemo && <th className="px-4 py-3 font-semibold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => {
                const deposit = appointment.depositAmountCents ?? 0;
                const total = appointment.servicePriceCents ?? 0;
                const due = Math.max(0, total - deposit);
                return (
                  <tr
                    key={appointment._id}
                    className="border-b border-linen/60 last:border-b-0 hover:bg-cream/30"
                  >
                    <td className="px-4 py-3 align-top">
                      <p className="font-medium text-charcoal">
                        {appointment.customerName}
                      </p>
                      <p className="text-xs text-charcoal/55">
                        {appointment.customerPhone}
                      </p>
                      {appointment.customerEmail && (
                        <p className="text-xs text-charcoal/45">
                          {appointment.customerEmail}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 align-top text-charcoal/80">
                      <p className="font-medium">
                        {appointment.serviceName ?? appointment.serviceType}
                      </p>
                      <p className="text-xs capitalize text-charcoal/45">
                        {appointment.serviceType}
                      </p>
                    </td>
                    <td className="px-4 py-3 align-top text-charcoal/80">
                      {appointment.slot?.label ?? '—'}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <StatusChip value={appointment.status} />
                    </td>
                    <td className="px-4 py-3 align-top text-charcoal/80">
                      <p>Deposit {deposit ? formatUsd(deposit) : '—'}</p>
                      <p className="text-xs text-charcoal/50">
                        {total
                          ? `Total ${formatUsd(total)} · Due ${formatUsd(due)}`
                          : 'Total —'}
                      </p>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-charcoal/70">
                      {appointment.confirmationCode ?? '—'}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-charcoal/55">
                      {new Date(appointment.createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </td>
                    {!isDemo && (
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-wrap gap-2">
                          {appointment.status === 'pending_payment' && (
                            <button
                              type="button"
                              disabled={busyId !== null}
                              onClick={() =>
                                updateStatus(appointment._id, 'confirmed')
                              }
                              className="rounded-full bg-sage-dark px-3 py-1 text-xs font-semibold text-cream hover:bg-sage-deep disabled:opacity-50"
                            >
                              Confirm
                            </button>
                          )}
                          {(appointment.status === 'confirmed' ||
                            appointment.status === 'pending_payment') && (
                            <button
                              type="button"
                              disabled={busyId !== null}
                              onClick={() =>
                                updateStatus(appointment._id, 'cancelled')
                              }
                              className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                            >
                              Cancel
                            </button>
                          )}
                          {appointment.confirmationCode && (
                            <a
                              href={`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000'}/api/invoices/${appointment._id}.pdf?code=${encodeURIComponent(appointment.confirmationCode)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-linen px-3 py-1 text-xs font-semibold text-sage-deep hover:border-sage-dark"
                            >
                              Invoice
                            </a>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
