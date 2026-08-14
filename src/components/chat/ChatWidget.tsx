'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { business } from '@/config/business';
import { useChatSocket, type ChatMessage } from '@/hooks/useChatSocket';
import DepositForm from '@/components/chat/DepositForm';
import { OPEN_BOOKING_CHAT_EVENT } from '@/lib/openBookingChat';

/**
 * Floating AI booking receptionist widget, mounted on every page.
 *
 * Mobile-first: on small screens the panel takes over the viewport
 * (100dvh so on-screen keyboards don't hide the input); on ≥sm screens it
 * floats bottom-right as a 380px card. Conversation resumes after reload
 * via a server session (cookie id only — history stays on the backend).
 */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const {
    messages,
    status,
    awaitingReply,
    activeHold,
    lastInvoiceUrl,
    connect,
    sendMessage,
    reportPaymentSuccess,
    resetChat,
  } = useChatSocket();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const openWidget = useCallback(() => {
    setOpen(true);
    connect(); // lazy: first open creates the socket
  }, [connect]);

  // "Book Now" CTAs elsewhere on the site open this same chat (Stripe lives here).
  useEffect(() => {
    function handleOpenBooking() {
      openWidget();
    }
    window.addEventListener(OPEN_BOOKING_CHAT_EVENT, handleOpenBooking);
    return () => {
      window.removeEventListener(OPEN_BOOKING_CHAT_EVENT, handleOpenBooking);
    };
  }, [openWidget]);

  // Keep the newest message in view.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, awaitingReply]);

  // Focus the input when the panel opens or connection is established.
  useEffect(() => {
    if (open && status === 'connected') inputRef.current?.focus();
  }, [open, status]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== 'connected' || awaitingReply) return;
    sendMessage(draft);
    setDraft('');
  }

  const inputDisabled = status !== 'connected';

  return (
    <>
      {/* Launcher button */}
      {!open && (
        <button
          type="button"
          onClick={openWidget}
          aria-label="Open booking chat"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-sage-dark text-cream shadow-lg transition-transform hover:scale-105 hover:bg-sage-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-dark sm:bottom-6 sm:right-6"
          style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.7}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
            />
          </svg>
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div
          role="dialog"
          aria-label={`${business.name} booking chat`}
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-cream shadow-2xl sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:max-h-[calc(100dvh-3rem)] sm:w-[380px] sm:rounded-2xl sm:ring-1 sm:ring-linen"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 bg-sage-deep px-4 py-3.5 text-cream">
            <div className="min-w-0">
              <p className="truncate font-serif text-base leading-tight">
                {business.name}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-sage-light">
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-full ${
                    status === 'connected'
                      ? 'bg-emerald-400'
                      : status === 'connecting'
                        ? 'animate-pulse bg-amber-300'
                        : 'bg-red-400'
                  }`}
                />
                {status === 'connected' && 'Booking Assistant — online'}
                {status === 'connecting' && 'Connecting…'}
                {status === 'error' && 'Offline'}
                {status === 'ended' && 'Session ended'}
                {status === 'idle' && 'Booking Assistant'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chat"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-cream/15"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
              </svg>
            </button>
          </header>

          {/* Messages */}
          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {status === 'connecting' && messages.length === 0 && (
              <p className="py-8 text-center text-sm text-charcoal/50">
                Connecting you with our booking assistant…
              </p>
            )}

            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {/* Inline Stripe deposit form while a hold awaits payment */}
            {activeHold?.clientSecret && (
              <DepositForm
                key={activeHold.appointmentId}
                hold={activeHold}
                onPaymentSuccess={reportPaymentSuccess}
              />
            )}

            {lastInvoiceUrl && !activeHold && (
              <div className="rounded-2xl border border-linen bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-sage-deep">
                  Your invoice is ready
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/60">
                  Download a PDF receipt with deposit paid and balance due at your visit.
                </p>
                <a
                  href={lastInvoiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-3 inline-flex !py-2.5 text-sm"
                >
                  Download invoice PDF
                </a>
              </div>
            )}

            {awaitingReply && <TypingIndicator />}

            {status === 'error' && (
              <ErrorNotice
                text="We couldn't reach our booking assistant. Please check your connection and try again."
                actionLabel="Retry"
                onAction={resetChat}
              />
            )}

            {status === 'ended' && (
              <ErrorNotice
                text={`This chat session has ended. Start a new chat, or call us at ${business.phone}.`}
                actionLabel="Start new chat"
                onAction={resetChat}
              />
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-linen bg-white px-3 py-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={
                inputDisabled ? 'Chat unavailable' : 'Type your message…'
              }
              disabled={inputDisabled}
              maxLength={600}
              aria-label="Chat message"
              className="min-w-0 flex-1 rounded-full border border-linen bg-cream/60 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-charcoal/40 focus:border-sage disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={inputDisabled || awaitingReply || draft.trim() === ''}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-dark text-cream transition-colors hover:bg-sage-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === 'system') {
    return (
      <div className="flex justify-center">
        <p className="max-w-[90%] rounded-full bg-sage-light/30 px-4 py-1.5 text-center text-xs font-medium text-sage-deep">
          {message.content}
        </p>
      </div>
    );
  }

  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'rounded-br-md bg-sage-dark text-cream'
            : 'rounded-bl-md bg-white text-charcoal shadow-sm ring-1 ring-linen'
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start" aria-label="Assistant is typing">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-linen">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-2 w-2 animate-bounce rounded-full bg-sage"
            style={{ animationDelay: `${dot * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function ErrorNotice({
  text,
  actionLabel,
  onAction,
}: {
  text: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="rounded-xl border border-bronze/30 bg-sand px-4 py-3 text-center">
      <p className="text-sm leading-relaxed text-charcoal/80">{text}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-2 text-sm font-semibold text-sage-deep underline-offset-2 hover:underline"
      >
        {actionLabel}
      </button>
    </div>
  );
}
