import type { SubscriberFilters } from "@/types";

import { useInfiniteQuery } from "@tanstack/react-query";

import {
  waitlistKeys,
  STALE_TIME,
  GC_TIME,
  fetchSubscribers,
} from "@/lib/waitlistSubscribers/helpers";

export const useWaitlistSubscribersFetch = (filters: SubscriberFilters) => {
  return useInfiniteQuery({
    queryKey: waitlistKeys.subscribers(filters),

    queryFn: ({ pageParam, signal }) =>
      fetchSubscribers({
        pageParam,
        search: filters.search,
        status: filters.status,
        signal,
      }),

    initialPageParam: null as string | null,

    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.hasMore && lastPage.pagination.nextCursor) {
        return lastPage.pagination.nextCursor;
      }

      return undefined;
    },

    staleTime: STALE_TIME,

    gcTime: GC_TIME,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: 2,

    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
  });
};
