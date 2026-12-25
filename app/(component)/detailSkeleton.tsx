export default function DetailSkeleton() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading content…</span>

      <div className="mb-6 flex items-center gap-2" aria-hidden="true">
        <div className="skeleton h-4 w-16" />
        <div className="skeleton h-4 w-20" />
        <div className="skeleton h-4 w-28" />
      </div>

      <div className="mb-8 flex flex-col gap-3" aria-hidden="true">
        <div className="skeleton h-5 w-28 rounded-full" />
        <div className="skeleton h-10 w-3/5 max-w-xl" />
        <div className="skeleton h-4 w-full max-w-2xl" />
        <div className="skeleton h-4 w-2/3 max-w-lg" />
      </div>

      <div className="skeleton aspect-[16/9] w-full rounded-3xl" aria-hidden="true" />
    </div>
  );
}
