"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  AlertCircle,
  Ban,
  CheckCircle2,
  ChevronRight,
  CircleSlash,
  Clock,
  LoaderCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";

import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// CONFIGURATION
// ============================================================

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE = 350;

const BANNED_USERS_QUERY_KEY = ["banned-users"] as const;

// ============================================================
// TYPES
// ============================================================

interface BannedUser {
  userId: string;
  name: string;
  email: string;
  image: string | null;
  bannedBy: string | null;
  moderatorName: string | null;
  reason: string;
  bannedAt: string;
  expiresAt: string | null;
}

interface BannedUsersResponse {
  users: BannedUser[];
  pagination: {
    limit: number;
    nextCursor: string | null;
    hasMore: boolean;
  };
}

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

interface ToastState {
  id: number;
  type: "success" | "error";
  message: string;
}

// ============================================================
// API HELPERS
// ============================================================

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorData = data as ApiErrorResponse | null;

    throw new ApiError(
      errorData?.error ||
        errorData?.message ||
        "Something went wrong. Please try again.",
      response.status,
    );
  }

  return data as T;
}

// ============================================================
// FETCH BANNED USERS
// ============================================================

async function fetchBannedUsers({
  search,
  cursor,
  signal,
}: {
  search: string;
  cursor: string | null;
  signal: AbortSignal;
}): Promise<BannedUsersResponse> {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
  });

  if (search) {
    params.set("search", search);
  }

  if (cursor) {
    params.set("cursor", cursor);
  }

  return apiRequest<BannedUsersResponse>(
    `/api/v1/moderation/banned-users?${params.toString()}`,
    {
      method: "GET",
      signal,
      cache: "no-store",
    },
  );
}

// ============================================================
// UNBAN USER
// ============================================================

async function unbanUser({
  userId,
  reason,
}: {
  userId: string;
  reason: string;
}): Promise<{ message: string; userId: string }> {
  return apiRequest<{ message: string; userId: string }>(
    `/api/v1/moderation/users/${encodeURIComponent(userId)}/unban`,
    {
      method: "DELETE",
      body: JSON.stringify({ reason }),
    },
  );
}

// ============================================================
// FORMAT HELPERS
// ============================================================

function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days} ${days === 1 ? "day" : "days"} ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 4) {
    return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ago`;
  }

  const years = Math.floor(days / 365);

  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

function formatExpirationDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown expiry";
  }

  return `Until ${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
}

// ============================================================
// AVATAR COMPONENT
// ============================================================

function UserAvatar({ name, image }: { name: string; image: string | null }) {
  const [imageFailed, setImageFailed] = useState(false);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e3edff] text-xl font-semibold text-[#0866e8] max-sm:h-14 max-sm:w-14">
      {image && !imageFailed ? (
        <Image
          src={image}
          alt={`${name}'s profile picture`}
          width={76}
          height={76}
          unoptimized
          className="h-full w-full rounded-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-label={`${name}'s initials`}>{initials || "U"}</span>
      )}
    </div>
  );
}

// ============================================================
// TOAST COMPONENT
// ============================================================

