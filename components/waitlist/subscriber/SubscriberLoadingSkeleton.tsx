// ============================================================
// LOADING SKELETON
// ============================================================

export default function SubscriberLoadingSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header card */}

      <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7 shadow-sm sm:p-9">
        <div className="h-10 w-56 rounded-lg bg-[#edf1f7]" />

        <div className="mt-8 h-9 max-w-[500px] rounded-lg bg-[#edf1f7]" />

        <div className="mt-5 h-5 max-w-[350px] rounded bg-[#edf1f7]" />

        <div className="mt-3 h-5 max-w-[270px] rounded bg-[#edf1f7]" />
      </div>

      {/* Information cards */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.15fr_1fr]">
        <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7">
          <div className="mb-7 h-8 w-64 rounded bg-[#edf1f7]" />

          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex justify-between gap-5 border-b border-[#edf1f7] py-4"
            >
              <div className="h-5 w-28 rounded bg-[#edf1f7]" />
              <div className="h-5 w-48 rounded bg-[#edf1f7]" />
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7">
          <div className="mb-8 h-8 w-52 rounded bg-[#edf1f7]" />

          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="mb-8 flex gap-5">
              <div className="h-16 w-16 rounded-full bg-[#edf1f7]" />

              <div className="flex-1 space-y-3 pt-2">
                <div className="h-5 w-36 rounded bg-[#edf1f7]" />
                <div className="h-4 w-44 rounded bg-[#edf1f7]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
