import { useInfiniteQuery } from "@tanstack/react-query";
import type {
  ReportsPageParam,
  ReportsResponse,
  StatusFilter,
  TargetFilter,
} from "@/types";

// ============================================================
// CONFIGURATION
// ============================================================

const REPORTS_QUERY_KEY = ["moderation", "reports"] as const;

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

const REPORTS_ENDPOINT = `${API_URL}/api/v1/moderation/reports`;

const PAGE_SIZE = 20;

export const useModerationQueueInfinitScroll = (
  activeStatus: StatusFilter,
  activeTarget: TargetFilter,
) => {
  // ============================================================
  // API ERROR
  // ============================================================

  class ReportsApiError extends Error {
    constructor(
      message: string,
      public readonly status: number,
    ) {
      super(message);
      this.name = "ReportsApiError";
    }
  }

  // ============================================================
  // API FUNCTION
  // ============================================================

  async function fetchModerationReports({
    pageParam,
    status,
    targetType,
    signal,
  }: {
    pageParam: ReportsPageParam;
    status: StatusFilter;
    targetType: TargetFilter;
    signal: AbortSignal;
  }): Promise<ReportsResponse> {
    const params = new URLSearchParams();

    // Pagination
    params.set("limit", String(PAGE_SIZE));

    // Status filter
    if (status !== "all") {
      params.set("status", status);
    }

    // Target type filter
    if (targetType !== "all") {
      params.set("targetType", targetType);
    }

    // Cursor pagination
    if (pageParam.cursor) {
      params.set("cursor", pageParam.cursor);
    }

    // API request
    const response = await fetch(`${REPORTS_ENDPOINT}?${params.toString()}`, {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      signal,
      cache: "no-store",
    });

    // Handle unsuccessful responses
    if (!response.ok) {
      let message = "Unable to retrieve moderation reports.";

      try {
        const errorData: unknown = await response.json();

        if (
          typeof errorData === "object" &&
          errorData !== null &&
          "error" in errorData &&
          typeof errorData.error === "string"
        ) {
          message = errorData.error;
        }
      } catch {
        // Response wasn't valid JSON.
        // Keep the default error message.
      }

      throw new ReportsApiError(message, response.status);
    }

    // Parse successful response
    const data: unknown = await response.json();

    // Validate response structure
    if (
      typeof data !== "object" ||
      data === null ||
      !("reports" in data) ||
      !Array.isArray(data.reports) ||
      !("pagination" in data) ||
      typeof data.pagination !== "object" ||
      data.pagination === null
    ) {
      throw new Error("Invalid reports response from server.");
    }

    return data as ReportsResponse;
  }

  // ----------------------------------------------------------
  // REACT QUERY: INFINITE REPORTS
  // ----------------------------------------------------------

  return useInfiniteQuery({
    queryKey: [
      ...REPORTS_QUERY_KEY,
      {
        status: activeStatus,
        targetType: activeTarget,
      },
    ],

    initialPageParam: {} as ReportsPageParam,

    queryFn: ({ pageParam, signal }) =>
      fetchModerationReports({
        pageParam,
        status: activeStatus,
        targetType: activeTarget,
        signal,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.pagination.hasMore || !lastPage.pagination.nextCursor) {
        return undefined;
      }

      return {
        cursor: lastPage.pagination.nextCursor,
      };
    },

    staleTime: 30 * 1000,

    gcTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ReportsApiError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });
};
