"use client";

import { useEffect, useMemo, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// TYPES
// ============================================================

type ReportStatus = "pending" | "in_review" | "resolved" | "dismissed";

interface Report {
  id: string;
  targetType: string;
  targetId: string;
  status: ReportStatus;
  reason: string;
  details?: string | null;
  description?: string | null;
  additionalDetails?: string | null;
  resolutionNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
  reviewedAt?: string | null;
  resolvedAt?: string | null;
  reporterId?: string | null;
}

interface CommentAuthor {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

interface CommentData {
  id: string;
  content: string;
  parentId?: string | null;
  userId?: string | null;
  postId: string;
  isDeleted?: boolean;
  createdAt?: string;
}

interface PostData {
  id: string;
  title: string;
  slug?: string;
  description?: string | null;
  imageUrl?: string | null;
  url?: string | null;
}

interface CommentTarget {
  type: "comment";
  data: CommentData;
  isReply: boolean;
  author: CommentAuthor | null;
  post: PostData | null;
}

interface ReportDetailsResponse {
  report: Report;
  target: CommentTarget | null;
  targetAvailable: boolean;
  message: string;
}

interface UpdateReportResponse {
  message: string;
  report: Report;
}

interface DeleteCommentResponse {
  success: boolean;
  message: string;
  deletedCommentCount: number;
  resolvedReportCount: number;
}

interface ApiError {
  error?: string;
  message?: string;
}

interface ToastState {
  type: "success" | "error";
  message: string;
}

// ============================================================
// API CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

const REPORT_QUERY_STALE_TIME = 30 * 1000;
const REPORT_QUERY_GC_TIME = 5 * 60 * 1000;

// ============================================================
// API HELPER
// ============================================================

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorData = data as ApiError | null;

    throw new Error(
      errorData?.error ||
        errorData?.message ||
        `Request failed with status ${response.status}`,
    );
  }

  if (data === null) {
    throw new Error("The server returned an invalid response.");
  }

  return data as T;
}

// ============================================================
// FETCH REPORT DETAILS
// ============================================================

async function getModerationReport(
  reportId: string,
  signal?: AbortSignal,
): Promise<ReportDetailsResponse> {
  return apiRequest<ReportDetailsResponse>(
    `/api/v1/moderation/reports/${encodeURIComponent(reportId)}`,
    { signal },
  );
}

// ============================================================
// UPDATE REPORT STATUS
// ============================================================

