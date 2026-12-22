import { LoaderCircle } from "lucide-react";

// ============================================================
// LOADING STATE
// ============================================================

export default function ReportLoading() {
  return (
    <div
      className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle size={42} className="animate-spin text-[#0866e8]" />

      <p className="mt-5 text-base font-semibold text-[#10164d]">
        Loading report details
      </p>

      <p className="mt-2 text-sm text-[#64748b]">
        Please wait while we retrieve the report.
      </p>
    </div>
  );
}
