// ============================================================
// INITIAL LOADING SKELETON
// ============================================================

export default function HistorySkeleton() {
  return (
    <div className="animate-pulse divide-y divide-[#edf0f6]">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="grid min-h-[76px] grid-cols-5 items-center gap-5 px-4 py-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-[#e9eef7]" />

            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-3 w-24 rounded bg-[#e9eef7]" />
              <div className="h-2.5 w-32 rounded bg-[#e9eef7]" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-24 rounded bg-[#e9eef7]" />
          </div>

          <div className="space-y-2">
            <div className="h-3 w-20 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-24 rounded bg-[#e9eef7]" />
          </div>

          <div className="h-3 w-28 rounded bg-[#e9eef7]" />

          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-16 rounded bg-[#e9eef7]" />
          </div>
        </div>
      ))}
    </div>
  );
}
