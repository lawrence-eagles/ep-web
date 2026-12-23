// ============================================================
// LOADING SKELETON
// ============================================================

export default function BannedUserSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[168px] items-center gap-8 rounded-[18px] border border-[#e6eaf3] bg-white px-7 py-5 max-lg:gap-5 max-sm:flex-wrap max-sm:gap-4 max-sm:px-4"
    >
      <div className="h-[76px] w-[76px] shrink-0 animate-pulse rounded-full bg-[#edf1f7] max-sm:h-14 max-sm:w-14" />

      <div className="min-w-0 flex-1 space-y-3">
        <div className="h-5 w-40 animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-52 max-w-full animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-24 animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-48 max-w-full animate-pulse rounded-md bg-[#edf1f7]" />
      </div>

      <div className="w-40 shrink-0 space-y-3 max-sm:ml-[72px]">
        <div className="h-8 w-32 animate-pulse rounded-full bg-[#edf1f7]" />
        <div className="h-4 w-24 animate-pulse rounded-md bg-[#edf1f7]" />
      </div>

      <div className="h-11 w-24 shrink-0 animate-pulse rounded-xl bg-[#edf1f7] max-sm:ml-auto" />
    </div>
  );
}
