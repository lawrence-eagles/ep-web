import { useQuery } from "@tanstack/react-query";

import {
  waitlistKeys,
  STALE_TIME,
  GC_TIME,
  fetchWaitlistStats,
} from "@/lib/waitlistSubscribers/helpers";

export const useWaitlistSubscribersStats = () => {
  return useQuery({
    queryKey: waitlistKeys.stats(),

    queryFn: ({ signal }) => fetchWaitlistStats(signal),

    staleTime: STALE_TIME,

    gcTime: GC_TIME,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: 2,

    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000),
  });
};
