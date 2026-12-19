"use client";

import type { ModerationReport, StatusFilter, TargetFilter } from "@/types";
import { statusFilters, targetTypeOptions } from "@/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useModerationQueueInfinitScroll } from "@/hooks/useModerationQueueInfinitScroll";

import { useQueryClient } from "@tanstack/react-query";

import {
  ChevronDown,
  Search,
  Loader2,
  AlertCircle,
  RefreshCw,
  X,
} from "lucide-react";

import { getReportTitle } from "@/lib/moderationQueue/helpers";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ReportCard from "@/components/moderation/moderationQueue/ReportCard";
import ReportSkeleton from "@/components/moderation/moderationQueue/ReportSkeleton";
import ReportsError from "@/components/moderation/moderationQueue/ReportsError";
import ReportsEmptyState from "@/components/moderation/moderationQueue/ReportsEmptyState";
import ModerationHeader from "@/components/moderation/moderationQueue/ModerationHeader";

// ============================================================
// CONFIGURATION
// ============================================================

const REPORTS_QUERY_KEY = ["moderation", "reports"] as const;

// ============================================================
// MAIN PAGE
// ============================================================

export default function ReportsQueue() {
  const queryClient = useQueryClient();

  const [activeStatus, setActiveStatus] = useState<StatusFilter>("all");

  const [activeTarget, setActiveTarget] = useState<TargetFilter>("all");

  const reportsQuery = useModerationQueueInfinitScroll(
    activeStatus,
    activeTarget,
  );

  const [search, setSearch] = useState("");

  const observerRef = useRef<HTMLDivElement | null>(null);

  // ----------------------------------------------------------
  // FLATTEN REPORT PAGES
  // ----------------------------------------------------------

  const allReports = useMemo(() => {
    const reports =
      reportsQuery.data?.pages.flatMap((page) => page.reports) ?? [];

    // Defensive deduplication in case a report appears
    // in more than one fetched page.
    const uniqueReports = new Map<string, ModerationReport>();

    for (const report of reports) {
      uniqueReports.set(report.id, report);
    }

    return Array.from(uniqueReports.values());
  }, [reportsQuery.data]);

  // ----------------------------------------------------------
  // CLIENT-SIDE SEARCH
  //
  // The supplied backend controller does not accept
  // a search parameter. Therefore search is performed
  // against reports currently loaded in the browser.
  // ----------------------------------------------------------

  const filteredReports = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) {
      return allReports;
    }

    return allReports.filter((report) => {
      const searchableValues = [
        getReportTitle(report),
        report.reason,
        report.details ?? "",
        report.targetType,
        report.status,
        report.targetId,
        report.reporterId,
        report.id,
      ];

      return searchableValues.some((value) =>
        value.toLowerCase().includes(searchTerm),
      );
    });
  }, [allReports, search]);

  // ----------------------------------------------------------
  // INFINITE SCROLL
  // ----------------------------------------------------------

  const hasActiveSearch = search.trim().length > 0;

  const loadMore = useCallback(() => {
    if (
      reportsQuery.hasNextPage &&
      !reportsQuery.isFetchingNextPage &&
      !reportsQuery.isFetching &&
      !reportsQuery.isFetchNextPageError
    ) {
      void reportsQuery.fetchNextPage();
    }
  }, [
    reportsQuery.hasNextPage,
    reportsQuery.isFetchingNextPage,
    reportsQuery.isFetching,
    reportsQuery.isFetchNextPageError,
    reportsQuery.fetchNextPage,
  ]);

  // ----------------------------------------------------------
  // INTERSECTION OBSERVER
  // ----------------------------------------------------------

  useEffect(() => {
    const element = observerRef.current;

    if (!element) return;

    // Automatic loading is disabled during search.
    // Users can manually load additional pages instead.
    if (
      hasActiveSearch ||
      !reportsQuery.hasNextPage ||
      reportsQuery.isFetchingNextPage ||
      reportsQuery.isFetching ||
      reportsQuery.isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [
    loadMore,
    hasActiveSearch,
    reportsQuery.hasNextPage,
    reportsQuery.isFetchingNextPage,
    reportsQuery.isFetching,
    reportsQuery.isFetchNextPageError,
  ]);

  // ----------------------------------------------------------
  // FILTER HANDLERS
  // ----------------------------------------------------------

  const handleStatusChange = (status: StatusFilter) => {
    setActiveStatus(status);
  };

  const handleTargetChange = (target: TargetFilter) => {
    setActiveTarget(target);
  };

  const clearSearch = () => {
    setSearch("");
  };

  // ----------------------------------------------------------
  // REFRESH
  // ----------------------------------------------------------

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({
      queryKey: REPORTS_QUERY_KEY,
    });
  };

  // ----------------------------------------------------------
  // INITIAL LOADING
  // ----------------------------------------------------------

  const initialLoading = reportsQuery.isPending;

  const initialError = reportsQuery.isError && !reportsQuery.data;

  // ----------------------------------------------------------
  // REFRESH ERROR
  //
  // Preserve existing reports while displaying a warning
  // when a background refresh fails.
  // ----------------------------------------------------------

  const refreshError =
    reportsQuery.isRefetchError && Boolean(reportsQuery.data);

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f1f5ff] text-[#10164d]">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <ModerationSidebar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="min-w-0 flex-1">
        {/* HEADER */}

        <ModerationHeader />

        {/* CONTENT */}

        <section className="px-8 pb-12 max-md:px-5 max-sm:px-3">
          {/* PAGE TITLE */}

          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-[48px] leading-tight font-bold tracking-[-1.5px] text-[#10164d] max-lg:text-[38px] max-sm:text-[29px]">
                Reports Queue
              </h1>

              <p className="mt-1 text-[20px] text-[#10164d] max-sm:text-[14px]">
                Review and manage user reports across Eaglespress.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={reportsQuery.isFetching}
              aria-label="Refresh reports"
              title="Refresh reports"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dce5f4] bg-white text-[#0866e8] transition-colors hover:bg-[#eaf2ff] disabled:opacity-50"
            >
              <RefreshCw
                size={19}
                className={reportsQuery.isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>

          {/* =================================================
              STATUS FILTERS
          ================================================= */}

          <div
            role="tablist"
            aria-label="Filter reports by status"
            className="mb-4 grid grid-cols-5 gap-3 max-md:gap-2 max-sm:grid-cols-2"
          >
            {statusFilters.map((filter) => {
              const active = activeStatus === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleStatusChange(filter.value)}
                  className={`flex h-[49px] items-center justify-center rounded-[15px] border px-2 text-[17px] font-medium transition-all duration-200 max-sm:text-[14px] ${
                    active
                      ? "border-[#0866e8] bg-[#0866e8] text-white shadow-sm"
                      : "border-[#e4eaf5] bg-white text-[#10164d] hover:border-[#a9c9fa] hover:bg-[#f8faff]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* =================================================
              SEARCH AND TYPE FILTER
          ================================================= */}

          <div className="mb-5 flex gap-4 max-sm:flex-col">
            {/* TARGET TYPE */}

            <div className="relative w-[220px] shrink-0 max-sm:w-full">
              <select
                aria-label="Filter reports by type"
                value={activeTarget}
                onChange={(event) =>
                  handleTargetChange(event.target.value as TargetFilter)
                }
                className="h-[49px] w-full appearance-none rounded-[14px] border border-[#e3e9f3] bg-white px-5 pr-11 text-[16px] font-medium text-[#10164d] outline-none transition-colors focus:border-[#0866e8]"
              >
                {targetTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={20}
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#10164d]"
              />
            </div>

            {/* SEARCH */}

            <div className="relative flex-1">
              <Search
                size={23}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-[#10164d]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search reports..."
                aria-label="Search reports"
                className="h-[49px] w-full rounded-[14px] border border-[#e3e9f3] bg-white py-3 pr-12 pl-14 text-[16px] text-[#10164d] outline-none placeholder:text-[#69708e] transition-colors focus:border-[#0866e8]"
              />

              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full p-1 text-[#69708e] hover:bg-[#edf2fb]"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          {/* =================================================
              REPORTS LIST
          ================================================= */}

          <div className="flex flex-col gap-3">
            {/* INITIAL LOADING */}

            {initialLoading && (
              <>
                {Array.from({ length: 6 }, (_, index) => (
                  <ReportSkeleton key={index} />
                ))}
              </>
            )}

            {/* INITIAL ERROR */}

            {initialError && (
              <ReportsError
                message={
                  reportsQuery.error instanceof Error
                    ? reportsQuery.error.message
                    : "Something went wrong while loading reports."
                }
                onRetry={() => {
                  void reportsQuery.refetch();
                }}
              />
            )}

            {/* REFRESH ERROR */}

            {refreshError && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    size={21}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-[#10164d]">
                      Unable to refresh reports.
                    </p>

                    <p className="mt-1 text-sm text-[#69708e]">
                      Showing previously loaded reports. Please try refreshing
                      again.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    void reportsQuery.refetch();
                  }}
                  disabled={reportsQuery.isFetching}
                  className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-semibold text-[#10164d] transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50 sm:self-center"
                >
                  <RefreshCw
                    size={15}
                    className={reportsQuery.isFetching ? "animate-spin" : ""}
                  />
                  Retry refresh
                </button>
              </div>
            )}

            {/* EMPTY STATE */}

            {!initialLoading &&
              !initialError &&
              filteredReports.length === 0 && (
                <ReportsEmptyState
                  hasSearch={search.trim().length > 0}
                  onClear={clearSearch}
                />
              )}

            {/* REPORT CARDS */}

            {!initialLoading &&
              !initialError &&
              filteredReports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}

            {/* =================================================
                INFINITE SCROLL OBSERVER

                Keep the sentinel mounted even when search
                returns no matching reports. This ensures
                the observer can reconnect when search clears.

                Automatic loading is disabled during search.
            ================================================= */}

            {!initialLoading && !initialError && (
              <div
                ref={observerRef}
                aria-hidden="true"
                className="h-2 w-full"
              />
            )}

            {/* MANUAL LOAD MORE DURING SEARCH */}

            {hasActiveSearch &&
              reportsQuery.hasNextPage &&
              !initialLoading &&
              !initialError &&
              !reportsQuery.isFetchingNextPage &&
              !reportsQuery.isFetchNextPageError && (
                <div className="flex justify-center py-5">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={reportsQuery.isFetching}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0866e8] bg-white px-6 py-3 text-[15px] font-semibold text-[#0866e8] transition-colors hover:bg-[#eaf2ff] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Load more reports
                  </button>
                </div>
              )}

            {/* LOADING MORE */}

            {reportsQuery.isFetchingNextPage && (
              <div className="flex items-center justify-center gap-3 py-7 text-[#10164d]">
                <Loader2 size={28} className="animate-spin text-[#0866e8]" />

                <span className="text-[17px] font-medium">
                  Loading more reports...
                </span>
              </div>
            )}

            {/* NEXT PAGE ERROR */}

            {reportsQuery.isFetchNextPageError && (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-red-100 bg-white p-6 text-center">
                <AlertCircle size={24} className="text-red-500" />

                <p className="text-sm text-[#69708e]">
                  Unable to load more reports.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    void reportsQuery.fetchNextPage();
                  }}
                  className="rounded-full bg-[#0866e8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0755c5]"
                >
                  Retry loading
                </button>
              </div>
            )}

            {/* END OF RESULTS */}

            {!initialLoading &&
              !initialError &&
              allReports.length > 0 &&
              !reportsQuery.hasNextPage &&
              !reportsQuery.isFetchingNextPage && (
                <p className="py-7 text-center text-sm text-[#69708e]">
                  You've reached the end of the reports.
                </p>
              )}
          </div>
        </section>
      </main>
    </div>
  );
}
