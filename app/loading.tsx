export default function Loading() {
  return (
    <div
      className="w-full px-4 pb-16 pt-8"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading this page…</span>

      <div className="mb-8 flex items-center gap-2" aria-hidden="true">
        <div className="skeleton h-4 w-16" />
        <span className="paragraph">/</span>
        <div className="skeleton h-4 w-24" />
      </div>

      <div className="mb-7" aria-hidden="true">
        <div className="skeleton mb-3 h-5 w-40" />
        <div className="skeleton mb-4 h-10 w-3/5 max-w-md" />
        <div className="skeleton h-4 w-full max-w-xl" />
      </div>

      <div
        className="skeleton mb-6 h-64 w-full rounded-3xl sm:h-80"
        aria-hidden="true"
      />

      <div
        className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px]"
        aria-hidden="true"
      >
        <div className="flex flex-col gap-3">
          <div className="skeleton h-4 w-[94%]" />
          <div className="skeleton h-4 w-[86%]" />
          <div className="skeleton h-4 w-[71%]" />
          <div className="skeleton mt-4 h-7 w-1/2" />
          <div className="skeleton h-4 w-[97%]" />
          <div className="skeleton h-4 w-[89%]" />
          <div className="skeleton h-4 w-[65%]" />
        </div>
        <div className="skeleton hidden h-52 w-full lg:block" />
      </div>
    </div>
  );
}
