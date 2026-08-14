'use client';

/**
 * App Router error boundary — catches render errors in the marketing site
 * so visitors never see a blank screen or an unhandled rejection toast.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container-content max-w-lg text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-3 font-serif text-3xl text-sage-deep sm:text-4xl">
          We hit a snag
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
          Please try again. If it keeps happening, call us and we&apos;ll help
          you book by phone.
        </p>
        {process.env.NODE_ENV === 'development' && error.message && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 font-mono text-xs text-red-700">
            {error.message}
          </p>
        )}
        <button type="button" onClick={reset} className="btn-primary mt-8">
          Try again
        </button>
      </div>
    </section>
  );
}
