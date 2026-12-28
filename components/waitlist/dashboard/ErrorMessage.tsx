import { AlertCircle, RefreshCw } from "lucide-react";

// ============================================================
// ERROR COMPONENT
// ============================================================

export default function ErrorMessage({
  message,
  onRetry,
  loading = false,
}: {
  message: string;
  onRetry: () => void;
  loading?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-100 bg-red-50/60 px-5 py-8 text-center">
      <AlertCircle size={30} className="text-red-500" />

      <p className="max-w-md text-sm text-[#10164d]">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg bg-[#0866e8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
        Try again
      </button>
    </div>
  );
}
