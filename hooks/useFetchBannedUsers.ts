import { useInfiniteQuery } from "@tanstack/react-query";

import { fetchBannedUsers, ApiError } from "@/lib/moderationUnbanUsers/helpers";
import { BANNED_USERS_QUERY_KEY } from "@/lib/util";

export const useFetchBannedUsers = (debouncedSearch: string) => {
  return useInfiniteQuery({
    queryKey: [...BANNED_USERS_QUERY_KEY, debouncedSearch],

    initialPageParam: null as string | null,

    queryFn: ({ pageParam, signal }) =>
      fetchBannedUsers({
        search: debouncedSearch,
        cursor: pageParam,
        signal,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.pagination.hasMore || !lastPage.pagination.nextCursor) {
        return undefined;
      }

      return lastPage.pagination.nextCursor;
    },

    staleTime: 30 * 1000,

    gcTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ApiError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },
  });
};
