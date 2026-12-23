import type { BannedUsersResponse } from "@/types";

// ============================================================
// CONFIGURATION
// ============================================================

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

const PAGE_SIZE = 20;

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

// ============================================================
// API HELPERS
// ============================================================

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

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
    const errorData = data as ApiErrorResponse | null;

    throw new ApiError(
      errorData?.error ||
        errorData?.message ||
        "Something went wrong. Please try again.",
      response.status,
    );
  }

  return data as T;
}

// ============================================================
// FETCH BANNED USERS
// ============================================================

export async function fetchBannedUsers({
  search,
  cursor,
  signal,
}: {
  search: string;
  cursor: string | null;
  signal: AbortSignal;
}): Promise<BannedUsersResponse> {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
  });

  if (search) {
    params.set("search", search);
  }

  if (cursor) {
    params.set("cursor", cursor);
  }

  return apiRequest<BannedUsersResponse>(
    `/api/v1/moderation/banned-users?${params.toString()}`,
    {
      method: "GET",
      signal,
      cache: "no-store",
    },
  );
}

// ============================================================
// UNBAN USER
// ============================================================

export async function unbanUser({
  userId,
  reason,
}: {
  userId: string;
  reason: string;
}): Promise<{ message: string; userId: string }> {
  return apiRequest<{ message: string; userId: string }>(
    `/api/v1/moderation/users/${encodeURIComponent(userId)}/unban`,
    {
      method: "DELETE",
      body: JSON.stringify({ reason }),
    },
  );
}

// ============================================================
// FORMAT HELPERS
// ============================================================

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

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

  if (days < 7) {
    return `${days} ${days === 1 ? "day" : "days"} ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 4) {
    return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ago`;
  }

  const years = Math.floor(days / 365);

  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

export function formatExpirationDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown expiry";
  }

  return `Until ${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
}
