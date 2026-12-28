import type {
  SubscribersResponse,
  WaitlistStats,
  SubscriberStatus,
} from "@/types";
import { format, isValid } from "date-fns";

// ============================================================
// CONFIGURATION
// ============================================================

export const QUERY_STALE_TIME = 30 * 1000;
export const QUERY_GC_TIME = 5 * 60 * 1000;

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

const API_ENDPOINTS = {
  stats: "/api/v1/waitlist/admin/stats",
  subscribers: "/api/v1/waitlist/admin/subscribers",
};

const SUBSCRIBERS_PAGE_SIZE = 10;

interface ApiErrorResponse {
  error?: string;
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

async function fetchApi<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    let message = "Something went wrong. Please try again.";

    try {
      const errorData = (await response.json()) as ApiErrorResponse;

      if (errorData.error) {
        message = errorData.error;
      }
    } catch {
      // Keep the default error message.
    }

    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

// ============================================================
// API FUNCTIONS
// ============================================================

export async function fetchWaitlistStats(
  signal?: AbortSignal,
): Promise<WaitlistStats> {
  return fetchApi<WaitlistStats>(API_ENDPOINTS.stats, signal);
}

export async function fetchRecentSubscribers({
  pageParam,
  signal,
}: {
  pageParam: string | null;
  signal: AbortSignal;
}): Promise<SubscribersResponse> {
  const params = new URLSearchParams();

  params.set("limit", String(SUBSCRIBERS_PAGE_SIZE));

  if (pageParam) {
    params.set("cursor", pageParam);
  }

  return fetchApi<SubscribersResponse>(
    `${API_ENDPOINTS.subscribers}?${params.toString()}`,
    signal,
  );
}

// ============================================================
// FORMATTERS
// ============================================================

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function getPercentage(value: number, total: number): number {
  if (total <= 0) return 0;

  return Math.round((value / total) * 100);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);

  if (!isValid(date)) {
    return "Invalid date";
  }

  return format(date, "MMM dd, yyyy hh:mm a");
}

// ============================================================
// STATUS CONFIGURATION
// ============================================================

export const STATUS_CONFIG: Record<
  SubscriberStatus,
  {
    label: string;
    badge: string;
    dot: string;
  }
> = {
  confirmed: {
    label: "Confirmed",
    badge: "bg-[#dcfce7] text-[#15803d]",
    dot: "bg-[#16a34a]",
  },

  pending: {
    label: "Pending",
    badge: "bg-[#fef3c7] text-[#b45309]",
    dot: "bg-[#eab308]",
  },

  unsubscribed: {
    label: "Unsubscribed",
    badge: "bg-[#e5e7eb] text-[#4b5563]",
    dot: "bg-[#9ca3af]",
  },

  bounced: {
    label: "Bounced",
    badge: "bg-[#fee2e2] text-[#dc2626]",
    dot: "bg-[#ef4444]",
  },
};

// ============================================================
// CHART HELPERS
// ============================================================

export function getDistributionGradient(stats: WaitlistStats): string {
  if (stats.total <= 0) {
    return "conic-gradient(#e5e7eb 0deg 360deg)";
  }

  const segments = [
    {
      value: stats.confirmed,
      color: "#0866e8",
    },
    {
      value: stats.pending,
      color: "#facc15",
    },
    {
      value: stats.unsubscribed,
      color: "#aeb6c2",
    },
    {
      value: stats.bounced,
      color: "#ef4444",
    },
  ];

  let currentAngle = 0;

  const gradientSegments = segments.map((segment) => {
    const nextAngle = currentAngle + (segment.value / stats.total) * 360;

    const result = `${segment.color} ${currentAngle}deg ${nextAngle}deg`;

    currentAngle = nextAngle;

    return result;
  });

  return `conic-gradient(${gradientSegments.join(", ")})`;
}
