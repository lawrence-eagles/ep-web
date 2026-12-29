"use client";

import type { WaitlistSubscriberStatus, SubscriberFilters } from "@/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Link from "next/link";

import {
  Users,
  CheckCircle2,
  Clock3,
  CircleMinus,
  AlertCircle,
  Search,
  ChevronDown,
  RefreshCw,
  Loader2,
  X,
  UsersRound,
  Mail,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import StatusBadge from "@/components/waitlist/subscribers/StatusBadge";
import StatCard from "@/components/waitlist/subscribers/StatCard";
import TableSkeleton from "@/components/waitlist/subscribers/TableSkeleton";
import ErrorState from "@/components/waitlist/subscribers/ErrorState";
import EmptyState from "@/components/waitlist/subscribers/EmptyState";

import { useWaitlistSubscribersStats } from "@/hooks/useWaitlistSubscribersStats";
import { useWaitlistSubscribersFetch } from "@/hooks/useWaitlistSubscribersFetch";

import {
  formatDate,
  formatNumber,
  formatSource,
} from "@/lib/waitlistSubscribers/helpers";

// ============================================================
// PAGE: WAITLIST SUBSCRIBERS
// ============================================================

export default function WaitlistSubscribers() {
  // ----------------------------------------------------------
  // SEARCH AND FILTER STATE
  // ----------------------------------------------------------

  const [searchInput, setSearchInput] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    WaitlistSubscriberStatus | "all"
  >("all");

  // ----------------------------------------------------------
  // DEBOUNCE SEARCH
  // ----------------------------------------------------------

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 350);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [searchInput]);

  // ----------------------------------------------------------
  // FILTERS
  // ----------------------------------------------------------

  const filters = useMemo<SubscriberFilters>(
    () => ({
      search: debouncedSearch,
      status: statusFilter,
    }),
    [debouncedSearch, statusFilter],
  );

  // ----------------------------------------------------------
  // WAITLIST STATISTICS QUERY
  // ----------------------------------------------------------

  const {
    data: stats,
    isPending: statsLoading,
    isError: statsError,
    error: statsErrorObject,
    refetch: refetchStats,
    isFetching: statsFetching,
  } = useWaitlistSubscribersStats();

  // ----------------------------------------------------------
  // SUBSCRIBERS INFINITE QUERY
  // ----------------------------------------------------------

  const {
    data,
    isPending,
    isLoadingError,
    isFetchNextPageError,
    isRefetchError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
    refetch,
  } = useWaitlistSubscribersFetch(filters);

  // ----------------------------------------------------------
  // FLATTEN SUBSCRIBER PAGES
  // ----------------------------------------------------------

  const subscribers = useMemo(() => {
    return data?.pages.flatMap((page) => page.data) ?? [];
  }, [data]);

  // ----------------------------------------------------------
  // INFINITE SCROLL
  // ----------------------------------------------------------

  const observerTarget = useRef<HTMLDivElement | null>(null);

  const loadMoreSubscribers = useCallback(() => {
    if (
      hasNextPage &&
      !isFetchingNextPage &&
      !isFetching &&
      !isFetchNextPageError
    ) {
      void fetchNextPage();
    }
  }, [
    hasNextPage,
    isFetchingNextPage,
    isFetching,
    isFetchNextPageError,
    fetchNextPage,
  ]);

  useEffect(() => {
    const target = observerTarget.current;

    if (
      !target ||
      !hasNextPage ||
      isPending ||
      isLoadingError ||
      isFetchingNextPage ||
      isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry?.isIntersecting) {
          loadMoreSubscribers();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [
    hasNextPage,
    isPending,
    isLoadingError,
    isFetchingNextPage,
    isFetchNextPageError,
    loadMoreSubscribers,
    subscribers.length,
  ]);

  // ----------------------------------------------------------
  // CLEAR FILTERS
  // ----------------------------------------------------------

  const hasActiveFilters =
    searchInput.trim().length > 0 || statusFilter !== "all";

  const clearFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setStatusFilter("all");
  };

  // ----------------------------------------------------------
  // REFRESH ALL DATA
  // ----------------------------------------------------------

  const refreshData = () => {
    void refetch();
    void refetchStats();
  };

  // ----------------------------------------------------------
  // STATISTICS CARDS
  // ----------------------------------------------------------

  const statCards = [
    {
      label: "Total Subscribers",
      value: stats?.total,
      icon: Users,
      iconClassName: "bg-[#e5efff] text-[#0866e8]",
    },
    {
      label: "Confirmed",
      value: stats?.confirmed,
      icon: CheckCircle2,
      iconClassName: "bg-[#dcfce9] text-[#16ae70]",
    },
    {
      label: "Pending",
      value: stats?.pending,
      icon: Clock3,
      iconClassName: "bg-[#fff3d1] text-[#e9a817]",
    },
    {
      label: "Unsubscribed",
      value: stats?.unsubscribed,
      icon: CircleMinus,
      iconClassName: "bg-[#edf0f3] text-[#9299a5]",
    },
    {
      label: "Bounced",
      value: stats?.bounced,
      icon: AlertCircle,
      iconClassName: "bg-[#fee6e8] text-[#ed4755]",
    },
  ];

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#edf3ff] p-2.5 sm:p-3.5 md:p-4">
      {/* ======================================================
          MAIN APPLICATION CONTAINER
      ====================================================== */}

      <div className="flex min-h-[calc(100vh-20px)] w-full overflow-hidden rounded-[20px] border border-[#e0e7f3] bg-[#f8faff] shadow-[0_2px_8px_rgba(16,22,77,0.04)] sm:min-h-[calc(100vh-28px)] md:min-h-[calc(100vh-32px)]">
        {/* ====================================================
            SIDEBAR
        ==================================================== */}

        <ModerationSidebar />

        {/* ====================================================
            MAIN CONTENT
        ==================================================== */}

        <main className="flex min-w-0 flex-1 flex-col">
          {/* Header */}

          <ModerationHeader />

          {/* ==================================================
              PAGE CONTENT
          ================================================== */}

          <div className="flex-1 px-4 pb-10 sm:px-6 md:px-7 lg:px-8">
            {/* =================================================
                PAGE TITLE
            ================================================= */}

            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[#10164d] sm:text-4xl lg:text-[42px]">
                  Subscribers
                </h1>

                <p className="mt-2 text-sm text-[#10164d] sm:text-base">
                  Manage your waitlist subscribers.
                </p>
              </div>

              {/* Refresh */}

              <button
                type="button"
                onClick={refreshData}
                disabled={isFetching || statsFetching}
                aria-label="Refresh subscriber data"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2e8f3] bg-white text-[#0866e8] transition-colors hover:bg-[#edf3ff] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={19}
                  className={isFetching || statsFetching ? "animate-spin" : ""}
                />
              </button>
            </div>

            {/* =================================================
                STATISTICS CARDS
            ================================================= */}

            <section
              aria-label="Waitlist statistics"
              className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5 xl:gap-4"
            >
              {statCards.map((stat) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                  iconClassName={stat.iconClassName}
                  loading={statsLoading}
                />
              ))}
            </section>

            {/* Statistics error */}

            {statsError && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#fecaca] bg-[#fff5f5] px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-[#b42332]">
                  <AlertCircle size={18} />

                  <span>
                    {statsErrorObject.message ||
                      "Unable to load waitlist statistics."}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => void refetchStats()}
                  className="text-sm font-semibold text-[#0866e8] hover:underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* =================================================
                SEARCH AND FILTERS
            ================================================= */}

            <section
              aria-label="Search and filter subscribers"
              className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              {/* Search */}

              <div className="relative min-w-0 flex-1 sm:max-w-[460px]">
                <Search
                  size={22}
                  strokeWidth={2}
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#0866e8]"
                />

                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by email address..."
                  aria-label="Search subscribers by email address"
                  className="h-[54px] w-full rounded-xl border border-[#dce4f2] bg-white pr-11 pl-12 text-sm text-[#10164d] shadow-sm outline-none transition-all placeholder:text-[#7d8499] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
                />

                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-4 -translate-y-1/2 text-[#9299a5] transition-colors hover:text-[#0866e8]"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              {/* Status Filter */}

              <div className="relative w-full sm:w-[205px]">
                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value as WaitlistSubscriberStatus | "all",
                    )
                  }
                  aria-label="Filter subscribers by status"
                  className="h-[54px] w-full appearance-none rounded-xl border border-[#dce4f2] bg-white px-4 pr-11 text-sm font-medium text-[#10164d] shadow-sm outline-none transition-all focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="unsubscribed">Unsubscribed</option>
                  <option value="bounced">Bounced</option>
                </select>

                <ChevronDown
                  size={20}
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#0866e8]"
                />
              </div>

              {/* Clear Filters */}

              <div className="flex flex-1 items-center justify-start sm:justify-end">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#0866e8] transition-colors hover:text-[#064eb4]"
                  >
                    <X size={16} />
                    Clear Filters
                  </button>
                )}
              </div>
            </section>

            {/* =================================================
                SUBSCRIBERS TABLE
            ================================================= */}

            <section
              aria-label="Subscribers list"
              className="overflow-hidden rounded-2xl border border-[#e1e8f4] bg-white shadow-[0_2px_8px_rgba(16,22,77,0.04)]"
            >
              {/* Table top information */}

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e9edf5] px-5 py-4">
                <div className="flex items-center gap-2">
                  <UsersRound size={19} className="text-[#0866e8]" />

                  <h2 className="text-sm font-semibold text-[#10164d]">
                    All Subscribers
                  </h2>
                </div>

                {!isPending && !isLoadingError && (
                  <span className="text-xs font-medium text-[#7d8499]">
                    {formatNumber(subscribers.length)}
                    {hasNextPage ? "+" : ""} subscribers loaded
                  </span>
                )}
              </div>

              {/* =================================================
                  INITIAL LOADING
              ================================================= */}

              {isPending && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1050px] border-collapse text-left">
                    <thead>
                      <tr className="bg-[#edf3ff]">
                        {[
                          "Email",
                          "Status",
                          "Source",
                          "Consent Date",
                          "Confirmed Date",
                          "Joined",
                          "Actions",
                        ].map((heading) => (
                          <th
                            key={heading}
                            className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      <TableSkeleton />
                    </tbody>
                  </table>
                </div>
              )}

              {/* =================================================
                  INITIAL LOADING ERROR
              ================================================= */}

              {isLoadingError && (
                <ErrorState
                  message={
                    error?.message ||
                    "Unable to load subscribers. Please try again."
                  }
                  onRetry={() => void refetch()}
                />
              )}

              {/* =================================================
                  REFRESH ERROR

                  IMPORTANT:
                  This is deliberately outside the nonempty
                  subscribers branch so it also appears when
                  cached results contain zero subscribers.
              ================================================= */}

              {!isPending && isRefetchError && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-[#fecaca] bg-[#fff5f5] px-5 py-3"
                >
                  <p className="text-sm text-[#b42332]">
                    Unable to refresh subscriber data. Showing previously loaded
                    results.
                  </p>

                  <button
                    type="button"
                    onClick={() => void refetch()}
                    className="text-sm font-semibold text-[#0866e8] hover:underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* =================================================
                  EMPTY STATE
              ================================================= */}

              {!isPending && !isLoadingError && subscribers.length === 0 && (
                <EmptyState
                  searching={Boolean(searchInput || statusFilter !== "all")}
                />
              )}

              {/* =================================================
                  SUBSCRIBERS DATA
              ================================================= */}

              {!isPending && !isLoadingError && subscribers.length > 0 && (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] border-collapse text-left">
                      {/* Table Header */}

                      <thead>
                        <tr className="bg-[#edf3ff]">
                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Email
                          </th>

                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Status
                          </th>

                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Source
                          </th>

                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Consent Date
                          </th>

                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Confirmed Date
                          </th>

                          <th className="px-5 py-5 text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Joined
                          </th>

                          <th className="px-5 py-5 text-center text-sm font-semibold whitespace-nowrap text-[#10164d]">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      {/* Table Body */}

                      <tbody>
                        {subscribers.map((subscriber) => (
                          <tr
                            key={subscriber.id}
                            className="border-b border-[#e9edf5] transition-colors last:border-b-0 hover:bg-[#f8faff]"
                          >
                            {/* Email */}

                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#edf3ff] text-[#0866e8]">
                                  <Mail size={17} />
                                </div>

                                <span
                                  className="max-w-[250px] truncate text-sm font-medium text-[#0866e8]"
                                  title={subscriber.email}
                                >
                                  {subscriber.email}
                                </span>
                              </div>
                            </td>

                            {/* Status */}

                            <td className="px-5 py-4">
                              <StatusBadge status={subscriber.status} />
                            </td>

                            {/* Source */}

                            <td className="px-5 py-4 text-sm whitespace-nowrap text-[#10164d]">
                              {formatSource(subscriber.source)}
                            </td>

                            {/* Consent Date */}

                            <td className="px-5 py-4 text-sm whitespace-nowrap text-[#10164d]">
                              {formatDate(subscriber.consentAt)}
                            </td>

                            {/* Confirmed Date */}

                            <td className="px-5 py-4 text-sm whitespace-nowrap text-[#10164d]">
                              {formatDate(subscriber.confirmedAt)}
                            </td>

                            {/* Joined */}

                            <td className="px-5 py-4 text-sm whitespace-nowrap text-[#10164d]">
                              {formatDate(subscriber.createdAt)}
                            </td>

                            {/* Actions */}

                            <td className="px-5 py-4 text-center">
                              <Link
                                href={`/waitlist/subscribers/${encodeURIComponent(
                                  subscriber.id,
                                )}`}
                                aria-label={`View subscriber ${subscriber.email}`}
                                className="inline-flex min-w-[78px] items-center justify-center rounded-full border border-[#8ab4f5] px-4 py-2 text-sm font-semibold text-[#0866e8] transition-all hover:border-[#0866e8] hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8]"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* =================================================
                          INFINITE SCROLL FOOTER
                    ================================================= */}

                  <div
                    ref={observerTarget}
                    className="flex min-h-[76px] items-center justify-center border-t border-[#e9edf5] px-5 py-5"
                  >
                    {/* Loading next page */}

                    {isFetchingNextPage && (
                      <div
                        className="flex items-center gap-3 text-sm font-semibold text-[#0866e8]"
                        role="status"
                        aria-live="polite"
                      >
                        <Loader2 size={24} className="animate-spin" />
                        Loading more subscribers...
                      </div>
                    )}

                    {/* Next page error */}

                    {isFetchNextPageError && (
                      <div
                        className="flex flex-wrap items-center justify-center gap-3"
                        role="alert"
                      >
                        <p className="text-sm text-[#dc3545]">
                          Unable to load more subscribers.
                        </p>

                        <button
                          type="button"
                          onClick={() => void fetchNextPage()}
                          disabled={isFetching}
                          className="text-sm font-semibold text-[#0866e8] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Try Again
                        </button>
                      </div>
                    )}

                    {/* More subscribers available */}

                    {hasNextPage &&
                      !isFetchingNextPage &&
                      !isFetchNextPageError && (
                        <button
                          type="button"
                          onClick={loadMoreSubscribers}
                          disabled={isFetching}
                          className="rounded-xl border border-[#8ab4f5] px-5 py-2.5 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf3ff] disabled:opacity-50"
                        >
                          Load More Subscribers
                        </button>
                      )}

                    {/* All subscribers loaded */}

                    {!hasNextPage &&
                      !isFetchingNextPage &&
                      !isFetchNextPageError && (
                        <p className="text-sm font-medium text-[#9299a5]">
                          You've reached the end of the subscriber list.
                        </p>
                      )}
                  </div>
                </>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
