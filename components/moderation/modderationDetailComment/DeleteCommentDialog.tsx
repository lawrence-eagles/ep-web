"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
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
  deletionSucceeded,
  fallbackFocusRef,
}: {
  open: boolean;
  reason: string;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
  deletionSucceeded: boolean;
  fallbackFocusRef: RefObject<HTMLElement | null>;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Keep the latest callback and state without restarting
  // the focus or keyboard effects.
  const onCancelRef = useRef(onCancel);
  const isDeletingRef = useRef(isDeleting);
  const deletionSucceededRef = useRef(deletionSucceeded);
  const fallbackFocusRefRef = useRef(fallbackFocusRef);

  useEffect(() => {
    onCancelRef.current = onCancel;
    isDeletingRef.current = isDeleting;
    deletionSucceededRef.current = deletionSucceeded;
    fallbackFocusRefRef.current = fallbackFocusRef;
  }, [onCancel, isDeleting, deletionSucceeded, fallbackFocusRef]);

  // ============================================================
  // DIALOG OPEN/CLOSE FOCUS MANAGEMENT
  // ============================================================

  useEffect(() => {
    if (!open) return;

    // Store the element that had focus before opening the dialog.
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // Move focus into the dialog only when it opens.
    textareaRef.current?.focus();

    // Restore focus when the dialog closes or unmounts.
    return () => {
      if (deletionSucceededRef.current) {
        // After successful deletion, the opener may have been
        // removed or disabled. Always use the stable page fallback.
        const fallbackElement = fallbackFocusRefRef.current.current;

        if (fallbackElement?.isConnected) {
          fallbackElement.focus();
        }
      } else {
        // On cancellation or Escape, restore the original opener.
        const previousFocus = previousFocusRef.current;

        if (
          previousFocus?.isConnected &&
          !previousFocus.matches(":disabled") &&
          previousFocus.getAttribute("aria-disabled") !== "true"
        ) {
          previousFocus.focus();
        }
      }

      previousFocusRef.current = null;
    };
  }, [open]);

  // ============================================================
  // KEYBOARD FOCUS MANAGEMENT
  // ============================================================

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;

      if (!dialog) return;

      // Prevent closing while deletion is pending.
      if (event.key === "Escape") {
        event.preventDefault();

        if (!isDeletingRef.current) {
          onCancelRef.current();
        }

        return;
      }

      // Keep keyboard focus inside the dialog.
      if (event.key === "Tab") {
        const focusableElements = dialog.querySelectorAll<HTMLElement>(
          [
            "button:not([disabled])",
            "textarea:not([disabled])",
            "input:not([disabled])",
            "select:not([disabled])",
            "a[href]",
            '[tabindex]:not([tabindex="-1"])',
          ].join(","),
        );

        const focusable = Array.from(focusableElements).filter(
          (element) =>
            element.getAttribute("aria-hidden") !== "true" &&
            element.getAttribute("tabindex") !== "-1" &&
            element.getClientRects().length > 0,
        );

        if (focusable.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];
        const activeElement = document.activeElement;

        // Keep focus inside the dialog if it is on the dialog itself
        // or outside its focusable controls.
        if (
          activeElement === dialog ||
          !focusable.includes(activeElement as HTMLElement)
        ) {
          event.preventDefault();

          if (event.shiftKey) {
            lastElement.focus();
          } else {
            firstElement.focus();
          }

          return;
        }

        // Shift + Tab on the first element moves to the last.
        if (event.shiftKey && activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }

        // Tab on the last element moves to the first.
        else if (!event.shiftKey && activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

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
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-comment-title"
        aria-describedby="delete-comment-description"
        tabIndex={-1}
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

        <p
          id="delete-comment-description"
          className="mt-2 text-sm leading-6 text-[#64748b]"
        >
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
            ref={textareaRef}
            id="deletion-reason"
            value={reason}
            onChange={(event) => onReasonChange(event.target.value)}
            placeholder="Explain why this comment is being removed..."
            maxLength={2000}
            rows={4}
            disabled={isDeleting}
            aria-required="true"
            aria-invalid={reason.trim().length > 0 && !isValid}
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
