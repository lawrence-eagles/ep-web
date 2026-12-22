import type { ToastStateUser } from "@/types";
import { CheckCircle2, CircleAlert, X } from "lucide-react";

// ============================================================
// COMPONENT: TOAST
// ============================================================

export default function Toast({
  toast,
  onClose,
}: {
  toast: ToastStateUser;
  onClose: (id: number) => void;
}) {
  const isSuccess = toast.type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className={`pointer-events-auto flex w-full max-w-[420px] items-start gap-3 rounded-xl border bg-white p-4 shadow-xl animate-in slide-in-from-top-3 fade-in duration-200 ${
        isSuccess ? "border-emerald-200" : "border-red-200"
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isSuccess
            ? "bg-emerald-100 text-emerald-600"
            : "bg-red-100 text-red-600"
        }`}
      >
        {isSuccess ? <CheckCircle2 size={20} /> : <CircleAlert size={20} />}
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <p
          className={`text-sm font-semibold ${
            isSuccess ? "text-emerald-800" : "text-red-800"
          }`}
        >
          {isSuccess ? "Success" : "Action failed"}
        </p>

        <p className="mt-1 text-sm leading-5 text-[#515b7e]">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={() => onClose(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
      >
        <X size={17} />
      </button>
    </div>
  );
}
