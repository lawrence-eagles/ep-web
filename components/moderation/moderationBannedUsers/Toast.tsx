import type { ToastStateBannedUsers } from "@/types";

import { CheckCircle2, X, XCircle } from "lucide-react";

// ============================================================
// TOAST COMPONENT
// ============================================================

export default function Toast({
  toast,
  onClose,
}: {
  toast: ToastStateBannedUsers;
  onClose: (id: number) => void;
}) {
  const isSuccess = toast.type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className="pointer-events-auto flex w-full max-w-[390px] items-start gap-3 rounded-xl border border-[#e6eaf3] bg-white p-4 shadow-[0_10px_35px_rgba(16,22,77,0.13)] animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isSuccess
            ? "bg-[#e8f8ef] text-[#159653]"
            : "bg-[#fff0f0] text-[#dc2626]"
        }`}
      >
        {isSuccess ? <CheckCircle2 size={21} /> : <XCircle size={21} />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#10164d]">
          {isSuccess ? "Success" : "Something went wrong"}
        </p>

        <p className="mt-1 text-sm leading-5 text-[#667085]">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={() => onClose(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-md p-1 text-[#98a2b3] transition-colors hover:bg-[#f2f4f7] hover:text-[#10164d]"
      >
        <X size={17} />
      </button>
    </div>
  );
}
