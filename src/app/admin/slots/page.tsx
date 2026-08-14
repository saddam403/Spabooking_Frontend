'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useAdmin } from '@/components/admin/AdminContext';
import { adminFetch, ApiError } from '@/lib/adminApi';
import {
  ErrorNote,
  Spinner,
  StatusChip,
  todayIso,
} from '@/components/admin/ui';

interface AdminSlot {
  _id: string;
  label: string;
  startTime: string;
  serviceType: string;
  state: 'open' | 'held' | 'booked';
}

const SERVICE_TYPES = [
  'massage',
  'facial',
  'hair',
  'nails',
  'body',
  'waxing',
];

/** Slot manager — view a day's availability, add, block, or delete slots. */
export default function AdminSlotsPage() {
  const { token, isDemo } = useAdmin();
  const [date, setDate] = useState(todayIso());
  const [slots, setSlots] = useState<AdminSlot[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Add-slot form
  const [newTime, setNewTime] = useState('10:00');
  const [newType, setNewType] = useState('massage');
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    if (!token || !date) return;
    setError(null);
    try {
      const data = await adminFetch<{ slots: AdminSlot[] }>(
        `/api/admin/slots?date=${date}`,
        token
      );
      setSlots(data.slots);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load slots.');
    }
  }, [token, date]);

  useEffect(() => {
    setSlots(null);
    void load();
  }, [load]);

  async function runAction(
    id: string,
    request: () => Promise<unknown>
  ): Promise<void> {
    if (busyId) return;
    setActionError(null);
    setBusyId(id);
    try {
      await request();
      await load();
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : 'Action failed. Try again.'
      );
    } finally {
      setBusyId(null);
    }
  }

  function toggleBlock(slot: AdminSlot) {
    if (!token) return;
    const action = slot.state === 'open' ? 'block' : 'unblock';
    void runAction(slot._id, () =>
      adminFetch(`/api/admin/slots/${slot._id}`, token, {
        method: 'PATCH',
        body: { action },
      })
    );
  }

  function deleteSlot(slot: AdminSlot) {
    if (!token) return;
    if (!window.confirm(`Delete the ${slot.label} ${slot.serviceType} slot?`)) {
      return;
    }
    void runAction(slot._id, () =>
      adminFetch(`/api/admin/slots/${slot._id}`, token, { method: 'DELETE' })
    );
  }

  async function handleCreate(event: FormEvent) {
    event.preventDefault();
    if (!token || creating) return;
    setActionError(null);
    setCreating(true);
    try {
      await adminFetch('/api/admin/slots', token, {
        method: 'POST',
        body: { date, time: newTime, serviceType: newType },
      });
      await load();
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : 'Could not create the slot.'
      );
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <label
            htmlFor="slots-date"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
          >
            Date
          </label>
          <input
            id="slots-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="rounded-lg border border-linen bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-sage-dark"
          />
        </div>

        {!isDemo && (
          <form
            onSubmit={handleCreate}
            className="flex flex-wrap items-end gap-2 rounded-2xl border border-linen bg-white p-3"
          >
            <div>
              <label
                htmlFor="new-time"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
              >
                Time
              </label>
              <input
                id="new-time"
                type="time"
                required
                value={newTime}
                onChange={(event) => setNewTime(event.target.value)}
                className="rounded-lg border border-linen bg-cream px-3 py-2 text-sm text-charcoal outline-none focus:border-sage-dark"
              />
            </div>
            <div>
              <label
                htmlFor="new-type"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/50"
              >
                Service
              </label>
              <select
                id="new-type"
                value={newType}
                onChange={(event) => setNewType(event.target.value)}
                className="rounded-lg border border-linen bg-cream px-3 py-2 text-sm capitalize text-charcoal outline-none focus:border-sage-dark"
              >
                {SERVICE_TYPES.map((type) => (
                  <option key={type} value={type} className="capitalize">
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={creating}
              className="rounded-full bg-sage-dark px-5 py-2 text-sm font-semibold text-cream hover:bg-sage-deep disabled:opacity-50"
            >
              {creating ? 'Adding…' : 'Add slot'}
            </button>
          </form>
        )}
      </div>

      {actionError && <ErrorNote message={actionError} />}
      {error && <ErrorNote message={error} />}

      {!error && slots === null && <Spinner />}

      {slots !== null && slots.length === 0 && (
        <p className="rounded-2xl border border-linen bg-white p-8 text-center text-sm text-charcoal/50">
          No slots on this date{isDemo ? '.' : ' — add one above.'}
        </p>
      )}

      {slots !== null && slots.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-linen bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-linen text-xs uppercase tracking-wide text-charcoal/50">
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">State</th>
                {!isDemo && <th className="px-4 py-3 font-semibold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr
                  key={slot._id}
                  className="border-b border-linen/60 last:border-b-0"
                >
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {slot.label}
                  </td>
                  <td className="px-4 py-3 capitalize text-charcoal/80">
                    {slot.serviceType}
                  </td>
                  <td className="px-4 py-3">
                    <StatusChip value={slot.state} />
                  </td>
                  {!isDemo && (
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId !== null}
                          onClick={() => toggleBlock(slot)}
                          className="rounded-full border border-linen px-3 py-1 text-xs font-semibold text-charcoal/70 hover:border-sage-dark hover:text-sage-deep disabled:opacity-50"
                        >
                          {slot.state === 'open' ? 'Block' : 'Unblock'}
                        </button>
                        <button
                          type="button"
                          disabled={busyId !== null || slot.state === 'booked'}
                          onClick={() => deleteSlot(slot)}
                          className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
