// ============================================================
// LOADING COMPONENTS
// ============================================================

export default function StatCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-sm">
      <div className="mb-5 h-9 w-9 rounded-full bg-[#edf1f7]" />

      <div className="mb-3 h-8 w-28 rounded-lg bg-[#edf1f7]" />

      <div className="mb-3 h-5 w-32 rounded bg-[#edf1f7]" />

      <div className="h-4 w-24 rounded bg-[#edf1f7]" />
    </div>
  );
}
