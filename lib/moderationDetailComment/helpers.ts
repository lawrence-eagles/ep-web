import type { ReportDetailsResponse, ReportStatus } from "@/types";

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

// ============================================================
// API CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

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

export async function getModerationReport(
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

export async function updateModerationReport({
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

export async function deleteModeratedComment({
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

export function formatDate(date?: string | null): string {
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

export function formatRelativeDate(date?: string | null): string {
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

export function getStatusLabel(status: ReportStatus): string {
  const labels: Record<ReportStatus, string> = {
    pending: "Pending",
    in_review: "In Review",
    resolved: "Resolved",
    dismissed: "Dismissed",
  };

  return labels[status] ?? status;
}

export function getStatusClasses(status: ReportStatus): string {
  const classes: Record<ReportStatus, string> = {
    pending: "bg-[#fff0c2] text-[#b45309]",
    in_review: "bg-[#dceaff] text-[#0866e8]",
    resolved: "bg-[#dcfce7] text-[#15803d]",
    dismissed: "bg-[#f1f3f8] text-[#64748b]",
  };

  return classes[status] ?? "bg-gray-100 text-gray-700";
}
