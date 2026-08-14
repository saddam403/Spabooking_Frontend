'use client';

/** Small shared pieces for the admin pages. */

export const STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-sage-light/40 text-sage-deep',
  pending_payment: 'bg-bronze/15 text-bronze',
  payment_failed: 'bg-red-100 text-red-700',
  cancelled: 'bg-linen text-charcoal/50',
  // Slot states
  open: 'bg-sage-light/40 text-sage-deep',
  held: 'bg-bronze/15 text-bronze',
  booked: 'bg-charcoal/10 text-charcoal/70',
};

export function StatusChip({ value }: { value: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
        STATUS_STYLES[value] ?? 'bg-linen text-charcoal/60'
      }`}
    >
      {value.replace(/_/g, ' ')}
    </span>
  );
}

export function formatUsd(cents: number): string {
  return (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

/** Today's date as YYYY-MM-DD (local) for date inputs. */
export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function Spinner() {
  return (
    <div className="flex justify-center py-12">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-sage-light border-t-sage-deep"
        aria-label="Loading"
      />
    </div>
  );
}

export function ErrorNote({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {message}
    </p>
  );
}
