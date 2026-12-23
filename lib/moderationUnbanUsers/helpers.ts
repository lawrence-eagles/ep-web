import type { BannedUsersResponse } from "@/types";

import { formatDistanceToNow, format } from "date-fns";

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

  if (date.getTime() > Date.now()) {
    return "Just now";
  }

  return formatDistanceToNow(date, {
    addSuffix: true,
    includeSeconds: false,
  });
}

export function formatExpirationDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown expiry";
  }

  return `Until ${format(date, "MMM d, yyyy")}`;
}
