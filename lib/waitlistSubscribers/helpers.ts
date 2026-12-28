import type {
  WaitlistSubscriberStatus,
  WaitlistSubscribersResponse,
  SubscriberFilters,
} from "@/types";

type SubscriberStats = {
  total: number;
  pending: number;
  confirmed: number;
  unsubscribed: number;
  bounced: number;
};

type ApiErrorResponse = {
  error?: string;
  message?: string;
};

type ApiError = Error & {
  status?: number;
};

// ============================================================
// API CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

const SUBSCRIBERS_ENDPOINT = "/api/v1/waitlist/admin/subscribers";

const STATS_ENDPOINT = "/api/v1/waitlist/admin/stats";

const PAGE_SIZE = 25;

export const STALE_TIME = 30 * 1000;

export const GC_TIME = 5 * 60 * 1000;

// ============================================================
// API ERROR HANDLING
// ============================================================

async function getApiError(response: Response): Promise<ApiError> {
  let message = "Something went wrong. Please try again.";

  try {
    const body = (await response.json()) as ApiErrorResponse;

    if (body.error) {
      message = body.error;
    } else if (body.message) {
      message = body.message;
    }
  } catch {
    // Keep the default error message.
  }

  const error = new Error(message) as ApiError;

  error.status = response.status;

  return error;
}

// ============================================================
// API FETCHER
// ============================================================

async function apiFetch<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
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
    throw await getApiError(response);
  }

  return (await response.json()) as T;
}

// ============================================================
// FETCH SUBSCRIBERS
// ============================================================

export async function fetchSubscribers({
  pageParam,
  search,
  status,
  signal,
}: {
  pageParam: string | null;
  search: string;
  status: WaitlistSubscriberStatus | "all";
  signal: AbortSignal;
}): Promise<WaitlistSubscribersResponse> {
  const params = new URLSearchParams();

  params.set("limit", String(PAGE_SIZE));

  if (search) {
    params.set("search", search);
  }

  if (status !== "all") {
    params.set("status", status);
  }

  if (pageParam) {
    params.set("cursor", pageParam);
  }

  return apiFetch<WaitlistSubscribersResponse>(
    `${SUBSCRIBERS_ENDPOINT}?${params.toString()}`,
    signal,
  );
}

// ============================================================
// FETCH STATISTICS
// ============================================================

export async function fetchWaitlistStats(
  signal: AbortSignal,
): Promise<SubscriberStats> {
  return apiFetch<SubscriberStats>(STATS_ENDPOINT, signal);
}

// ============================================================
// QUERY KEYS
// ============================================================

export const waitlistKeys = {
  all: ["waitlist"] as const,

  stats: () => [...waitlistKeys.all, "stats"] as const,

  subscribers: (filters: SubscriberFilters) =>
    [...waitlistKeys.all, "subscribers", filters] as const,
};

// ============================================================
// FORMAT HELPERS
// ============================================================

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(value: string | null): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatSource(source: string): string {
  if (!source) {
    return "Unknown";
  }

  const normalized = source.toLowerCase().replace(/[_-]+/g, " ").trim();

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// ============================================================
// STATUS CONFIGURATION
// ============================================================

export const statusConfig: Record<
  WaitlistSubscriberStatus,
  {
    label: string;
    className: string;
    dotClassName: string;
  }
> = {
  confirmed: {
    label: "Confirmed",
    className: "bg-[#dcfce9] text-[#07834e]",
    dotClassName: "bg-[#16b978]",
  },

  pending: {
    label: "Pending",
    className: "bg-[#fff2cf] text-[#c27a00]",
    dotClassName: "bg-[#e9aa19]",
  },

  unsubscribed: {
    label: "Unsubscribed",
    className: "bg-[#edf0f3] text-[#596273]",
    dotClassName: "bg-[#9299a5]",
  },

  bounced: {
    label: "Bounced",
    className: "bg-[#fee6e8] text-[#dc3545]",
    dotClassName: "bg-[#ed4755]",
  },
};
