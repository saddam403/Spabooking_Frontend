'use client';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <h2 className="font-serif text-xl text-red-800">Dashboard error</h2>
      <p className="mt-2 text-sm text-red-700/80">
        Something went wrong loading this page. Your session is still active —
        try again, or log out and back in.
      </p>
      {process.env.NODE_ENV === 'development' && error.message && (
        <p className="mt-3 font-mono text-xs text-red-700">{error.message}</p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-full bg-sage-dark px-5 py-2 text-sm font-semibold text-cream hover:bg-sage-deep"
      >
        Try again
      </button>
    </div>
  );
}
