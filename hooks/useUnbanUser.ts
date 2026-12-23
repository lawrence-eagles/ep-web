import { BannedUser, BannedUsersResponse } from "@/types";

import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";

import { unbanUser } from "@/lib/moderationUnbanUsers/helpers";
import { BANNED_USERS_QUERY_KEY } from "@/lib/util";

export const useUnbanUser = (
  users: BannedUser[],
  setSelectedUser: (user: BannedUser | null) => void,
  setUnbanReason: (reason: string) => void,
  showToast: (type: "success" | "error", message: string) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unbanUser,

    onSuccess: async (_response, variables) => {
      const userName =
        users.find((user) => user.userId === variables.userId)?.name ?? "User";

      setSelectedUser(null);
      setUnbanReason("");

      showToast(
        "success",
        `${userName}'s comment restriction has been successfully removed.`,
      );

      // Remove the affected user from every cached
      // infinite-query page immediately.

      queryClient.setQueriesData<
        InfiniteData<BannedUsersResponse, string | null>
      >(
        {
          queryKey: BANNED_USERS_QUERY_KEY,
        },
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              users: page.users.filter(
                (user) => user.userId !== variables.userId,
              ),
            })),
          };
        },
      );

      // Refetch all active banned-users queries to reconcile
      // cursor-based pages and search results.

      await queryClient.invalidateQueries({
        queryKey: BANNED_USERS_QUERY_KEY,
      });

      // Refresh moderation dashboard statistics.

      await queryClient.invalidateQueries({
        queryKey: ["moderation-dashboard"],
      });

      // Refresh moderation history if it is cached.

      await queryClient.invalidateQueries({
        queryKey: ["admin", "moderation-history"],
      });
    },

    onError: (error) => {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to remove this user's comment restriction.";

      showToast("error", message);
    },
  });
};
