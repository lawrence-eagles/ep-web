import type { ReportDetailsResponse, ToastState } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteModeratedComment } from "@/lib/moderationDetailComment/helpers";

export const useDeleteModerationDetailComment = (
  reportId: string,
  setToast: (toast: ToastState) => void,
  setDeleteDialogOpen: (open: boolean) => void,
  setDeletionReason: (reason: string) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteModeratedComment,

    onSuccess: async (response) => {
      setDeleteDialogOpen(false);

      setDeletionReason("");

      // Update the detail cache immediately.
      queryClient.setQueryData<ReportDetailsResponse>(
        ["moderation", "report", reportId],
        (previous) =>
          previous
            ? {
                ...previous,
                report: {
                  ...previous.report,
                  status: "resolved",
                  resolvedAt: new Date().toISOString(),
                },
                targetAvailable: false,
                target: null,
              }
            : previous,
      );

      // Invalidate all affected moderation caches.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["moderation"],
        }),
      ]);

      setToast({
        type: "success",
        message: `${response.message} ${response.deletedCommentCount} comment(s) removed and ${response.resolvedReportCount} report(s) resolved.`,
      });
    },

    onError: (error: Error) => {
      setToast({
        type: "error",
        message: error.message || "Unable to delete comment.",
      });
    },
  });
};
