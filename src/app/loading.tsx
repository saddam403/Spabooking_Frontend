/**
 * Instant loading UI while a marketing page is streaming in.
 * Keeps the layout chrome visible and avoids a blank content flash.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" aria-busy="true">
      <div
        className="h-9 w-9 animate-spin rounded-full border-2 border-sage-light border-t-sage-deep"
        aria-label="Loading"
      />
    </div>
  );
}
