import { RefreshCw, WifiOff } from "lucide-react";

// ============================================================
// COMPONENT: ERROR STATE
// ============================================================

export default function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fee6e8] text-[#dc3545]">
        <WifiOff size={27} />
      </div>

      <h3 className="text-base font-semibold text-[#10164d]">
        Unable to load subscribers
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#777f91]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0866e8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0755c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8]"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}
