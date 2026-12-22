import type { ModerationReportUser, ReportDetailsResponseUser } from "@/types";
import { CheckCircle2, CircleAlert, Clock, XCircle } from "lucide-react";
import {
  differenceInSeconds,
  differenceInMinutes,
  differenceInHours,
  differenceInDays,
  differenceInMonths,
  format,
} from "date-fns";

interface ReportUpdateResponse {
  message: string;
  report: ModerationReportUser;
}

interface BanResponse {
  message: string;
  ban: {
    userId: string;
    bannedBy: string | null;
    reason: string;
    bannedAt: string | Date;
    expiresAt: string | Date | null;
  };
}

interface ApiError {
  error?: string;
  message?: string;
}

// ============================================================
// CONFIGURATION
// ============================================================

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

// ============================================================
// API HELPERS
// ============================================================

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = data as ApiError | null;

    throw new Error(
      error?.error || error?.message || `Request failed (${response.status})`,
    );
  }

  return data as T;
}

// ============================================================
// API FUNCTIONS
// ============================================================

export async function getModerationReport(
  reportId: string,
): Promise<ReportDetailsResponseUser> {
  return apiRequest<ReportDetailsResponseUser>(
    `/api/v1/moderation/reports/${encodeURIComponent(reportId)}`,
  );
}

export async function updateModerationReport(
  reportId: string,
  status: "in_review" | "resolved" | "dismissed",
): Promise<ReportUpdateResponse> {
  return apiRequest<ReportUpdateResponse>(
    `/api/v1/moderation/reports/${encodeURIComponent(reportId)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
}

export async function banReportedUser(
  userId: string,
  reason: string,
): Promise<BanResponse> {
  return apiRequest<BanResponse>(
    `/api/v1/moderation/users/${encodeURIComponent(userId)}/ban`,
    {
      method: "POST",
      body: JSON.stringify({
        reason,
      }),
    },
  );
}

// ============================================================
// HELPERS
// ============================================================

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export function formatDate(date?: string | Date | null): string {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  // Handle invalid dates.
  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return format(parsedDate, "MMM d, yyyy, h:mm a");
}

export function getTimeAgo(date?: string | Date | null): string {
  if (!date) return "Time unavailable";

  const parsedDate = new Date(date);

  // Handle invalid dates.
  if (Number.isNaN(parsedDate.getTime())) {
    return "Time unavailable";
  }

  // Prevent future dates from producing negative relative times.
  const now = new Date();

  const seconds = Math.max(0, differenceInSeconds(now, parsedDate));

  if (seconds < 60) return "Just now";

  const minutes = differenceInMinutes(now, parsedDate);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = differenceInHours(now, parsedDate);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = differenceInDays(now, parsedDate);

  if (days < 30) {
    return `${days}d ago`;
  }

  const months = differenceInMonths(now, parsedDate);

  if (months < 1) {
    return `${days}d ago`;
  }

  if (months < 12) {
    return `${months}mo ago`;
  }

  const years = Math.floor(months / 12);

  return `${years}y ago`;
}

export function formatReason(reason: string): string {
  const reasonLabels: Record<string, string> = {
    spam: "Spam",
    harassment: "Harassment",
    hate_speech: "Hate Speech",
    inappropriate_content: "Inappropriate Content",
    violence: "Violence",
    misinformation: "Misinformation",
    impersonation: "Impersonation",
    other: "Other",
  };

  return (
    reasonLabels[reason.toLowerCase()] ??
    reason
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

export function getReportStatus(status: string) {
  switch (status) {
    case "in_review":
      return {
        label: "In Review",
        description: "A moderator is currently reviewing this report.",
        className: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
        icon: Clock,
      };

    case "resolved":
      return {
        label: "Resolved",
        description: "This report has been resolved.",
        className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
        icon: CheckCircle2,
      };

    case "dismissed":
      return {
        label: "Dismissed",
        description: "This report has been dismissed.",
        className: "bg-gray-100 text-gray-600 ring-1 ring-gray-200",
        icon: XCircle,
      };

    default:
      return {
        label: "Pending",
        description: "Awaiting moderator review.",
        className: "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
        icon: CircleAlert,
      };
  }
}

export function getInitials(name?: string | null): string {
  if (!name?.trim()) return "U";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}
