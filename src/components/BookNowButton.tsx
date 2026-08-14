'use client';

import { openBookingChat } from '@/lib/openBookingChat';

/** Shared CTA that opens the AI booking chat (where Stripe deposit also lives). */
export default function BookNowButton({
  children = 'Book Now',
  className = 'btn-primary',
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openBookingChat();
      }}
    >
      {children}
    </button>
  );
}
