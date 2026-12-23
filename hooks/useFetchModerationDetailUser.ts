import { useQuery } from "@tanstack/react-query";

import {
  getModerationReport,
  getErrorMessage,
} from "@/lib/moderationDetailUser/helper";

export const useFetchModerationDetailUser = (
  reportQueryKey: readonly ["moderation-report", string],
  reportId: string,
) => {
  return useQuery({
    queryKey: reportQueryKey,

    queryFn: () => getModerationReport(reportId),

    enabled: Boolean(reportId),

    staleTime: 30 * 1000,

    gcTime: 5 * 60 * 1000,

    retry: (failureCount, queryError) => {
      if (
        getErrorMessage(queryError).includes("404") ||
        getErrorMessage(queryError).includes("401") ||
        getErrorMessage(queryError).includes("403")
      ) {
        return false;
      }

      return failureCount < 2;
    },

    refetchOnWindowFocus: true,
  });
};
