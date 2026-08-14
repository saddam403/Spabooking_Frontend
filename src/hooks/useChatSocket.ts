'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import { API_URL } from '@/config/api';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface BookingHold {
  appointmentId: string;
  slotLabel: string;
  /** Present when Stripe is configured — powers the inline deposit form. */
  clientSecret?: string;
  depositAmountCents?: number;
}

export interface BookingConfirmation {
  confirmationCode: string;
  slotLabel: string;
  invoiceUrl?: string | null;
}

export type ConnectionStatus =
  | 'idle' // widget not opened yet — no connection made
  | 'connecting'
  | 'connected'
  | 'error' // could not reach the backend
  | 'ended'; // server closed the session (e.g. message cap reached)

const SESSION_COOKIE = 'ws_chat_sid';
const SESSION_MAX_AGE_SEC = 60 * 60 * 24; // 24h

function readSessionCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return null;
  const value = decodeURIComponent(match.slice(SESSION_COOKIE.length + 1));
  return value || null;
}

function writeSessionCookie(sessionId: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(sessionId)}; path=/; max-age=${SESSION_MAX_AGE_SEC}; SameSite=Lax`;
}

function clearSessionCookie(): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

/**
 * Manages the Socket.io connection to the backend /chat namespace.
 *
 * History is restored from the server using a lightweight session cookie
 * (not localStorage) so reloads keep the conversation and deposit form.
 */
export function useChatSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>('idle');
  const [awaitingReply, setAwaitingReply] = useState(false);
  const [activeHold, setActiveHold] = useState<BookingHold | null>(null);
  const [lastInvoiceUrl, setLastInvoiceUrl] = useState<string | null>(null);

  const connect = useCallback(() => {
    if (socketRef.current) return;

    setStatus('connecting');

    const existingSessionId = readSessionCookie();
    const socket = io(`${API_URL}/chat`, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      timeout: 10000,
      auth: existingSessionId ? { sessionId: existingSessionId } : {},
    });
    socketRef.current = socket;

    socket.on('connect', () => setStatus('connected'));

    socket.on('chat:session', (payload: { sessionId: string }) => {
      if (payload?.sessionId) writeSessionCookie(payload.sessionId);
    });

    socket.on('chat:history', (payload: { messages: ChatMessage[] }) => {
      if (Array.isArray(payload?.messages)) {
        setMessages(payload.messages);
      }
    });

    socket.on('chat:reply', (payload: { role: 'assistant'; content: string }) => {
      setAwaitingReply(false);
      setMessages((previous) => {
        // Avoid duplicating the welcome if history already restored it.
        const last = previous[previous.length - 1];
        if (
          last?.role === 'assistant' &&
          last.content === payload.content
        ) {
          return previous;
        }
        return [
          ...previous,
          {
            id: `msg-${previous.length + 1}-${Date.now()}`,
            role: 'assistant',
            content: payload.content,
          },
        ];
      });
    });

    socket.on('chat:booking_hold', (payload: BookingHold) => {
      setActiveHold(payload);
      setMessages((previous) => {
        const line = `Slot held: ${payload.slotLabel} — complete the deposit within 10 minutes to confirm.`;
        if (previous.some((m) => m.role === 'system' && m.content === line)) {
          return previous;
        }
        return [
          ...previous,
          {
            id: `msg-${previous.length + 1}-${Date.now()}`,
            role: 'system',
            content: line,
          },
        ];
      });
    });

    socket.on('chat:booking_confirmed', (payload: BookingConfirmation) => {
      setActiveHold(null);
      if (payload.invoiceUrl) setLastInvoiceUrl(payload.invoiceUrl);
      setMessages((previous) => [
        ...previous,
        {
          id: `msg-${previous.length + 1}-${Date.now()}`,
          role: 'system',
          content: `Booking confirmed — ${payload.slotLabel}. Confirmation code: ${payload.confirmationCode}`,
        },
      ]);
    });

    socket.on('connect_error', () => {
      setStatus('error');
      setAwaitingReply(false);
    });

    socket.on('disconnect', (reason) => {
      setAwaitingReply(false);
      if (reason === 'io server disconnect') {
        setStatus('ended');
      } else if (reason !== 'io client disconnect') {
        setStatus('connecting');
      }
    });

    socket.io.on('reconnect', () => setStatus('connected'));
    socket.io.on('reconnect_failed', () => setStatus('error'));
  }, []);

  const sendMessage = useCallback((content: string) => {
    const socket = socketRef.current;
    const trimmed = content.trim();
    if (!socket || !socket.connected || !trimmed) return;

    setMessages((previous) => [
      ...previous,
      {
        id: `msg-${previous.length + 1}-${Date.now()}`,
        role: 'user',
        content: trimmed,
      },
    ]);
    setAwaitingReply(true);
    socket.emit('chat:message', { content: trimmed });
  }, []);

  const reportPaymentSuccess = useCallback((appointmentId: string) => {
    socketRef.current?.emit('chat:confirm_payment', { appointmentId });
  }, []);

  /** Tear down and start a brand-new session (fresh message allowance). */
  const resetChat = useCallback(() => {
    socketRef.current?.removeAllListeners();
    socketRef.current?.disconnect();
    socketRef.current = null;
    clearSessionCookie();
    setMessages([]);
    setAwaitingReply(false);
    setActiveHold(null);
    setLastInvoiceUrl(null);
    connect();
  }, [connect]);

  useEffect(() => {
    return () => {
      socketRef.current?.removeAllListeners();
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, []);

  return {
    messages,
    status,
    awaitingReply,
    activeHold,
    lastInvoiceUrl,
    connect,
    sendMessage,
    reportPaymentSuccess,
    resetChat,
  };
}