function Toast({
  toast,
  onClose,
}: {
  toast: ToastState;
  onClose: (id: number) => void;
}) {
  const isSuccess = toast.type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className="pointer-events-auto flex w-full max-w-[390px] items-start gap-3 rounded-xl border border-[#e6eaf3] bg-white p-4 shadow-[0_10px_35px_rgba(16,22,77,0.13)] animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isSuccess
            ? "bg-[#e8f8ef] text-[#159653]"
            : "bg-[#fff0f0] text-[#dc2626]"
        }`}
      >
        {isSuccess ? <CheckCircle2 size={21} /> : <XCircle size={21} />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#10164d]">
          {isSuccess ? "Success" : "Something went wrong"}
        </p>

        <p className="mt-1 text-sm leading-5 text-[#667085]">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={() => onClose(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-md p-1 text-[#98a2b3] transition-colors hover:bg-[#f2f4f7] hover:text-[#10164d]"
      >
        <X size={17} />
      </button>
    </div>
  );
}

// ============================================================
// LOADING SKELETON
// ============================================================

function BannedUserSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[168px] items-center gap-8 rounded-[18px] border border-[#e6eaf3] bg-white px-7 py-5 max-lg:gap-5 max-sm:flex-wrap max-sm:gap-4 max-sm:px-4"
    >
      <div className="h-[76px] w-[76px] shrink-0 animate-pulse rounded-full bg-[#edf1f7] max-sm:h-14 max-sm:w-14" />

      <div className="min-w-0 flex-1 space-y-3">
        <div className="h-5 w-40 animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-52 max-w-full animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-24 animate-pulse rounded-md bg-[#edf1f7]" />
        <div className="h-4 w-48 max-w-full animate-pulse rounded-md bg-[#edf1f7]" />
      </div>

      <div className="w-40 shrink-0 space-y-3 max-sm:ml-[72px]">
        <div className="h-8 w-32 animate-pulse rounded-full bg-[#edf1f7]" />
        <div className="h-4 w-24 animate-pulse rounded-md bg-[#edf1f7]" />
      </div>

      <div className="h-11 w-24 shrink-0 animate-pulse rounded-xl bg-[#edf1f7] max-sm:ml-auto" />
    </div>
  );
}

// ============================================================
// UNBAN CONFIRMATION DIALOG
// ============================================================

function UnbanConfirmationDialog({
  user,
  reason,
  setReason,
  onCancel,
  onConfirm,
  isPending,
}: {
  user: BannedUser;
  reason: string;
  setReason: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  isPending: boolean;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const trimmedReason = reason.trim();

  const reasonValid = trimmedReason.length >= 3 && trimmedReason.length <= 2000;

  useEffect(() => {
    textareaRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPending, onCancel]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
      "button:not([disabled]), textarea:not([disabled])",
    );

    if (!elements?.length) return;

    const first = elements[0];
    const last = elements[elements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10164d]/45 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="unban-dialog-title"
        aria-describedby="unban-dialog-description"
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-[0_25px_80px_rgba(16,22,77,0.2)]"
      >
        <div className="flex items-start justify-between border-b border-[#edf0f5] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf2ff] text-[#0866e8]">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2
                id="unban-dialog-title"
                className="text-lg font-bold text-[#10164d]"
              >
                Unban user
              </h2>

              <p className="mt-0.5 text-sm text-[#7b83a0]">
                Remove comment restrictions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#7b83a0] transition-colors hover:bg-[#f3f5f9] disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div
            id="unban-dialog-description"
            className="rounded-xl border border-[#e6eaf3] bg-[#f8faff] p-4"
          >
            <div className="flex items-center gap-3">
              <UserAvatar name={user.name} image={user.image} />

              <div className="min-w-0">
                <p className="truncate font-semibold text-[#10164d]">
                  {user.name}
                </p>

                <p className="truncate text-sm text-[#737d9e]">{user.email}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#515b7b]">
              Are you sure you want to remove this user&apos;s comment
              restriction? They will regain permission to participate in comment
              sections.
            </p>
          </div>

          <div>
            <label
              htmlFor="unban-reason"
              className="mb-2 block text-sm font-semibold text-[#10164d]"
            >
              Reason for unbanning
              <span className="ml-1 text-[#dc2626]">*</span>
            </label>

            <textarea
              ref={textareaRef}
              id="unban-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this user's comment restriction is being removed..."
              rows={4}
              maxLength={2000}
              disabled={isPending}
              className="w-full resize-y rounded-xl border border-[#dfe4ef] bg-white px-4 py-3 text-sm leading-6 text-[#10164d] outline-none transition-all placeholder:text-[#a0a6bc] focus:border-[#0866e8] focus:ring-3 focus:ring-[#0866e8]/10 disabled:bg-[#f7f8fa]"
            />

            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-xs text-[#8991a8]">
                Minimum 3 characters. Maximum 2,000.
              </p>

              <span className="shrink-0 text-xs tabular-nums text-[#8991a8]">
                {reason.length}/2000
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#edf0f5] bg-[#fafbfe] px-6 py-4 max-sm:flex-col-reverse">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="flex min-h-11 items-center justify-center rounded-xl border border-[#dce2ed] bg-white px-5 text-sm font-semibold text-[#344054] transition-colors hover:bg-[#f3f5f9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={!reasonValid || isPending}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0866e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Unbanning...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Confirm unban
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// BANNED USER CARD
// ============================================================

function BannedUserCard({
  user,
  onUnban,
  isUnbanning,
}: {
  user: BannedUser;
  onUnban: (user: BannedUser) => void;
  isUnbanning: boolean;
}) {
  const isPermanent = user.expiresAt === null;

  const expiryDate = user.expiresAt ? new Date(user.expiresAt) : null;

  const isExpired =
    expiryDate !== null &&
    (!Number.isFinite(expiryDate.getTime()) ||
      expiryDate.getTime() <= Date.now());

  const expirationLabel = isPermanent
    ? "Permanent"
    : formatExpirationDate(user.expiresAt!);

  return (
    <article className="group flex min-h-[168px] items-center gap-8 rounded-[18px] border border-[#e5eaf3] bg-white px-7 py-5 shadow-[0_2px_8px_rgba(16,22,77,0.025)] transition-all duration-200 hover:border-[#cbdafa] hover:shadow-[0_5px_18px_rgba(16,22,77,0.055)] max-lg:gap-5 max-lg:px-5 max-md:flex-wrap max-sm:gap-4 max-sm:px-4 max-sm:py-5">
      {/* User avatar */}

      <UserAvatar name={user.name} image={user.image} />

      {/* User information */}

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-[21px] font-bold tracking-[-0.4px] text-[#10164d] max-sm:text-lg">
          {user.name}
        </h2>

        <p className="mt-1 truncate text-[17px] text-[#46527d] max-sm:text-sm">
          {user.email}
        </p>

        <div className="mt-1.5">
          <p className="text-[15px] font-semibold text-[#0866e8]">Reason:</p>

          <p className="line-clamp-2 text-[16px] leading-[1.4] text-[#46527d] max-sm:text-sm">
            {user.reason}
          </p>
        </div>

        {user.moderatorName && (
          <p className="mt-2 text-xs text-[#8a92a9]">
            Banned by {user.moderatorName}
          </p>
        )}
      </div>

      {/* Ban duration */}

      <div className="flex w-[190px] shrink-0 flex-col items-start gap-2 max-lg:w-[165px] max-md:ml-[76px] max-sm:ml-[72px]">
        <span
          className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
            isPermanent
              ? "bg-[#ffe1e3] text-[#c62828]"
              : "bg-[#dceaff] text-[#0866e8]"
          }`}
        >
          {isPermanent ? <Ban size={14} /> : <Clock size={14} />}

          <span className="truncate">{expirationLabel}</span>
        </span>

        <p className="text-[16px] font-medium text-[#10164d]">
          {formatRelativeDate(user.bannedAt)}
        </p>

        {isExpired && (
          <p className="text-xs text-[#b54708]">Expiration has passed</p>
        )}
      </div>

      {/* Unban action */}

      <div className="shrink-0 max-md:ml-auto">
        <button
          type="button"
          onClick={() => onUnban(user)}
          disabled={isUnbanning}
          aria-label={`Unban ${user.name}`}
          className="flex h-12 min-w-[105px] items-center justify-center gap-2 rounded-[18px] border border-[#0866e8] bg-white px-4 text-[17px] font-semibold text-[#0866e8] transition-all duration-200 hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] disabled:cursor-not-allowed disabled:opacity-50 max-sm:h-10 max-sm:min-w-[90px] max-sm:text-sm"
        >
          {isUnbanning ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            "Unban"
          )}
        </button>
      </div>
    </article>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function BannedUsers() {
  const queryClient = useQueryClient();

  // ----------------------------------------------------------
  // STATE
  // ----------------------------------------------------------

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedUser, setSelectedUser] = useState<BannedUser | null>(null);

  const [unbanReason, setUnbanReason] = useState("");

  const [toasts, setToasts] = useState<ToastState[]>([]);

  const toastIdRef = useRef(0);

  const loadMoreRef = useRef<HTMLDivElement>(null);

  // ----------------------------------------------------------
  // TOAST HANDLER
  // ----------------------------------------------------------

  const showToast = useCallback((type: ToastState["type"], message: string) => {
    const id = ++toastIdRef.current;

    setToasts((previous) => [...previous.slice(-2), { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        dismissToast(toast.id);
      }, 5000),
    );

    return () => {
      timers.forEach(window.clearTimeout);
    };
  }, [toasts, dismissToast]);

  // ----------------------------------------------------------
  // DEBOUNCED SEARCH
  // ----------------------------------------------------------

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, SEARCH_DEBOUNCE);

    return () => window.clearTimeout(timer);
  }, [searchInput]);

  // ----------------------------------------------------------
  // INFINITE QUERY
  // ----------------------------------------------------------

  const {
    data,
    error,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: [...BANNED_USERS_QUERY_KEY, debouncedSearch],

    initialPageParam: null as string | null,

    queryFn: ({ pageParam, signal }) =>
      fetchBannedUsers({
        search: debouncedSearch,
        cursor: pageParam,
        signal,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.pagination.hasMore || !lastPage.pagination.nextCursor) {
        return undefined;
      }

      return lastPage.pagination.nextCursor;
    },

    staleTime: 30 * 1000,

    gcTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ApiError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },
  });

  // ----------------------------------------------------------
  // DISTINGUISH INITIAL ERROR FROM NEXT-PAGE ERROR
  // ----------------------------------------------------------

  const hasInitialError = isError && !data;

  // ----------------------------------------------------------
  // FLATTEN PAGINATED USERS
  // ----------------------------------------------------------

  const users = useMemo(() => {
    if (!data?.pages) return [];

    const uniqueUsers = new Map<string, BannedUser>();

    for (const page of data.pages) {
      for (const user of page.users) {
        uniqueUsers.set(user.userId, user);
      }
    }

    return Array.from(uniqueUsers.values());
  }, [data]);

  // ----------------------------------------------------------
  // UNBAN MUTATION
  // ----------------------------------------------------------

  const unbanMutation = useMutation({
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

  // ----------------------------------------------------------
  // OPEN UNBAN DIALOG
  // ----------------------------------------------------------

  const handleOpenUnbanDialog = useCallback(
    (user: BannedUser) => {
      if (unbanMutation.isPending) return;

      setSelectedUser(user);
      setUnbanReason("");
    },
    [unbanMutation.isPending],
  );

  // ----------------------------------------------------------
  // CLOSE UNBAN DIALOG
  // ----------------------------------------------------------

  const handleCloseUnbanDialog = useCallback(() => {
    if (unbanMutation.isPending) return;

    setSelectedUser(null);
    setUnbanReason("");
  }, [unbanMutation.isPending]);

  // ----------------------------------------------------------
  // CONFIRM UNBAN
  // ----------------------------------------------------------

  const handleConfirmUnban = useCallback(() => {
    if (!selectedUser || unbanMutation.isPending) return;

    const reason = unbanReason.trim();

    if (reason.length < 3 || reason.length > 2000) {
      showToast(
        "error",
        "Please provide a reason between 3 and 2,000 characters.",
      );

      return;
    }

    unbanMutation.mutate({
      userId: selectedUser.userId,
      reason,
    });
  }, [selectedUser, unbanReason, unbanMutation, showToast]);

  // ----------------------------------------------------------
  // INFINITE SCROLL
  // ----------------------------------------------------------

  useEffect(() => {
    const target = loadMoreRef.current;

    // Stop automatic pagination after a next-page error.
    // The user can explicitly retry instead.

    if (
      !target ||
      !hasNextPage ||
      isFetchingNextPage ||
      hasInitialError ||
      isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [
    hasNextPage,
    isFetchingNextPage,
    hasInitialError,
    isFetchNextPageError,
    fetchNextPage,
    users.length,
  ]);

  // ----------------------------------------------------------
  // RETRY HANDLERS
  // ----------------------------------------------------------

  const handleRetry = () => {
    refetch();
  };

  const handleRetryNextPage = () => {
    if (isFetchingNextPage || !hasNextPage) return;

    fetchNextPage();
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f3f6fd] font-sans text-[#10164d]">
      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <ModerationSidebar />

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="flex min-h-screen min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-[#e7ebf4] bg-[#f9faff] shadow-[0_3px_18px_rgba(16,22,77,0.045)]">
        {/* ====================================================
            HEADER
        ==================================================== */}

        <ModerationHeader />

        {/* ====================================================
            PAGE CONTENT
        ==================================================== */}

        <div className="flex-1 px-10 pb-12 pt-6 max-lg:px-7 max-md:px-5 max-sm:px-4 max-sm:pt-5">
          <div className="mx-auto w-full max-w-[1250px]">
            {/* ==================================================
                PAGE TITLE
            ================================================== */}

            <div className="mb-7">
              <div className="flex items-center gap-2 text-sm text-[#8a92aa]">
                <Link
                  href="/moderation"
                  className="transition-colors hover:text-[#0866e8]"
                >
                  Moderation
                </Link>

                <ChevronRight size={15} />

                <span className="font-medium text-[#0866e8]">Banned Users</span>
              </div>

              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-[42px] leading-tight font-bold tracking-[-1.5px] text-[#10164d] max-lg:text-4xl max-sm:text-[30px]">
                    Banned Users
                  </h1>

                  <p className="mt-1.5 text-[19px] text-[#10164d] max-sm:text-base">
                    Manage users restricted from commenting.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-[#eaf2ff] px-4 py-2 text-sm font-medium text-[#0866e8]">
                  <CircleSlash size={17} />

                  <span>
                    {users.length > 0
                      ? `${users.length}${hasNextPage ? "+" : ""} users loaded`
                      : "Comment restrictions"}
                  </span>
                </div>
              </div>
            </div>

            {/* ==================================================
                SEARCH
            ================================================== */}

            <div className="mb-7">
              <label htmlFor="banned-users-search" className="sr-only">
                Search banned users
              </label>

              <div className="relative">
                <Search
                  size={29}
                  strokeWidth={2}
                  className="pointer-events-none absolute top-1/2 left-6 -translate-y-1/2 text-[#10164d] max-sm:left-4"
                />

                <input
                  id="banned-users-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by name, email or user ID..."
                  autoComplete="off"
                  className="h-[60px] w-full rounded-[17px] border border-[#dce2ed] bg-white pr-14 pl-[82px] text-[18px] text-[#10164d] shadow-[0_1px_3px_rgba(16,22,77,0.02)] outline-none transition-all placeholder:text-[#969db6] focus:border-[#0866e8] focus:ring-3 focus:ring-[#0866e8]/10 max-sm:h-[54px] max-sm:pl-[55px] max-sm:text-sm"
                />

                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-5 -translate-y-1/2 rounded-full p-2 text-[#8b93a9] transition-colors hover:bg-[#edf2fa] hover:text-[#10164d]"
                  >
                    <X size={19} />
                  </button>
                )}
              </div>

              {isFetching && !isFetchingNextPage && !isPending && (
                <p className="mt-2 text-xs text-[#8a92aa]">
                  Updating results...
                </p>
              )}
            </div>

            {/* ==================================================
                USER LIST
            ================================================== */}

            <section
              aria-label="Banned users list"
              aria-busy={isPending || isFetchingNextPage}
              className="space-y-3.5"
            >
              {/* INITIAL LOADING */}

              {isPending && (
                <>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <BannedUserSkeleton key={index} />
                  ))}
                </>
              )}

              {/* INITIAL ERROR STATE */}

              {hasInitialError && (
                <div className="flex flex-col items-center justify-center rounded-[18px] border border-[#f2d5d5] bg-white px-6 py-14 text-center shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff0f0] text-[#dc2626]">
                    <AlertCircle size={27} />
                  </div>

                  <h2 className="mt-5 text-lg font-bold text-[#10164d]">
                    Unable to load banned users
                  </h2>

                  <p className="mt-2 max-w-md text-sm leading-6 text-[#7b83a0]">
                    {error instanceof Error
                      ? error.message
                      : "Something went wrong while fetching banned users. Please try again."}
                  </p>

                  <button
                    type="button"
                    onClick={handleRetry}
                    disabled={isFetching}
                    className="mt-6 flex h-11 items-center gap-2 rounded-xl bg-[#0866e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:opacity-60"
                  >
                    <RefreshCw
                      size={17}
                      className={isFetching ? "animate-spin" : ""}
                    />
                    Try again
                  </button>
                </div>
              )}

              {/* EMPTY STATE */}

              {!isPending && !hasInitialError && users.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-[18px] border border-[#e5eaf3] bg-white px-6 py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2ff] text-[#0866e8]">
                    {debouncedSearch ? (
                      <Search size={29} />
                    ) : (
                      <ShieldCheck size={30} />
                    )}
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-[#10164d]">
                    {debouncedSearch ? "No users found" : "No banned users"}
                  </h2>

                  <p className="mt-2 max-w-md text-sm leading-6 text-[#7b83a0]">
                    {debouncedSearch
                      ? "We couldn't find any banned users matching your search. Try another name, email or user ID."
                      : "There are currently no users with active comment restrictions. All users can participate in comment sections."}
                  </p>

                  {debouncedSearch && (
                    <button
                      type="button"
                      onClick={() => setSearchInput("")}
                      className="mt-5 rounded-xl bg-[#eaf2ff] px-5 py-2.5 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#dceaff]"
                    >
                      Clear search
                    </button>
                  )}
                </div>
              )}

              {/* BANNED USER CARDS */}

              {!isPending &&
                !hasInitialError &&
                users.map((user) => (
                  <BannedUserCard
                    key={user.userId}
                    user={user}
                    onUnban={handleOpenUnbanDialog}
                    isUnbanning={
                      unbanMutation.isPending &&
                      unbanMutation.variables?.userId === user.userId
                    }
                  />
                ))}

              {/* NEXT PAGE LOADING SKELETONS */}

              {isFetchingNextPage && (
                <>
                  {Array.from({ length: 2 }).map((_, index) => (
                    <BannedUserSkeleton key={`next-${index}`} />
                  ))}
                </>
              )}

              {/* NEXT PAGE ERROR */}

              {!hasInitialError && isFetchNextPageError && users.length > 0 && (
                <div className="flex flex-col items-center justify-center rounded-[18px] border border-[#f2d5d5] bg-white px-6 py-8 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff0f0] text-[#dc2626]">
                    <AlertCircle size={23} />
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#10164d]">
                    Unable to load more users
                  </h3>

                  <p className="mt-1 max-w-md text-sm leading-6 text-[#7b83a0]">
                    Your previously loaded users are still available. Please try
                    loading the next page again.
                  </p>

                  <button
                    type="button"
                    onClick={handleRetryNextPage}
                    disabled={isFetchingNextPage}
                    className="mt-4 flex h-10 items-center gap-2 rounded-xl bg-[#0866e8] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:opacity-60"
                  >
                    <RefreshCw size={16} />
                    Retry loading more
                  </button>
                </div>
              )}

              {/* INFINITE SCROLL OBSERVER */}

              {!isPending &&
                !hasInitialError &&
                !isFetchNextPageError &&
                hasNextPage && (
                  <div
                    ref={loadMoreRef}
                    aria-hidden="true"
                    className="h-8 w-full"
                  />
                )}

              {/* END OF LIST */}

              {!isPending &&
                !hasInitialError &&
                users.length > 0 &&
                !hasNextPage && (
                  <div className="flex items-center justify-center gap-2 py-8 text-sm text-[#8991a8]">
                    <CheckCircle2 size={18} className="text-[#159653]" />

                    <span>You&apos;ve reached the end of the list.</span>
                  </div>
                )}

              {/* LOAD MORE INDICATOR */}

              {isFetchingNextPage && (
                <div
                  className="flex items-center justify-center gap-3 py-5"
                  role="status"
                  aria-live="polite"
                >
                  <LoaderCircle
                    size={25}
                    className="animate-spin text-[#0866e8]"
                  />

                  <span className="text-sm font-medium text-[#10164d]">
                    Loading more users...
                  </span>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* ======================================================
          TOAST NOTIFICATIONS
      ====================================================== */}

      <div
        aria-label="Notifications"
        className="pointer-events-none fixed top-5 right-5 z-[120] flex w-[calc(100%-40px)] max-w-[390px] flex-col gap-3"
      >
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={dismissToast} />
        ))}
      </div>

      {/* ======================================================
          UNBAN CONFIRMATION DIALOG
      ====================================================== */}

      {selectedUser && (
        <UnbanConfirmationDialog
          user={selectedUser}
          reason={unbanReason}
          setReason={setUnbanReason}
          onCancel={handleCloseUnbanDialog}
          onConfirm={handleConfirmUnban}
          isPending={unbanMutation.isPending}
        />
      )}
    </div>
  );
}
