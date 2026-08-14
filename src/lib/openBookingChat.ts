/**
 * Lightweight bridge so marketing CTAs ("Book Now") open the chat widget
 * without prop-drilling. ChatWidget listens; buttons dispatch.
 */
export const OPEN_BOOKING_CHAT_EVENT = 'willow:open-booking-chat';

export function openBookingChat(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_BOOKING_CHAT_EVENT));
}
