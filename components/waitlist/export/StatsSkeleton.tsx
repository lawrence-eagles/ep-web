// ============================================================
// LOADING SKELETON
// ============================================================

export default function StatsSkeleton() {
  return (
    <div
      aria-label="Loading subscriber statistics"
      aria-busy="true"
      className="grid grid-cols-1 gap-6 rounded-[20px] border border-[#e0e4ee] bg-white p-7 sm:grid-cols-2 sm:p-8"
    >
      <div className="flex items-center gap-8 border-b border-[#e0e4ee] pb-6 sm:border-r sm:border-b-0 sm:pb-0">
        <div className="h-[118px] w-[118px] shrink-0 animate-pulse rounded-full bg-[#eaf1ff]" />

        <div className="flex flex-col gap-3">
          <div className="h-10 w-36 animate-pulse rounded-lg bg-[#eaf1ff]" />
          <div className="h-6 w-40 animate-pulse rounded-lg bg-[#edf1f7]" />
        </div>
      </div>

      <div className="flex items-center gap-8 sm:pl-8">
        <div className="h-[118px] w-[118px] shrink-0 animate-pulse rounded-full bg-[#eaf1ff]" />

        <div className="flex flex-col gap-3">
          <div className="h-8 w-36 animate-pulse rounded-lg bg-[#eaf1ff]" />
          <div className="h-6 w-48 animate-pulse rounded-lg bg-[#edf1f7]" />
        </div>
      </div>
    </div>
  );
}
