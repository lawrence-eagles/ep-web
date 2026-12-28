import { useInfiniteQuery } from "@tanstack/react-query";
import {
  QUERY_STALE_TIME,
  QUERY_GC_TIME,
} from "@/lib/waitlistDashboard/helper";
import { fetchRecentSubscribers } from "@/lib/waitlistDashboard/helper";

export const useWaitlistDashboardInfiniteQuery = () => {
  return useInfiniteQuery({
    queryKey: ["admin", "waitlist", "subscribers", "recent"],

    queryFn: ({ pageParam, signal }) =>
      fetchRecentSubscribers({
        pageParam,
        signal,
      }),

    initialPageParam: null as string | null,

    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasMore
        ? (lastPage.pagination.nextCursor ?? undefined)
        : undefined;
    },

    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,
    refetchOnReconnect: true,

    retry: 2,
  });
};
