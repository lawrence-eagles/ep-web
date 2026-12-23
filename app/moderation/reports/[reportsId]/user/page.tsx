"use client";

import type { ToastStateUser, ToastTypeUser } from "@/types";

import { useCallback, useEffect, useMemo, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  ArrowLeft,
  Check,
  CircleAlert,
  CircleSlash,
  Loader2,
  Mail,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import Toast from "@/components/moderation/moderationDetailUser/Toast";
import BanConfirmationDialog from "@/components/moderation/moderationDetailUser/BanConfirmationDialog";

import { useFetchModerationDetailUser } from "@/hooks/useFetchModerationDetailUser";
import { useUpdateModerationDetailUser } from "@/hooks/useUpdateModerationDetailUser";
import { useDeleteModerationDetailUser } from "@/hooks/useDeleteModerationDetailUser";

import {
  getReportStatus,
  getErrorMessage,
  getTimeAgo,
  formatReason,
  formatDate,
  getInitials,
} from "@/lib/moderationDetailUser/helper";

// ============================================================
// CONFIGURATION
// ============================================================

const REPORT_QUERY_KEY = "moderation-report";

// ============================================================
// TYPES
// ============================================================

type ReportStatus = "pending" | "in_review" | "resolved" | "dismissed";

// ============================================================
// MAIN PAGE
// ============================================================

export default function UserDetail() {
  // ----------------------------------------------------------
  // ROUTE PARAMETERS
  // ----------------------------------------------------------

  const params = useParams<{
    reportsId: string;
  }>();

  const reportId = params.reportsId;

  const reportQueryKey = useMemo(
    () => [REPORT_QUERY_KEY, reportId] as const,
    [reportId],
  );

  // ----------------------------------------------------------
  // LOCAL STATE
  // ----------------------------------------------------------

  const [toast, setToast] = useState<ToastStateUser | null>(null);

  const [banDialogOpen, setBanDialogOpen] = useState(false);

  const [pendingStatus, setPendingStatus] = useState<ReportStatus | null>(null);

  // ----------------------------------------------------------
  // TOAST HELPERS
  // ----------------------------------------------------------

  const showToast = useCallback((type: ToastTypeUser, message: string) => {
    setToast({
      id: Date.now(),
      type,
      message,
    });
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToast((current) => (current?.id === id ? null : current));
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 4500);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  // ----------------------------------------------------------
  // FETCH REPORT DETAILS
  // ----------------------------------------------------------

  const { data, isLoading, isError, error, refetch, isFetching } =
    useFetchModerationDetailUser(reportQueryKey, reportId);

  const report = data?.report;

  const reportedUser = data?.target?.type === "user" ? data.target.data : null;

  const isReportedUserAvailable =
    Boolean(reportedUser) && data?.targetAvailable === true;

  const reportStatus = report ? getReportStatus(report.status) : null;

  const StatusIcon = reportStatus?.icon;

  const additionalDetails =
    report?.additionalDetails ?? report?.details ?? report?.description ?? null;

  // ----------------------------------------------------------
  // UPDATE REPORT MUTATION
  // ----------------------------------------------------------

  const updateReportMutation = useUpdateModerationDetailUser(
    reportQueryKey,
    reportId,
    setPendingStatus,
    showToast,
  );

  // ----------------------------------------------------------
  // BAN USER MUTATION
  // ----------------------------------------------------------

  const banUserMutation = useDeleteModerationDetailUser(
    reportQueryKey,
    reportedUser,
    showToast,
    setBanDialogOpen,
  );

  // ----------------------------------------------------------
  // ACTION HANDLERS
  // ----------------------------------------------------------

  const handleReportAction = (
    status: "in_review" | "resolved" | "dismissed",
  ) => {
    if (updateReportMutation.isPending || !report || report.status === status) {
      return;
    }

    updateReportMutation.mutate(status);
  };

  const handleBanUser = (reason: string) => {
    if (banUserMutation.isPending || !isReportedUserAvailable) return;

    banUserMutation.mutate(reason);
  };

  // ==========================================================
  // LOADING STATE
  // ==========================================================

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-[#f4f7ff]">
        <ModerationSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          <ModerationHeader />

          <div className="flex flex-1 items-center justify-center px-5">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dceaff] text-[#0866e8]">
                <Loader2 size={28} className="animate-spin" />
              </div>

              <div className="text-center">
                <p className="font-semibold text-[#10164d]">
                  Loading report details
                </p>

                <p className="mt-1 text-sm text-[#77809e]">
                  Please wait while we retrieve the report.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================
  // ERROR STATE
  // ==========================================================

  if (isError || !data) {
    return (
      <div className="flex min-h-screen bg-[#f4f7ff]">
        <ModerationSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          <ModerationHeader />

          <div className="flex flex-1 items-center justify-center p-5">
            <div className="w-full max-w-md rounded-2xl border border-[#e6eaf3] bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <CircleAlert size={28} />
              </div>

              <h1 className="mt-5 text-xl font-bold text-[#10164d]">
                Unable to load report
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#77809e]">
                {getErrorMessage(error)}
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0866e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:opacity-60"
                >
                  {isFetching && <Loader2 size={17} className="animate-spin" />}
                  Try again
                </button>

                <Link
                  href="/moderation/reports"
                  className="flex min-h-11 items-center justify-center rounded-xl border border-[#dfe5f0] px-5 text-sm font-semibold text-[#10164d] transition-colors hover:bg-[#f7f9fd]"
                >
                  Back to Reports
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================
  // MISSING REPORT STATE
  // ==========================================================

  if (!report) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f7ff]">
        <p className="text-sm font-medium text-[#77809e]">
          Report details are unavailable.
        </p>
      </div>
    );
  }

  // ==========================================================
  // MAIN UI
  // ==========================================================

  return (
    <div className="flex min-h-screen bg-[#f4f7ff]">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <ModerationSidebar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="flex min-h-screen min-w-0 flex-1 flex-col">
        {/* HEADER */}

        <ModerationHeader />

        {/* PAGE CONTENT */}

        <div className="flex-1 px-6 pb-10 pt-2 max-sm:px-4 sm:px-8 lg:px-10">
          <div className="mx-auto w-full max-w-[1120px]">
            {/* =================================================
                PAGE TITLE
            ================================================= */}

            <div className="mb-5">
              <Link
                href="/moderation/reports"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0866e8] transition-colors hover:text-[#064fb8]"
              >
                <ArrowLeft size={19} />
                Back to Reports
              </Link>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-[#10164d] sm:text-[38px]">
                  Report Details
                </h1>

                <span className="rounded-lg bg-[#edf3ff] px-3 py-1.5 text-xs font-semibold text-[#0866e8]">
                  User Report
                </span>
              </div>
            </div>

            {/* =================================================
                REPORT STATUS BANNER
            ================================================= */}

            <section
              aria-label="Report status"
              className="mb-6 flex flex-col gap-4 rounded-2xl border border-amber-100 bg-[#fffdf5] p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-100 text-amber-600">
                  <CircleAlert size={31} strokeWidth={2.5} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-[#10164d] sm:text-lg">
                      This report is currently
                    </h2>

                    {reportStatus && (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${reportStatus.className}`}
                      >
                        {StatusIcon && <StatusIcon size={15} />}

                        {reportStatus.label}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-[#596486] sm:text-base">
                    {reportStatus?.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 border-t border-amber-100 pt-3 text-left sm:border-0 sm:pt-0 sm:text-right">
                <p className="text-sm font-medium text-[#596486]">
                  Reported {getTimeAgo(report.createdAt)}
                </p>

                <p className="mt-1 text-sm text-[#596486]">
                  Report ID:{" "}
                  <span className="font-semibold text-[#10164d]">
                    #{report.id.slice(0, 8).toUpperCase()}
                  </span>
                </p>
              </div>
            </section>

            {/* =================================================
                REPORT INFORMATION CARD
            ================================================= */}

            <section className="mb-5 rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 text-xl font-bold tracking-tight text-[#10164d] sm:text-2xl">
                Report Information
              </h2>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-[1fr_0.8fr] md:gap-8">
                {/* REASON AND DETAILS */}

                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-[#10164d] sm:text-base">
                      Reason
                    </h3>

                    <p className="mt-2 text-lg font-medium text-[#10164d]">
                      {formatReason(report.reason)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#10164d] sm:text-base">
                      Additional Details
                    </h3>

                    <p className="mt-2 max-w-[540px] whitespace-pre-wrap text-sm leading-6 text-[#596486] sm:text-base">
                      {additionalDetails?.trim() ||
                        "No additional details were provided for this report."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#10164d]">
                      Report submitted
                    </h3>

                    <p className="mt-1 text-sm text-[#77809e]">
                      {formatDate(report.createdAt)}
                    </p>
                  </div>
                </div>

                {/* REPORT TYPE */}

                <div className="border-t border-[#e6eaf3] pt-6 md:border-t-0 md:border-l md:border-[#dce3f0] md:pl-8 md:pt-2">
                  <h3 className="text-sm font-bold text-[#10164d] sm:text-base">
                    Report Type
                  </h3>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#e4efff] text-[#0866e8]">
                      <User size={34} fill="currentColor" strokeWidth={1.5} />
                    </div>

                    <span className="text-xl font-medium text-[#10164d]">
                      User
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                REPORTED USER CARD
            ================================================= */}

            <section className="mb-7 rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 text-xl font-bold tracking-tight text-[#10164d] sm:text-2xl">
                Reported User
              </h2>

              {isReportedUserAvailable && reportedUser ? (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  {/* USER AVATAR */}

                  <div className="relative flex h-[100px] w-[100px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e6eaf3] bg-[#e7edf8] text-2xl font-bold text-[#0866e8]">
                    {reportedUser.image ? (
                      <Image
                        src={reportedUser.image}
                        alt={reportedUser.name || "Reported user"}
                        fill
                        sizes="100px"
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      getInitials(reportedUser.name)
                    )}
                  </div>

                  {/* USER INFORMATION */}

                  <div className="min-w-0">
                    <h3 className="break-words text-xl font-bold text-[#10164d] sm:text-2xl">
                      {reportedUser.name || "Unknown User"}
                    </h3>

                    <a
                      href={`mailto:${reportedUser.email}`}
                      className="mt-1 inline-flex max-w-full items-center gap-2 break-all text-sm text-[#596486] transition-colors hover:text-[#0866e8] sm:text-base"
                    >
                      <Mail size={17} className="shrink-0" />

                      {reportedUser.email}
                    </a>

                    <p className="mt-2 text-xs text-[#929bb2]">
                      User ID: {reportedUser.id}
                    </p>
                  </div>
                </div>
              ) : (
                /* UNAVAILABLE USER MESSAGE */

                <div className="flex flex-col gap-4 rounded-xl border border-amber-100 bg-[#fffdf5] p-5 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <User size={30} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#10164d]">
                      Reported user unavailable
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#596486]">
                      {data.message ||
                        "The reported user no longer exists or is unavailable. The report information and moderation actions remain available."}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* =================================================
                ACTIONS CARD
            ================================================= */}

            <section className="rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold tracking-tight text-[#10164d] sm:text-2xl">
                  Actions
                </h2>

                {updateReportMutation.isPending && (
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#0866e8]">
                    <Loader2 size={15} className="animate-spin" />
                    Updating report...
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* MARK AS IN REVIEW */}

                <button
                  type="button"
                  onClick={() => handleReportAction("in_review")}
                  disabled={
                    updateReportMutation.isPending ||
                    report.status === "in_review" ||
                    report.status === "resolved" ||
                    report.status === "dismissed"
                  }
                  className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#0866e8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0756c7] disabled:cursor-not-allowed disabled:bg-[#9bbff2] sm:text-base"
                >
                  {pendingStatus === "in_review" ? (
                    <Loader2 size={22} className="animate-spin" />
                  ) : (
                    <Check size={25} />
                  )}

                  {report.status === "in_review"
                    ? "Currently In Review"
                    : "Mark as In Review"}
                </button>

                {/* RESOLVE REPORT */}

                <button
                  type="button"
                  onClick={() => handleReportAction("resolved")}
                  disabled={
                    updateReportMutation.isPending ||
                    report.status === "resolved" ||
                    report.status === "dismissed"
                  }
                  className="flex min-h-14 items-center justify-center gap-3 rounded-xl border border-emerald-500 bg-[#e5f8f1] px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-[#d1f2e6] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
                >
                  {pendingStatus === "resolved" ? (
                    <Loader2 size={22} className="animate-spin" />
                  ) : (
                    <Check size={25} />
                  )}

                  {report.status === "resolved"
                    ? "Report Resolved"
                    : "Resolve Report"}
                </button>

                {/* DISMISS REPORT */}

                <button
                  type="button"
                  onClick={() => handleReportAction("dismissed")}
                  disabled={
                    updateReportMutation.isPending ||
                    report.status === "dismissed" ||
                    report.status === "resolved"
                  }
                  className="flex min-h-13 items-center justify-center gap-3 rounded-xl border border-[#d7dce7] bg-[#fafbfc] px-5 py-3 text-sm font-semibold text-[#10164d] transition-colors hover:bg-[#f0f3f8] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 sm:text-base"
                >
                  {pendingStatus === "dismissed" ? (
                    <Loader2 size={21} className="animate-spin" />
                  ) : (
                    <X size={24} />
                  )}

                  {report.status === "dismissed"
                    ? "Report Dismissed"
                    : "Dismiss Report"}
                </button>

                {/* BAN USER */}

                <button
                  type="button"
                  onClick={() => {
                    if (isReportedUserAvailable) {
                      setBanDialogOpen(true);
                    }
                  }}
                  disabled={
                    banUserMutation.isPending || !isReportedUserAvailable
                  }
                  title={
                    !isReportedUserAvailable
                      ? "Cannot ban this user because their account is unavailable."
                      : "Ban reported user"
                  }
                  className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#dc2626] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 sm:text-base"
                >
                  {banUserMutation.isPending ? (
                    <Loader2 size={23} className="animate-spin" />
                  ) : (
                    <CircleSlash size={25} />
                  )}
                  Ban User
                </button>
              </div>

              {/* RESOLUTION INFORMATION */}

              {(report.status === "resolved" ||
                report.status === "dismissed") && (
                <div className="mt-5 flex gap-3 rounded-xl border border-[#e6eaf3] bg-[#f8faff] p-4">
                  <ShieldCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-[#0866e8]"
                  />

                  <div>
                    <p className="text-sm font-semibold text-[#10164d]">
                      Report has been processed
                    </p>

                    <p className="mt-1 text-sm leading-6 text-[#77809e]">
                      {report.resolutionNotes ||
                        "This report has already received a final moderation decision."}
                    </p>

                    {report.reviewedAt && (
                      <p className="mt-2 text-xs text-[#929bb2]">
                        Reviewed: {formatDate(report.reviewedAt)}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* =================================================
                REPORT METADATA
            ================================================= */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#929bb2]">
              <span>Report ID: {report.id}</span>

              <span>Last updated: {formatDate(report.updatedAt)}</span>
            </div>
          </div>
        </div>
      </main>

      {/* =====================================================
          TOAST NOTIFICATIONS
      ===================================================== */}

      <div
        aria-label="Notifications"
        className="pointer-events-none fixed top-5 right-5 z-[120] flex w-[calc(100%-40px)] max-w-[420px] flex-col gap-3"
      >
        {toast && <Toast toast={toast} onClose={dismissToast} />}
      </div>

      {/* =====================================================
          BAN CONFIRMATION DIALOG
      ===================================================== */}

      {banDialogOpen && isReportedUserAvailable && reportedUser && (
        <BanConfirmationDialog
          user={reportedUser}
          loading={banUserMutation.isPending}
          onClose={() => setBanDialogOpen(false)}
          onConfirm={handleBanUser}
        />
      )}
    </div>
  );
}
