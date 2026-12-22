"use client";

import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import type { ToastState, ReportStatus } from "@/types";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import StatusBadge from "@/components/moderation/modderationDetailComment/StatusBadge";
import Toast from "@/components/moderation/modderationDetailComment/Toast";
import ReportLoading from "@/components/moderation/modderationDetailComment/ReportLoading";
import ReportError from "@/components/moderation/modderationDetailComment/ReportError";
import DeleteCommentDialog from "@/components/moderation/modderationDetailComment/DeleteCommentDialog";

import { useFetchModerationDetailComment } from "@/hooks/useFetchModerationDetailComment";
import { useUpdateModerationDetailComment } from "@/hooks/useUpdateModerationDetailComment";
import { useDeleteModerationDetailComment } from "@/hooks/useDeleteModerationDetailComment";

import {
  formatDate,
  formatRelativeDate,
} from "@/lib/moderationDetailComment/helpers";

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function CommentDetail() {
  // ----------------------------------------------------------
  // ROUTE PARAMETERS
  // ----------------------------------------------------------

  const params = useParams<{ reportsId: string }>();

  const reportId = Array.isArray(params.reportsId)
    ? params.reportsId[0]
    : params.reportsId;

  // ----------------------------------------------------------
  // LOCAL STATE
  // ----------------------------------------------------------

  const [toast, setToast] = useState<ToastState | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [deletionReason, setDeletionReason] = useState("");

  const [deletionSucceeded, setDeletionSucceeded] = useState(false);

  // Keep the current dialog state available to the wrapped setter.
  const deleteDialogOpenRef = useRef(false);

  // Stable page-level focus destination after successful deletion.
  const pageHeadingRef = useRef<HTMLHeadingElement>(null);

  // ----------------------------------------------------------
  // TOAST AUTO DISMISS
  // ----------------------------------------------------------

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // ----------------------------------------------------------
  // FETCH REPORT DETAILS
  // ----------------------------------------------------------

  const { data, isPending, isError, error, isFetching, isRefetching, refetch } =
    useFetchModerationDetailComment(reportId);

  // ----------------------------------------------------------
  // REPORT DATA
  // ----------------------------------------------------------

  const report = data?.report;

  const target = data?.target;

  const comment = target?.data;

  const author = target?.author;

  const post = target?.post;

  // ----------------------------------------------------------
  // ADDITIONAL REPORT DETAILS
  // ----------------------------------------------------------

  const additionalDetails = useMemo(() => {
    return (
      report?.additionalDetails ||
      report?.details ||
      report?.description ||
      "No additional details were provided by the reporter."
    );
  }, [report?.additionalDetails, report?.details, report?.description]);

  // ----------------------------------------------------------
  // UPDATE REPORT STATUS MUTATION
  // ----------------------------------------------------------

  const updateReportMutation = useUpdateModerationDetailComment(
    reportId,
    setToast,
  );

  // ----------------------------------------------------------
  // DELETE COMMENT MUTATION DIALOG SETTER
  // ----------------------------------------------------------

  /*
   * The delete mutation hook receives this wrapped setter instead
   * of the raw setDeleteDialogOpen function.
   *
   * When the hook requests a successful close, mark deletion as
   * successful first. The dialog remains mounted until the success
   * state has been committed.
   *
   * This gives DeleteCommentDialog time to receive the updated
   * deletionSucceeded prop before its focus-restoration cleanup runs.
   */

  const handleMutationDialogOpenChange: Dispatch<SetStateAction<boolean>> =
    useCallback((nextOpen) => {
      const resolvedOpen =
        typeof nextOpen === "function"
          ? nextOpen(deleteDialogOpenRef.current)
          : nextOpen;

      deleteDialogOpenRef.current = resolvedOpen;

      if (!resolvedOpen) {
        setDeletionSucceeded(true);
        return;
      }

      setDeleteDialogOpen(true);
    }, []);

  // ----------------------------------------------------------
  // DELETE COMMENT MUTATION
  // ----------------------------------------------------------

  const deleteCommentMutation = useDeleteModerationDetailComment(
    reportId,
    setToast,
    handleMutationDialogOpenChange,
    setDeletionReason,
  );

  // ----------------------------------------------------------
  // DELETE COMMENT DIALOG STATE HANDLERS
  // ----------------------------------------------------------

  const handleOpenDeleteDialog = useCallback(() => {
    setDeletionSucceeded(false);
    setDeletionReason("");

    deleteDialogOpenRef.current = true;
    setDeleteDialogOpen(true);
  }, []);

  const handleCancelDeleteDialog = useCallback(() => {
    if (deleteCommentMutation.isPending) return;

    deleteDialogOpenRef.current = false;
    setDeleteDialogOpen(false);
    setDeletionReason("");
    setDeletionSucceeded(false);
  }, [deleteCommentMutation.isPending]);

  // ----------------------------------------------------------
  // CLOSE DIALOG AFTER SUCCESSFUL DELETION
  // ----------------------------------------------------------

  useEffect(() => {
    if (!deletionSucceeded) {
      return;
    }

    /*
     * Close immediately after successful deletion has been
     * committed to React state.
     *
     * Do not wait for deleteCommentMutation.isPending to become
     * false. The mutation may still be awaiting query invalidation
     * or a background refetch.
     *
     * The dialog has already received deletionSucceeded=true
     * in the preceding render, preserving its focus-restoration
     * behavior before it is closed.
     */

    deleteDialogOpenRef.current = false;
    setDeleteDialogOpen(false);
  }, [deletionSucceeded]);

  // ----------------------------------------------------------
  // UPDATE REPORT HANDLER
  // ----------------------------------------------------------

  const handleUpdateStatus = (status: Exclude<ReportStatus, "pending">) => {
    if (!reportId || !report) return;

    if (report.status === status) return;

    if (updateReportMutation.isPending || deleteCommentMutation.isPending) {
      return;
    }

    updateReportMutation.mutate({
      reportId,
      status,
    });
  };

  // ----------------------------------------------------------
  // DELETE COMMENT HANDLER
  // ----------------------------------------------------------

  const handleDeleteComment = () => {
    if (!reportId || !comment?.id || !report) return;

    const reason = deletionReason.trim();

    if (reason.length < 3 || reason.length > 2000) {
      setToast({
        type: "error",
        message:
          "Please provide a deletion reason between 3 and 2000 characters.",
      });

      return;
    }

    if (deleteCommentMutation.isPending || updateReportMutation.isPending) {
      return;
    }

    deleteCommentMutation.mutate({
      commentId: comment.id,
      reportId,
      reason,
    });
  };

  // ----------------------------------------------------------
  // GLOBAL ACTION LOADING STATE
  // ----------------------------------------------------------

  const isActionPending =
    updateReportMutation.isPending || deleteCommentMutation.isPending;

  // ----------------------------------------------------------
  // INVALID REPORT ID
  // ----------------------------------------------------------

  if (!reportId) {
    return (
      <div className="flex min-h-screen bg-[#f4f7ff]">
        <ModerationSidebar />

        <main className="min-w-0 flex-1 p-6">
          <ModerationHeader />

          <ReportError
            message="A valid report ID was not provided."
            onRetry={() => {}}
            isRetrying={false}
          />
        </main>
      </div>
    );
  }

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f4f7ff]">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <div className="md:sticky md:top-0 md:h-screen md:shrink-0">
        <ModerationSidebar />
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="min-w-0 flex-1 px-7 pb-10 max-md:px-4">
        {/* HEADER */}

        <ModerationHeader />

        <div className="mx-auto w-full max-w-[1200px]">
          {/* BACK BUTTON */}

          <Link
            href="/moderation/reports"
            className="inline-flex items-center gap-3 text-[16px] font-medium text-[#0866e8] transition-colors hover:text-[#0757c9]"
          >
            <ArrowLeft size={23} />
            Back to Reports
          </Link>

          {/* PAGE TITLE */}

          <div className="mb-5 mt-4 flex flex-wrap items-center justify-between gap-3">
            <h1
              ref={pageHeadingRef}
              tabIndex={-1}
              className="text-[38px] leading-tight font-bold tracking-tight text-[#10164d] outline-none max-sm:text-[30px]"
            >
              Report Details
            </h1>

            {report && (
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                aria-label="Refresh report"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6eaf3] bg-white text-[#64748b] transition-colors hover:bg-[#edf3ff] hover:text-[#0866e8] disabled:opacity-50"
              >
                <RefreshCw
                  size={18}
                  className={isFetching ? "animate-spin" : ""}
                />
              </button>
            )}
          </div>

          {/* =================================================
              LOADING STATE
          ================================================= */}

          {isPending && <ReportLoading />}

          {/* =================================================
              ERROR STATE
          ================================================= */}

          {isError && (
            <ReportError
              message={
                error instanceof Error
                  ? error.message
                  : "An unexpected error occurred."
              }
              onRetry={() => refetch()}
              isRetrying={isRefetching}
            />
          )}

          {/* =================================================
              REPORT CONTENT
          ================================================= */}

          {!isPending && !isError && report && (
            <div className="space-y-5">
              {/* =============================================
                  REPORT STATUS CARD
              ============================================= */}

              <section
                aria-label="Report status"
                className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#e8eaf0] bg-[#fffefa] px-6 py-6 shadow-[0_2px_10px_rgba(16,22,77,0.025)] max-sm:px-4"
              >
                <div className="flex min-w-0 items-center gap-5">
                  <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full border-2 border-[#f59e0b] bg-[#fff0c2] text-[#d97706]">
                    {report.status === "resolved" ? (
                      <CheckCircle2 size={34} />
                    ) : report.status === "dismissed" ? (
                      <X size={35} />
                    ) : report.status === "in_review" ? (
                      <Clock3 size={34} />
                    ) : (
                      <AlertCircle size={37} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-[#10164d]">
                        This report is currently
                      </h2>

                      <StatusBadge status={report.status} />
                    </div>

                    <p className="mt-1 text-[15px] text-[#475569]">
                      {report.status === "pending"
                        ? "Awaiting moderator review."
                        : report.status === "in_review"
                          ? "A moderator is currently reviewing this report."
                          : report.status === "resolved"
                            ? "This report has been resolved."
                            : "This report has been dismissed."}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-sm font-medium text-[#334155]">
                    Reported {formatRelativeDate(report.createdAt)}
                  </p>

                  <p className="mt-1 text-sm text-[#475569]">
                    Report ID: #{report.id}
                  </p>
                </div>
              </section>

              {/* =============================================
                  REPORT INFORMATION CARD
              ============================================= */}

              <section className="rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-[0_2px_10px_rgba(16,22,77,0.025)] max-sm:p-4">
                <h2 className="mb-5 text-[25px] font-bold tracking-tight text-[#10164d] max-sm:text-xl">
                  Report Information
                </h2>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-[1fr_320px]">
                  {/* REASON AND DETAILS */}

                  <div className="min-w-0 space-y-5">
                    <div>
                      <h3 className="text-[17px] font-bold text-[#10164d]">
                        Reason
                      </h3>

                      <p className="mt-1 text-[21px] text-[#10164d]">
                        {report.reason || "Not specified"}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-[17px] font-bold text-[#10164d]">
                        Additional Details
                      </h3>

                      <p className="mt-1 max-w-[600px] text-[17px] leading-7 whitespace-pre-wrap text-[#475569]">
                        {additionalDetails}
                      </p>
                    </div>
                  </div>

                  {/* REPORT TYPE */}

                  <div className="border-t border-[#dce3ef] pt-5 md:border-t-0 md:border-l md:pl-8 md:pt-3">
                    <h3 className="text-[17px] font-bold text-[#10164d]">
                      Report Type
                    </h3>

                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex h-[54px] w-[54px] items-center justify-center rounded-xl bg-[#eaf2ff] text-[#0866e8]">
                        <MessageCircle size={28} />
                      </div>

                      <div>
                        <p className="text-[21px] font-medium text-[#10164d] capitalize">
                          {report.targetType}
                        </p>

                        <p className="mt-1 text-xs text-[#64748b]">
                          {target?.isReply ? "Reply" : "Reported content"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#edf0f5] pt-4">
                  <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#64748b]">
                    <p>
                      <span className="font-semibold text-[#334155]">
                        Submitted:
                      </span>{" "}
                      {formatDate(report.createdAt)}
                    </p>

                    {report.reviewedAt && (
                      <p>
                        <span className="font-semibold text-[#334155]">
                          Reviewed:
                        </span>{" "}
                        {formatDate(report.reviewedAt)}
                      </p>
                    )}

                    {report.resolvedAt && (
                      <p>
                        <span className="font-semibold text-[#334155]">
                          Resolved:
                        </span>{" "}
                        {formatDate(report.resolvedAt)}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* =============================================
                  REPORTED COMMENT CARD
              ============================================= */}

              <section className="rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-[0_2px_10px_rgba(16,22,77,0.025)] max-sm:p-4">
                <h2 className="mb-5 text-[25px] font-bold tracking-tight text-[#10164d] max-sm:text-xl">
                  Reported Comment
                </h2>

                {!data.targetAvailable || !target || !comment ? (
                  <div className="flex items-start gap-4 rounded-xl border border-[#fed7aa] bg-[#fff7ed] p-5">
                    <AlertCircle
                      size={25}
                      className="mt-0.5 shrink-0 text-[#ea580c]"
                    />

                    <div>
                      <h3 className="font-semibold text-[#9a3412]">
                        Reported comment unavailable
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#9a3412]">
                        {data.message ||
                          "The reported comment or reply no longer exists."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_330px]">
                    {/* COMMENT CONTENT */}

                    <div className="min-w-0">
                      {/* AUTHOR */}

                      <div className="flex items-center gap-4">
                        <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e2e8f0] bg-[#f1f5f9]">
                          {author?.image ? (
                            <Image
                              src={author.image}
                              alt={author.name || "Comment author"}
                              fill
                              unoptimized
                              sizes="68px"
                              className="object-cover"
                            />
                          ) : (
                            <UserRound size={42} className="text-[#94a3b8]" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-[20px] font-bold text-[#10164d]">
                            {author?.name || "Unknown User"}
                          </h3>

                          <p className="mt-1 text-sm text-[#64748b]">
                            {comment.createdAt
                              ? formatRelativeDate(comment.createdAt)
                              : "Date unavailable"}
                          </p>

                          {author?.email && (
                            <p className="mt-1 truncate text-xs text-[#94a3b8]">
                              {author.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* COMMENT BODY */}

                      <div className="mt-4 rounded-2xl bg-[#f1f4f9] px-5 py-5">
                        {comment.isDeleted ? (
                          <div className="flex items-center gap-2 text-sm font-medium text-[#64748b]">
                            <Trash2 size={17} />
                            This comment has already been deleted.
                          </div>
                        ) : (
                          <p className="text-[16px] leading-7 whitespace-pre-wrap break-words text-[#10164d]">
                            {comment.content}
                          </p>
                        )}
                      </div>

                      {target.isReply && (
                        <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#edf3ff] px-3 py-2 text-xs font-semibold text-[#0866e8]">
                          <MessageCircle size={14} />
                          Reply to another comment
                        </span>
                      )}
                    </div>

                    {/* RELATED POST */}

                    <div className="border-t border-[#dce3ef] pt-5 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-1">
                      <h3 className="mb-4 text-[17px] font-bold text-[#10164d]">
                        Related Post
                      </h3>

                      {post ? (
                        <div className="flex gap-4">
                          {/* POST IMAGE */}

                          <div className="relative h-[108px] w-[120px] shrink-0 overflow-hidden rounded-xl bg-[#eaf2ff]">
                            {post.imageUrl ? (
                              <Image
                                src={post.imageUrl}
                                alt={post.title || "Related post"}
                                fill
                                unoptimized
                                sizes="120px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#0866e8]">
                                <FileText size={35} />
                              </div>
                            )}
                          </div>

                          {/* POST DETAILS */}

                          <div className="min-w-0">
                            <h4 className="line-clamp-3 text-[15px] leading-6 font-semibold text-[#10164d]">
                              {post.title || "Untitled post"}
                            </h4>

                            {post.description && (
                              <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#64748b]">
                                {post.description}
                              </p>
                            )}

                            {post.url && (
                              <a
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0866e8] hover:underline"
                              >
                                View original post
                                <ExternalLink size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-[#64748b]">
                          The associated post is unavailable.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </section>

              {/* =============================================
                  RESOLUTION NOTES
              ============================================= */}

              {report.resolutionNotes && (
                <section className="rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-[0_2px_10px_rgba(16,22,77,0.025)] max-sm:p-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={23} className="text-[#0866e8]" />

                    <h2 className="text-xl font-bold text-[#10164d]">
                      Resolution Notes
                    </h2>
                  </div>

                  <p className="mt-3 text-sm leading-7 whitespace-pre-wrap text-[#475569]">
                    {report.resolutionNotes}
                  </p>
                </section>
              )}

              {/* =============================================
                  ACTIONS CARD
              ============================================= */}

              <section className="rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-[0_2px_10px_rgba(16,22,77,0.025)] max-sm:p-4">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-[25px] font-bold tracking-tight text-[#10164d] max-sm:text-xl">
                    Actions
                  </h2>

                  {isActionPending && (
                    <span className="flex items-center gap-2 text-xs font-medium text-[#64748b]">
                      <LoaderCircle size={16} className="animate-spin" />
                      Processing...
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* MARK AS IN REVIEW */}

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus("in_review")}
                    disabled={
                      isActionPending ||
                      report.status === "in_review" ||
                      report.status === "resolved" ||
                      report.status === "dismissed"
                    }
                    className="flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-[#0866e8] px-4 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#0757c9] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {updateReportMutation.isPending &&
                    updateReportMutation.variables?.status === "in_review" ? (
                      <LoaderCircle size={22} className="animate-spin" />
                    ) : (
                      <Check size={25} />
                    )}
                    Mark as In Review
                  </button>

                  {/* RESOLVE REPORT */}

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus("resolved")}
                    disabled={
                      isActionPending ||
                      report.status === "resolved" ||
                      report.status === "dismissed"
                    }
                    className="flex min-h-[54px] items-center justify-center gap-3 rounded-xl border border-[#16a879] bg-[#e5f8f1] px-4 py-3 text-[16px] font-semibold text-[#07865f] transition-colors hover:bg-[#d2f3e7] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {updateReportMutation.isPending &&
                    updateReportMutation.variables?.status === "resolved" ? (
                      <LoaderCircle size={22} className="animate-spin" />
                    ) : (
                      <Check size={25} />
                    )}
                    Resolve Report
                  </button>

                  {/* DISMISS REPORT */}

                  <button
                    type="button"
                    onClick={() => handleUpdateStatus("dismissed")}
                    disabled={
                      isActionPending ||
                      report.status === "dismissed" ||
                      report.status === "resolved"
                    }
                    className="col-span-1 flex min-h-[54px] items-center justify-center gap-3 rounded-xl border border-[#d1d5db] bg-white px-4 py-3 text-[16px] font-semibold text-[#10164d] transition-colors hover:bg-[#f1f5f9] disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-2"
                  >
                    {updateReportMutation.isPending &&
                    updateReportMutation.variables?.status === "dismissed" ? (
                      <LoaderCircle size={22} className="animate-spin" />
                    ) : (
                      <X size={25} className="text-[#475569]" />
                    )}
                    Dismiss Report
                  </button>

                  {/* DELETE COMMENT */}

                  <button
                    type="button"
                    onClick={handleOpenDeleteDialog}
                    disabled={
                      isActionPending ||
                      !data.targetAvailable ||
                      !comment ||
                      Boolean(comment.isDeleted)
                    }
                    className="col-span-1 flex min-h-[56px] items-center justify-center gap-3 rounded-xl bg-[#dc2626] px-4 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-2"
                  >
                    {deleteCommentMutation.isPending ? (
                      <LoaderCircle size={22} className="animate-spin" />
                    ) : (
                      <Trash2 size={23} />
                    )}
                    Delete Comment
                  </button>
                </div>

                {/* ACTION INFORMATION */}

                {report.status === "resolved" && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f0fdf4] p-3 text-sm text-[#15803d]">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    This report has already been resolved.
                  </div>
                )}

                {report.status === "dismissed" && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f8fafc] p-3 text-sm text-[#64748b]">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    This report has been dismissed.
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>

      {/* =====================================================
          TOAST
      ===================================================== */}

      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      {/* =====================================================
          DELETE COMMENT DIALOG
      ===================================================== */}

      <DeleteCommentDialog
        open={deleteDialogOpen}
        reason={deletionReason}
        onReasonChange={setDeletionReason}
        onConfirm={handleDeleteComment}
        onCancel={handleCancelDeleteDialog}
        isDeleting={deleteCommentMutation.isPending}
        deletionSucceeded={deletionSucceeded}
        fallbackFocusRef={pageHeadingRef}
      />
    </div>
  );
}
