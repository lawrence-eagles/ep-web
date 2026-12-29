import type { WaitlistSubscriberDetail } from "@/types";
import { ApiError, fetchSubscriber } from "@/lib/waitlistSubscriber/helpers";

import { useQuery } from "@tanstack/react-query";

// ============================================================
// CONFIGURATION
// ============================================================

const QUERY_STALE_TIME = 30 * 1000;
const QUERY_GC_TIME = 5 * 60 * 1000;

export const useWaitlistSubscriberFetch = (subscriberId: string) => {
  return useQuery<WaitlistSubscriberDetail, ApiError>({
    queryKey: ["admin", "waitlist", "subscriber", subscriberId],

    queryFn: ({ signal }) => fetchSubscriber(subscriberId, signal),

    enabled: Boolean(subscriberId),

    staleTime: QUERY_STALE_TIME,

    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, queryError) => {
      if (
        queryError instanceof ApiError &&
        queryError.status >= 400 &&
        queryError.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });
};
