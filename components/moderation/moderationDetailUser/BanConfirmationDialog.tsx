import type { ReportedUser } from "@/types";

import { useEffect, useState } from "react";
import { Ban, Loader2, ShieldAlert, X } from "lucide-react";
import Image from "next/image";

import { getInitials } from "@/lib/moderationDetailUser/helper";

// ============================================================
// COMPONENT: BAN CONFIRMATION DIALOG
// ============================================================

export default function BanConfirmationDialog({
  user,
  loading,
  onClose,
  onConfirm,
}: {
  user: ReportedUser;
  loading: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");

  const canSubmit = reason.trim().length >= 3 && !loading;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [loading, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#10164d]/45 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ban-dialog-title"
        aria-describedby="ban-dialog-description"
        className="my-auto w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#edf0f7] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Ban size={23} />
            </div>

            <div>
              <h2
                id="ban-dialog-title"
                className="text-lg font-bold text-[#10164d]"
              >
                Restrict User
              </h2>

              <p className="text-xs text-[#77809e]">
                Confirm moderation action
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#697393] transition-colors hover:bg-gray-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-center gap-3 rounded-xl border border-[#e8ecf5] bg-[#f8faff] p-3">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#dceaff] text-sm font-bold text-[#0866e8]">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Reported user"}
                  fill
                  sizes="48px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                getInitials(user.name)
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#10164d]">
                {user.name || "Unknown user"}
              </p>

              <p className="truncate text-xs text-[#77809e]">{user.email}</p>
            </div>
          </div>

          <div
            id="ban-dialog-description"
            className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
          >
            <ShieldAlert size={21} className="mt-0.5 shrink-0 text-amber-600" />

            <p className="text-sm leading-6 text-amber-900">
              This action will permanently restrict this user from commenting.
              It will not disable their account or remove their existing
              content.
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ban-reason"
              className="block text-sm font-semibold text-[#10164d]"
            >
              Reason for restriction
              <span className="ml-1 text-red-500">*</span>
            </label>

            <textarea
              id="ban-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value.slice(0, 2000))}
              placeholder="Explain why this user is being restricted from commenting..."
              rows={4}
              maxLength={2000}
              required
              disabled={loading}
              className="w-full resize-y rounded-xl border border-[#dfe5f0] bg-white px-4 py-3 text-sm text-[#10164d] outline-none transition-all placeholder:text-[#a1a9bf] focus:border-[#0866e8] focus:ring-4 focus:ring-[#0866e8]/10 disabled:bg-gray-50"
            />

            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[#8a93ac]">Minimum 3 characters.</p>

              <p className="text-xs tabular-nums text-[#8a93ac]">
                {reason.length}/2000
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#edf0f7] bg-[#fafbfe] px-6 py-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="flex min-h-11 items-center justify-center rounded-xl border border-[#dfe5f0] bg-white px-5 text-sm font-semibold text-[#10164d] transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!canSubmit}
            onClick={() => onConfirm(reason.trim())}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Restricting...
              </>
            ) : (
              <>
                <Ban size={17} />
                Confirm Restriction
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
