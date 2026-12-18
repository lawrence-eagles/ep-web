import { AlertCircle, RefreshCw } from "lucide-react";

// ============================================================
// COMPONENT: ERROR STATE
// ============================================================

export default function ReportsError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <AlertCircle size={28} className="text-red-500" />
      </div>

      <h3 className="text-xl font-bold text-[#10164d]">
        Unable to load reports
      </h3>

      <p className="mt-2 max-w-md text-sm text-[#69708e]">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0866e8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0755c5]"
      >
        <RefreshCw size={17} />
        Try again
      </button>
    </div>
  );
}
