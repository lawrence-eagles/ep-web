import type { ToastState } from "@/types";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

// ============================================================
// TOAST NOTIFICATION
// ============================================================

export default function Toast({
  toast,
  onClose,
}: {
  toast: ToastState;
  onClose: () => void;
}) {
  const isSuccess = toast.type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className={`fixed top-5 right-5 z-[100] flex w-[calc(100%-40px)] max-w-[420px] items-start gap-3 rounded-xl border bg-white p-4 shadow-xl ${
        isSuccess ? "border-[#bbf7d0]" : "border-[#fecaca]"
      }`}
    >
      <div
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isSuccess
            ? "bg-[#dcfce7] text-[#15803d]"
            : "bg-[#fee2e2] text-[#dc2626]"
        }`}
      >
        {isSuccess ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <p
          className={`text-sm font-semibold ${
            isSuccess ? "text-[#15803d]" : "text-[#dc2626]"
          }`}
        >
          {isSuccess ? "Success" : "Something went wrong"}
        </p>

        <p className="mt-1 text-sm leading-5 text-[#475569]">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded-lg p-1 text-[#64748b] transition-colors hover:bg-[#f1f5f9]"
      >
        <X size={19} />
      </button>
    </div>
  );
}
