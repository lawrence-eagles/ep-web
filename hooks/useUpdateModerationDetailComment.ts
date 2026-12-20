import type { ReportDetailsResponse, ToastState } from "@/types";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateModerationReport } from "@/lib/moderationDetailComment/helpers";

// ============================================================
// TYPES
// ============================================================

interface UpdateModerationReportVariables {
  reportId: string;
  status: Exclude<ReportDetailsResponse["report"]["status"], "pending">;
}

// ============================================================
// HOOK
// ============================================================

export const useUpdateModerationDetailComment = (
  reportId: string,
  setToast: (toast: ToastState) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: UpdateModerationReportVariables) =>
      updateModerationReport(variables),

    onSuccess: async (response) => {
      // ------------------------------------------------------
      // UPDATE CACHED REPORT
      // ------------------------------------------------------

      queryClient.setQueryData<ReportDetailsResponse>(
        ["moderation", "report", reportId],
        (previous) => {
          if (!previous) return previous;

          return {
            ...previous,
            report: {
              ...previous.report,
              ...response.report,
            },
          };
        },
      );

      // ------------------------------------------------------
      // INVALIDATE RELATED QUERIES
      // ------------------------------------------------------

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["moderation", "reports"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["moderation", "report", reportId],
        }),
      ]);

      // ------------------------------------------------------
      // SUCCESS TOAST
      // ------------------------------------------------------

      setToast({
        type: "success",
        message: response.message || "Report status updated successfully.",
      });
    },

    onError: (error: Error) => {
      setToast({
        type: "error",
        message: error.message || "Unable to update report status.",
      });
    },
  });
};
