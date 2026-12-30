import type { WaitlistStatsExport } from "@/types";
import { useQuery } from "@tanstack/react-query";

import { fetchWaitlistStats } from "@/lib/waitlistExport/helpers";

// ============================================================
// CONFIGURATION
// ============================================================

const QUERY_KEY = ["waitlist", "export", "stats"] as const;

// ============================================================
// QUERY CONFIGURATION
// ============================================================

const QUERY_STALE_TIME = 30 * 1000;
const QUERY_GC_TIME = 5 * 60 * 1000;

export const useWaitlistExportFetchStats = () => {
  return useQuery<WaitlistStatsExport, Error>({
    queryKey: QUERY_KEY,
    queryFn: fetchWaitlistStats,
    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
