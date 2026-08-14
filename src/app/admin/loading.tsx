export default function AdminLoading() {
  return (
    <div className="flex justify-center py-16" aria-busy="true">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-sage-light border-t-sage-deep"
        aria-label="Loading"
      />
    </div>
  );
}
