import { AlertCircle, LoaderCircle, RefreshCw } from "lucide-react";

// ============================================================
// ERROR STATE
// ============================================================

export default function ReportError({
  message,
  onRetry,
  isRetrying,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fee2e2] text-[#dc2626]">
        <AlertCircle size={32} />
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#10164d]">
        Unable to load report
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#64748b]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0866e8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0757c9] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isRetrying ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <RefreshCw size={17} />
        )}
        Try again
      </button>
    </div>
  );
}
