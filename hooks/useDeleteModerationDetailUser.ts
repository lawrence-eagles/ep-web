import { ReportedUser } from "@/types";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { banReportedUser } from "@/lib/moderationDetailUser/helper";
import { getErrorMessage } from "@/lib/moderationDetailUser/helper";

export const useDeleteModerationDetailUser = (
  reportQueryKey: readonly ["moderation-report", string],
  reportedUser: ReportedUser | null,
  showToast: (type: "success" | "error", message: string) => void,
  setBanDialogOpen: (open: boolean) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reason: string) => {
      if (!reportedUser) {
        throw new Error("Reported user is unavailable.");
      }

      return banReportedUser(reportedUser.id, reason);
    },

    onSuccess: async (response) => {
      setBanDialogOpen(false);

      showToast(
        "success",
        response.message || "User has been restricted from commenting.",
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: reportQueryKey,
        }),

        queryClient.invalidateQueries({
          queryKey: ["banned-users"],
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

    onError: (mutationError) => {
      showToast("error", getErrorMessage(mutationError));
    },
  });
};
