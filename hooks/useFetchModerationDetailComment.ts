import { useQuery } from "@tanstack/react-query";
import { getModerationReport } from "@/lib/moderationDetailComment/helpers";

const REPORT_QUERY_STALE_TIME = 30 * 1000;
const REPORT_QUERY_GC_TIME = 5 * 60 * 1000;

export const useFetchModerationDetailComment = (reportId: string) => {
  return useQuery({
    queryKey: ["moderation", "report", reportId],

    queryFn: ({ signal }) => getModerationReport(reportId, signal),

    enabled: Boolean(reportId),

    staleTime: REPORT_QUERY_STALE_TIME,

    gcTime: REPORT_QUERY_GC_TIME,

    retry: 1,

    refetchOnWindowFocus: true,
  });
};
