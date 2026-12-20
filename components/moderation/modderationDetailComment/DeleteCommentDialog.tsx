import { LoaderCircle, Trash2 } from "lucide-react";

// ============================================================
// DELETE COMMENT CONFIRMATION DIALOG
// ============================================================

export default function DeleteCommentDialog({
  open,
  reason,
  onReasonChange,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  open: boolean;
  reason: string;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  if (!open) return null;

  const isValid = reason.trim().length >= 3;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10164d]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-comment-title"
        className="w-full max-w-[480px] rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-2xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fee2e2] text-[#dc2626]">
          <Trash2 size={23} />
        </div>

        <h2
          id="delete-comment-title"
          className="mt-5 text-xl font-bold text-[#10164d]"
        >
          Delete this comment?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#64748b]">
          This action will soft-delete the reported comment and all its replies.
          The associated reports will also be resolved.
        </p>

        <div className="mt-5">
          <label
            htmlFor="deletion-reason"
            className="mb-2 block text-sm font-semibold text-[#10164d]"
          >
            Reason for deletion
            <span className="ml-1 text-[#dc2626]">*</span>
          </label>

          <textarea
            id="deletion-reason"
            value={reason}
            onChange={(event) => onReasonChange(event.target.value)}
            placeholder="Explain why this comment is being removed..."
            maxLength={2000}
            rows={4}
            disabled={isDeleting}
            className="w-full resize-y rounded-xl border border-[#dce3ef] bg-white px-4 py-3 text-sm text-[#10164d] outline-none transition-colors placeholder:text-[#94a3b8] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10 disabled:bg-[#f8fafc]"
          />

          <div className="mt-1 flex items-center justify-between">
            <p className="text-xs text-[#64748b]">Minimum 3 characters.</p>

            <p className="text-xs text-[#94a3b8]">{reason.length}/2000</p>
          </div>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="rounded-xl border border-[#dce3ef] px-5 py-3 text-sm font-semibold text-[#10164d] transition-colors hover:bg-[#f1f5f9] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={!isValid || isDeleting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Trash2 size={17} />
            )}

            {isDeleting ? "Deleting..." : "Delete comment"}
          </button>
        </div>
      </div>
    </div>
  );
}
