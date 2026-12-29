import { CircleAlert, RefreshCw } from "lucide-react";

// ============================================================
// ERROR STATE
// ============================================================

export default function SubscriberError({
  message,
  onRetry,
  isRetrying,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 py-12 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fff0f0]">
        <CircleAlert size={30} className="text-[#dc2626]" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-[#10164d]">
        Unable to load subscriber
      </h2>

      <p className="mt-2 max-w-md text-[14px] leading-6 text-[#64708d]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0866e8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw size={17} className={isRetrying ? "animate-spin" : ""} />

        {isRetrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
