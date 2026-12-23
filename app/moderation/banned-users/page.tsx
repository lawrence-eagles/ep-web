"use client";

import { BannedUser, ToastStateBannedUsers } from "@/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Link from "next/link";

import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  CircleSlash,
  LoaderCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

import { useFetchBannedUsers } from "@/hooks/useFetchBannedUsers";
import { useUnbanUser } from "@/hooks/useUnbanUser";

import BannedUserCard from "@/components/moderation/moderationBannedUsers/BannedUserCard";
import BannedUserSkeleton from "@/components/moderation/moderationBannedUsers/BannedUserSkeleton";
import Toast from "@/components/moderation/moderationBannedUsers/Toast";
import UnbanConfirmationDialog from "@/components/moderation/moderationBannedUsers/UnbanConfirmationDialog";

// ============================================================
// CONFIGURATION
// ============================================================

const SEARCH_DEBOUNCE = 350;

// ============================================================
// MAIN PAGE
// ============================================================

export default function BannedUsers() {
  // ----------------------------------------------------------
  // STATE
  // ----------------------------------------------------------

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedUser, setSelectedUser] = useState<BannedUser | null>(null);

  const [unbanReason, setUnbanReason] = useState("");

  const [toasts, setToasts] = useState<ToastStateBannedUsers[]>([]);

  const toastIdRef = useRef(0);

  const loadMoreRef = useRef<HTMLDivElement>(null);

  // ----------------------------------------------------------
  // TOAST HANDLER
  // ----------------------------------------------------------

  const showToast = useCallback(
    (type: ToastStateBannedUsers["type"], message: string) => {
      const id = ++toastIdRef.current;

      setToasts((previous) => [...previous.slice(-2), { id, type, message }]);
    },
    [],
  );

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
  } = useFetchBannedUsers(debouncedSearch);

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

  const unbanMutation = useUnbanUser(
    users,
    setSelectedUser,
    setUnbanReason,
    showToast,
  );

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

    // Stop automatic pagination while any query request is active.
    // This prevents fetchNextPage from cancelling a background refresh
    // because TanStack Query defaults cancelRefetch to true.
    //
    // Also stop automatic pagination after a next-page error.
    // The user can explicitly retry instead.

    if (
      !target ||
      !hasNextPage ||
      isFetching ||
      isFetchingNextPage ||
      hasInitialError ||
      isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          hasNextPage &&
          !isFetching &&
          !isFetchingNextPage
        ) {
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
    isFetching,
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
    if (isFetching || isFetchingNextPage || !hasNextPage) return;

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

              {!isPending &&
                !hasInitialError &&
                users.length === 0 &&
                !hasNextPage && (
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

              {!hasInitialError && isFetchNextPageError && (
                <div className="flex flex-col items-center justify-center rounded-[18px] border border-[#f2d5d5] bg-white px-6 py-8 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff0f0] text-[#dc2626]">
                    <AlertCircle size={23} />
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#10164d]">
                    Unable to load more users
                  </h3>

                  <p className="mt-1 max-w-md text-sm leading-6 text-[#7b83a0]">
                    {users.length > 0
                      ? "Your previously loaded users are still available. Please try loading the next page again."
                      : "No users could be displayed because loading the next page failed. Please try again."}
                  </p>

                  <button
                    type="button"
                    onClick={handleRetryNextPage}
                    disabled={isFetching || isFetchingNextPage}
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

                    <span>You've reached the end of the list.</span>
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
