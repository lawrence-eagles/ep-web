import { BannedUser } from "@/types";
import { useEffect, useRef } from "react";

import { LoaderCircle, ShieldCheck, X } from "lucide-react";

import UserAvatar from "@/components/moderation/moderationBannedUsers/UserAvatar";

// ============================================================
// UNBAN CONFIRMATION DIALOG
// ============================================================

export default function UnbanConfirmationDialog({
  user,
  reason,
  setReason,
  onCancel,
  onConfirm,
  isPending,
}: {
  user: BannedUser;
  reason: string;
  setReason: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  isPending: boolean;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const trimmedReason = reason.trim();

  const reasonValid = trimmedReason.length >= 3 && trimmedReason.length <= 2000;

  useEffect(() => {
    textareaRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPending, onCancel]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
      "button:not([disabled]), textarea:not([disabled])",
    );

    if (!elements?.length) return;

    const first = elements[0];
    const last = elements[elements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10164d]/45 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="unban-dialog-title"
        aria-describedby="unban-dialog-description"
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-[0_25px_80px_rgba(16,22,77,0.2)]"
      >
        <div className="flex items-start justify-between border-b border-[#edf0f5] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf2ff] text-[#0866e8]">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2
                id="unban-dialog-title"
                className="text-lg font-bold text-[#10164d]"
              >
                Unban user
              </h2>

              <p className="mt-0.5 text-sm text-[#7b83a0]">
                Remove comment restrictions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#7b83a0] transition-colors hover:bg-[#f3f5f9] disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div
            id="unban-dialog-description"
            className="rounded-xl border border-[#e6eaf3] bg-[#f8faff] p-4"
          >
            <div className="flex items-center gap-3">
              <UserAvatar name={user.name} image={user.image} />

              <div className="min-w-0">
                <p className="truncate font-semibold text-[#10164d]">
                  {user.name}
                </p>

                <p className="truncate text-sm text-[#737d9e]">{user.email}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#515b7b]">
              Are you sure you want to remove this user&apos;s comment
              restriction? They will regain permission to participate in comment
              sections.
            </p>
          </div>

          <div>
            <label
              htmlFor="unban-reason"
              className="mb-2 block text-sm font-semibold text-[#10164d]"
            >
              Reason for unbanning
              <span className="ml-1 text-[#dc2626]">*</span>
            </label>

            <textarea
              ref={textareaRef}
              id="unban-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this user's comment restriction is being removed..."
              rows={4}
              maxLength={2000}
              disabled={isPending}
              className="w-full resize-y rounded-xl border border-[#dfe4ef] bg-white px-4 py-3 text-sm leading-6 text-[#10164d] outline-none transition-all placeholder:text-[#a0a6bc] focus:border-[#0866e8] focus:ring-3 focus:ring-[#0866e8]/10 disabled:bg-[#f7f8fa]"
            />

            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-xs text-[#8991a8]">
                Minimum 3 characters. Maximum 2,000.
              </p>

              <span className="shrink-0 text-xs tabular-nums text-[#8991a8]">
                {reason.length}/2000
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#edf0f5] bg-[#fafbfe] px-6 py-4 max-sm:flex-col-reverse">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="flex min-h-11 items-center justify-center rounded-xl border border-[#dce2ed] bg-white px-5 text-sm font-semibold text-[#344054] transition-colors hover:bg-[#f3f5f9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={!reasonValid || isPending}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0866e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Unbanning...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Confirm unban
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
