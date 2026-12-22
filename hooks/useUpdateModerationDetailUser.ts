import { ReportDetailsResponseUser } from "@/types";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  updateModerationReport,
  getErrorMessage,
} from "@/lib/moderationDetailUser/helper";

export const useUpdateModerationDetailUser = (
  reportQueryKey: readonly ["moderation-report", string],
  reportId: string,
  setPendingStatus: (
    status: "in_review" | "resolved" | "dismissed" | null,
  ) => void,
  showToast: (type: "success" | "error", message: string) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status: "in_review" | "resolved" | "dismissed") =>
      updateModerationReport(reportId, status),

    onMutate: async (status) => {
      setPendingStatus(status);

      await queryClient.cancelQueries({
        queryKey: reportQueryKey,
      });

      const previousData =
        queryClient.getQueryData<ReportDetailsResponseUser>(reportQueryKey);

      // Optimistic status update.
      if (previousData) {
        queryClient.setQueryData<ReportDetailsResponseUser>(reportQueryKey, {
          ...previousData,
          report: {
            ...previousData.report,
            status,
          },
        });
      }

      return { previousData };
    },

    onSuccess: async (response) => {
      // Keep the complete server response.
      queryClient.setQueryData<ReportDetailsResponseUser>(
        reportQueryKey,
        (previous) =>
          previous
            ? {
                ...previous,
                report: response.report,
              }
            : previous,
      );

      showToast("success", response.message || "Report updated successfully.");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: reportQueryKey,
        }),

        // Invalidate all moderation reports queue queries,
        // including queries with different filter combinations.
        queryClient.invalidateQueries({
          queryKey: ["moderation", "reports"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["moderation-dashboard"],
        }),
      ]);
    },

    onError: (mutationError, _status, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(reportQueryKey, context.previousData);
      }

      showToast("error", getErrorMessage(mutationError));
    },

    onSettled: () => {
      setPendingStatus(null);
    },
  });
};
