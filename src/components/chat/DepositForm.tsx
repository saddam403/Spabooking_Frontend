'use client';

import { useState, type FormEvent } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import type { BookingHold } from '@/hooks/useChatSocket';

/**
 * Inline deposit payment form, rendered inside the chat when the AI
 * receptionist places a booking hold. Only the PUBLISHABLE key is used
 * here — the PaymentIntent was created server-side.
 */

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

// Module-level singleton: Stripe.js must only be loaded once per page.
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

interface DepositFormProps {
  hold: BookingHold;
  /** Called after Stripe confirms the payment succeeded in the browser. */
  onPaymentSuccess: (appointmentId: string) => void;
}

export default function DepositForm({ hold, onPaymentSuccess }: DepositFormProps) {
  // Without a publishable key (or clientSecret) there is nothing to render —
  // the assistant has already told the customer the front desk will confirm.
  if (!stripePromise || !hold.clientSecret) return null;

  return (
    <Elements
      stripe={stripePromise}
      options={{
        clientSecret: hold.clientSecret,
        appearance: {
          theme: 'stripe',
          variables: {
            colorPrimary: '#5C6F58',
            colorBackground: '#FFFFFF',
            colorText: '#2E2B28',
            borderRadius: '10px',
            fontSizeBase: '14px',
          },
        },
      }}
    >
      <InnerForm hold={hold} onPaymentSuccess={onPaymentSuccess} />
    </Elements>
  );
}

function InnerForm({ hold, onPaymentSuccess }: DepositFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [paying, setPaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const amountLabel =
    hold.depositAmountCents != null
      ? `$${(hold.depositAmountCents / 100).toFixed(2)}`
      : 'deposit';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stripe || !elements || paying) return;

    setPaying(true);
    setErrorMessage(null);

    // No redirect flow: card payments settle in-place, right in the chat.
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (error) {
      // Card declined, validation issue, etc. — customer can retry.
      setErrorMessage(
        error.message ?? 'Payment could not be completed. Please try again.'
      );
      setPaying(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      onPaymentSuccess(hold.appointmentId);
      // Leave `paying` true — the confirmed message replaces this form.
      return;
    }

    setErrorMessage('Payment is still processing. Please wait a moment.');
    setPaying(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-linen bg-white p-4 shadow-sm"
      aria-label="Deposit payment form"
    >
      <p className="mb-3 text-sm font-semibold text-sage-deep">
        Pay {amountLabel} deposit to confirm
      </p>
      <p className="mb-3 text-xs leading-relaxed text-charcoal/60">
        {hold.slotLabel} — your slot is held for 10 minutes.
      </p>

      <PaymentElement options={{ layout: 'tabs' }} />

      {errorMessage && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || paying}
        className="btn-primary mt-4 w-full !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
      >
        {paying ? 'Processing…' : `Pay ${amountLabel} securely`}
      </button>

      <p className="mt-2 text-center text-[10px] text-charcoal/45">
        Payments processed securely by Stripe. Test mode.
      </p>
    </form>
  );
}
