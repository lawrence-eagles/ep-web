import type {
  ModerationHistoryFilters,
  ModerationHistoryResponse,
  ModerationHistoryQueryKey,
} from "@/types";

import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";

import { ApiError } from "@/lib/moderationHistory/helper";

// ============================================================
// CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

const MODERATION_HISTORY_ENDPOINT = `${API_BASE_URL}/api/v1/moderation/history`;

const PAGE_SIZE = 20;

const STALE_TIME = 30 * 1000;

const GC_TIME = 5 * 60 * 1000;

interface ModerationHistoryPageParam {
  cursor: string | null;
}

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

// ============================================================
// QUERY OPTIONS
// ============================================================

interface UseFetchModerationHistoryOptions {
  enabled?: boolean;
}

// ============================================================
// QUERY KEY
// ============================================================

// This prefix must match the invalidation used by
// useUnbanUser and other moderation mutations:
//
// ["admin", "moderation-history"]

export const moderationHistoryQueryKey = (
  filters: ModerationHistoryFilters,
): ModerationHistoryQueryKey => ["admin", "moderation-history", filters];

// ============================================================
// MAIN HOOK
// ============================================================

export const useFetchModerationHistory = (
  filters: ModerationHistoryFilters,
  options: UseFetchModerationHistoryOptions = {},
) => {
  const { enabled = true } = options;

  // ============================================================
  // FETCH MODERATION HISTORY
  // ============================================================

  async function fetchModerationHistory({
    cursor,
    filters,
    signal,
  }: {
    cursor: string | null;
    filters: ModerationHistoryFilters;
    signal: AbortSignal;
  }): Promise<ModerationHistoryResponse> {
    const params = new URLSearchParams();

    params.set("limit", String(PAGE_SIZE));

    if (filters.search) {
      params.set("search", filters.search);
    }

    if (filters.actionType) {
      params.set("actionType", filters.actionType);
    }

    if (filters.targetType) {
      params.set("targetType", filters.targetType);
    }

    if (filters.moderatorId) {
      params.set("moderatorId", filters.moderatorId);
    }

    if (filters.commentId) {
      params.set("commentId", filters.commentId);
    }

    if (filters.reportId) {
      params.set("reportId", filters.reportId);
    }

    if (cursor) {
      params.set("cursor", cursor);
    }

    const response = await fetch(
      `${MODERATION_HISTORY_ENDPOINT}?${params.toString()}`,
      {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
        signal,
      },
    );

    if (!response.ok) {
      let message = "Failed to fetch moderation history.";

      try {
        const errorData = (await response.json()) as ApiErrorResponse;

        message = errorData.error || errorData.message || message;
      } catch {
        // Keep the default error message.
      }

      throw new ApiError(message, response.status);
    }

    const data = (await response.json()) as ModerationHistoryResponse;

    if (
      !data ||
      !Array.isArray(data.actions) ||
      !data.pagination ||
      typeof data.pagination.hasMore !== "boolean"
    ) {
      throw new Error("Invalid moderation history response.");
    }

    return data;
  }

  // ============================================================
  // REACT QUERY 5: INFINITE QUERY
  // ============================================================

  return useInfiniteQuery<
    ModerationHistoryResponse,
    Error,
    InfiniteData<ModerationHistoryResponse, ModerationHistoryPageParam>,
    ModerationHistoryQueryKey,
    ModerationHistoryPageParam
  >({
    // Matches useUnbanUser invalidation prefix.
    queryKey: moderationHistoryQueryKey(filters),

    queryFn: ({ pageParam, signal }) =>
      fetchModerationHistory({
        cursor: pageParam.cursor,
        filters,
        signal,
      }),

    initialPageParam: {
      cursor: null,
    },

    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.hasMore && lastPage.pagination.nextCursor) {
        return {
          cursor: lastPage.pagination.nextCursor,
        };
      }

      return undefined;
    },

    staleTime: STALE_TIME,

    gcTime: GC_TIME,

    enabled,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ApiError &&
        [400, 401, 403, 404].includes(error.status)
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });
};
