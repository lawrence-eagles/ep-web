// ============================================================
// COMPONENT: LOADING SKELETON
// ============================================================

export default function ReportSkeleton() {
  return (
    <div className="flex min-h-[136px] animate-pulse items-center gap-6 rounded-[20px] border border-[#e5eaf4] bg-white px-5 py-4 max-sm:gap-3 max-sm:px-3">
      <div className="h-[104px] w-[132px] shrink-0 rounded-xl bg-[#e8edf6] max-sm:h-[76px] max-sm:w-[88px]" />

      <div className="flex flex-1 flex-col gap-3">
        <div className="h-5 w-3/4 rounded bg-[#e8edf6]" />
        <div className="h-4 w-1/2 rounded bg-[#e8edf6]" />
        <div className="h-4 w-2/5 rounded bg-[#e8edf6]" />
      </div>

      <div className="flex w-[140px] flex-col gap-3">
        <div className="h-8 w-24 rounded-full bg-[#e8edf6]" />
        <div className="h-4 w-16 rounded bg-[#e8edf6]" />
      </div>

      <div className="h-10 w-20 rounded-full bg-[#e8edf6]" />
    </div>
  );
}