async function updateModerationReport({
  reportId,
  status,
}: {
  reportId: string;
  status: Exclude<ReportStatus, "pending">;
}): Promise<UpdateReportResponse> {
  return apiRequest<UpdateReportResponse>(
    `/api/v1/moderation/reports/${encodeURIComponent(reportId)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
}

// ============================================================
// DELETE MODERATED COMMENT
// ============================================================

async function deleteModeratedComment({
  commentId,
  reportId,
  reason,
}: {
  commentId: string;
  reportId: string;
  reason: string;
}): Promise<DeleteCommentResponse> {
  return apiRequest<DeleteCommentResponse>(
    `/api/v1/moderation/comments/${encodeURIComponent(commentId)}`,
    {
      method: "DELETE",
      body: JSON.stringify({
        reason,
        reportId,
      }),
    },
  );
}

// ============================================================
// HELPERS
// ============================================================

function formatDate(date?: string | null): string {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
}

function formatRelativeDate(date?: string | null): string {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  const seconds = Math.max(
    0,
    Math.floor((Date.now() - parsedDate.getTime()) / 1000),
  );

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 30) {
    return `${days} ${days === 1 ? "day" : "days"} ago`;
  }

  return parsedDate.toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusLabel(status: ReportStatus): string {
  const labels: Record<ReportStatus, string> = {
    pending: "Pending",
    in_review: "In Review",
    resolved: "Resolved",
    dismissed: "Dismissed",
  };

  return labels[status] ?? status;
}

function getStatusClasses(status: ReportStatus): string {
  const classes: Record<ReportStatus, string> = {
    pending: "bg-[#fff0c2] text-[#b45309]",
    in_review: "bg-[#dceaff] text-[#0866e8]",
    resolved: "bg-[#dcfce7] text-[#15803d]",
    dismissed: "bg-[#f1f3f8] text-[#64748b]",
  };

  return classes[status] ?? "bg-gray-100 text-gray-700";
}

// ============================================================
// STATUS BADGE
// ============================================================

function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold ${getStatusClasses(status)}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================

function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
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

// ============================================================
// LOADING STATE
// ============================================================

function ReportLoading() {
  return (
    <div
      className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle size={42} className="animate-spin text-[#0866e8]" />

      <p className="mt-5 text-base font-semibold text-[#10164d]">
        Loading report details
      </p>

      <p className="mt-2 text-sm text-[#64748b]">
        Please wait while we retrieve the report.
      </p>
    </div>
  );
}

// ============================================================
// ERROR STATE
// ============================================================

function ReportError({
  message,
  onRetry,
  isRetrying,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fee2e2] text-[#dc2626]">
        <AlertCircle size={32} />
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#10164d]">
        Unable to load report
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#64748b]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0866e8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0757c9] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isRetrying ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <RefreshCw size={17} />
        )}
        Try again
      </button>
    </div>
  );
}

// ============================================================
// DELETE COMMENT CONFIRMATION DIALOG
// ============================================================

function DeleteCommentDialog({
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
  // REACT QUERY
  // ----------------------------------------------------------

  const queryClient = useQueryClient();

  // ----------------------------------------------------------
  // LOCAL STATE
  // ----------------------------------------------------------

  const [toast, setToast] = useState<ToastState | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [deletionReason, setDeletionReason] = useState("");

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
    useQuery({
      queryKey: ["moderation", "report", reportId],

      queryFn: ({ signal }) => getModerationReport(reportId, signal),

      enabled: Boolean(reportId),

      staleTime: REPORT_QUERY_STALE_TIME,

      gcTime: REPORT_QUERY_GC_TIME,

      retry: 1,

      refetchOnWindowFocus: true,
    });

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

  const updateReportMutation = useMutation({
    mutationFn: updateModerationReport,

    onSuccess: async (response) => {
      // Update the cached report immediately.
      queryClient.setQueryData<ReportDetailsResponse>(
        ["moderation", "report", reportId],
        (previous) =>
          previous
            ? {
                ...previous,
                report: response.report,
              }
            : previous,
      );

      // Invalidate moderation report queries.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["moderation", "reports"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["moderation", "report", reportId],
        }),
      ]);

      setToast({
        type: "success",
        message: response.message || "Report status updated successfully.",
      });
    },

    onError: (error: Error) => {
      setToast({
        type: "error",
        message: error.message || "Unable to update report status.",
      });
    },
  });

  // ----------------------------------------------------------
  // DELETE COMMENT MUTATION
  // ----------------------------------------------------------

  const deleteCommentMutation = useMutation({
    mutationFn: deleteModeratedComment,

    onSuccess: async (response) => {
      setDeleteDialogOpen(false);

      setDeletionReason("");

      // Update the detail cache immediately.
      queryClient.setQueryData<ReportDetailsResponse>(
        ["moderation", "report", reportId],
        (previous) =>
          previous
            ? {
                ...previous,
                report: {
                  ...previous.report,
                  status: "resolved",
                  resolvedAt: new Date().toISOString(),
                },
                targetAvailable: false,
                target: null,
              }
            : previous,
      );

      // Invalidate all affected moderation caches.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["moderation"],
        }),
      ]);

      setToast({
        type: "success",
        message: `${response.message} ${response.deletedCommentCount} comment(s) removed and ${response.resolvedReportCount} report(s) resolved.`,
      });
    },

    onError: (error: Error) => {
      setToast({
        type: "error",
        message: error.message || "Unable to delete comment.",
      });
    },
  });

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
            <h1 className="text-[38px] leading-tight font-bold tracking-tight text-[#10164d] max-sm:text-[30px]">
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
                        <p className="text-[21px] font-medium capitalize text-[#10164d]">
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
                    onClick={() => setDeleteDialogOpen(true)}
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
        onCancel={() => {
          if (!deleteCommentMutation.isPending) {
            setDeleteDialogOpen(false);
            setDeletionReason("");
          }
        }}
        isDeleting={deleteCommentMutation.isPending}
      />
    </div>
  );
}
