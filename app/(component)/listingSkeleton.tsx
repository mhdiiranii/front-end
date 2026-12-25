const SKELETON_CARDS = Array.from({ length: 6 });
const SKELETON_CHIPS = Array.from({ length: 7 });

export default function ListingSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mb-10">
        <div className="skeleton mb-4 h-6 w-40" />
        <div className="flex flex-wrap gap-2">
          {SKELETON_CHIPS.map((_, index) => (
            <div key={index} className="skeleton h-9 w-24 rounded-full" />
          ))}
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="skeleton h-8 w-44" />
        <div className="skeleton h-4 w-16" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKELETON_CARDS.map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-stone bg-white"
          >
            <div className="skeleton aspect-[4/3] w-full rounded-none" />
            <div className="flex flex-col gap-3 p-5">
              <div className="skeleton h-5 w-24 rounded-full" />
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
