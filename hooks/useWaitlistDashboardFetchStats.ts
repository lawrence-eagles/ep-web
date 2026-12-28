import { useQuery } from "@tanstack/react-query";
import { fetchWaitlistStats } from "@/lib/waitlistDashboard/helper";
import {
  QUERY_STALE_TIME,
  QUERY_GC_TIME,
} from "@/lib/waitlistDashboard/helper";

export const useWaitlistDashboardFetchStats = () => {
  return useQuery({
    queryKey: ["admin", "waitlist", "stats"],

    queryFn: ({ signal }) => fetchWaitlistStats(signal),

    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,
    refetchOnReconnect: true,

    retry: 2,
  });
};
