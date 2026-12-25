"use client";

import type { ModerationHistoryFilters } from "@/types";
import { useQueryClient } from "@tanstack/react-query";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  Filter,
  LoaderCircle,
  RefreshCw,
  Search,
  X,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import ModeratorAvatar from "@/components/moderation/moderationHistory/ModeratorAvatar";
import FilterSelect from "@/components/moderation/moderationHistory/FilterSelect";
import HistorySkeleton from "@/components/moderation/moderationHistory/HistorySkeleton";
import EmptyHistory from "@/components/moderation/moderationHistory/EmptyHistory";

import { useFetchModerationHistory } from "@/hooks/useFetchModerationHistory";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import {
  formatActionType,
  getErrorMessage,
  truncateId,
  formatDate,
  formatTime,
  formatDateTime,
} from "@/lib/moderationHistory/helper";

// ============================================================
// STABLE FILTER OPTIONS
// ============================================================

const ACTION_TYPE_OPTIONS = [
  "comment_deleted",
  "comment_hidden",
  "comment_unhidden",
  "comment_restored",
  "user_banned",
  "user_unbanned",
  "user_blocked",
  "user_unblocked",
  "report_reviewed",
  "report_resolved",
  "report_dismissed",
  "content_removed",
  "content_restored",
].map((value) => ({
  value,
  label: formatActionType(value),
}));

const TARGET_TYPE_OPTIONS = ["post", "comment", "user"].map((value) => ({
  value,
  label: value.charAt(0).toUpperCase() + value.slice(1),
}));

// ============================================================
// AUTHORIZATION ERROR DETECTION
// ============================================================

function getHttpStatus(error: unknown): number | undefined {
  if (!error || typeof error !== "object") {
    return undefined;
  }

  const candidate = error as {
    status?: unknown;
    statusCode?: unknown;
    response?: {
      status?: unknown;
    };
  };

  const status =
    candidate.status ?? candidate.statusCode ?? candidate.response?.status;

  return typeof status === "number" ? status : undefined;
}

// ============================================================
// AUTHORIZATION DENIAL TYPE
// ============================================================

type AuthorizationDenial = {
  status: 401 | 403;
  timestamp: number;
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function History() {
  const queryClient = useQueryClient();

  // ----------------------------------------------------------
  // FILTER STATES
  // ----------------------------------------------------------

  const [search, setSearch] = useState("");
  const [actionType, setActionType] = useState("");
  const [targetType, setTargetType] = useState("");
  const [moderatorId, setModeratorId] = useState("");
  const [commentId, setCommentId] = useState("");
  const [reportId, setReportId] = useState("");

  // ----------------------------------------------------------
  // AUTHORIZATION DENIAL STATE
  // ----------------------------------------------------------

  /**
   * Stores both the original authorization status and the time
   * the denial occurred.
   *
   * The status remains available even when:
   * - The query is removed from React Query's cache.
   * - The user changes filters.
   * - A later request returns a different error.
   *
   * The denial is cleared only after a successful fresh recovery.
   */
  const [authorizationDenial, setAuthorizationDenial] =
    useState<AuthorizationDenial | null>(null);

  /**
   * Indicates that the user explicitly requested recovery.
   *
   * Automatic fetching stays disabled during an authorization
   * denial. This flag temporarily enables the query while the
   * explicit recovery request is running.
   */
  const [isRecoveryRequested, setIsRecoveryRequested] = useState(false);

  // ----------------------------------------------------------
  // MODERATOR OPTIONS CACHE
  // ----------------------------------------------------------

  const [knownModerators, setKnownModerators] = useState<Map<string, string>>(
    () => new Map(),
  );

  // ----------------------------------------------------------
  // METADATA EXPANSION
  // ----------------------------------------------------------

  const [expandedRows, setExpandedRows] = useState<Set<string>>(
    () => new Set(),
  );

  // ----------------------------------------------------------
  // INFINITE SCROLL REFS
  // ----------------------------------------------------------

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // ----------------------------------------------------------
  // DEBOUNCED FILTER VALUES
  // ----------------------------------------------------------

  const debouncedSearch = useDebouncedValue(search, 400);
  const debouncedCommentId = useDebouncedValue(commentId, 400);
  const debouncedReportId = useDebouncedValue(reportId, 400);

  // ----------------------------------------------------------
  // FILTER OBJECT
  // ----------------------------------------------------------

  const filters = useMemo<ModerationHistoryFilters>(
    () => ({
      search: debouncedSearch.trim(),
      actionType,
      targetType,
      moderatorId,
      commentId: debouncedCommentId.trim(),
      reportId: debouncedReportId.trim(),
    }),
    [
      debouncedSearch,
      actionType,
      targetType,
      moderatorId,
      debouncedCommentId,
      debouncedReportId,
    ],
  );

  // ----------------------------------------------------------
  // QUERY ENABLEMENT
  // ----------------------------------------------------------

  /**
   * Prevent automatic requests while an authorization denial
   * is active.
   *
   * The only exception is an explicitly requested recovery.
   */
  const queryEnabled = authorizationDenial === null || isRecoveryRequested;

  // ----------------------------------------------------------
  // REACT QUERY 5: INFINITE QUERY
  // ----------------------------------------------------------

  const {
    data,
    error,
    dataUpdatedAt,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFetchModerationHistory(filters, {
    enabled: queryEnabled,
  });

  // ----------------------------------------------------------
  // CURRENT QUERY AUTHORIZATION ERROR
  // ----------------------------------------------------------

  const httpStatus = getHttpStatus(error);

  const hasCurrentAuthorizationError =
    isError && (httpStatus === 401 || httpStatus === 403);

  // ----------------------------------------------------------
  // RECORD AUTHORIZATION DENIAL
  // ----------------------------------------------------------

  /**
   * Record the first authorization denial.
   *
   * Do not evict the query in this effect. Recording the denial
   * causes queryEnabled to become false. Cache eviction happens
   * in a separate effect after that disabled state has rendered.
   *
   * This ordering prevents removing the active query while its
   * observer is still enabled, which could recreate the query
   * and start another unauthorized request.
   */
  useEffect(() => {
    if (!hasCurrentAuthorizationError) {
      return;
    }

    setIsRecoveryRequested(false);

    if (authorizationDenial !== null) {
      return;
    }

    const status = httpStatus as 401 | 403;

    setAuthorizationDenial({
      status,
      timestamp: Date.now(),
    });

    setIsRecoveryRequested(false);
  }, [hasCurrentAuthorizationError, httpStatus, authorizationDenial]);

  // ----------------------------------------------------------
  // EVICT MODERATION HISTORY CACHE AFTER FETCHING IS SUSPENDED
  // ----------------------------------------------------------

  /**
   * This effect runs after authorizationDenial has been recorded
   * and queryEnabled has become false.
   *
   * Therefore, removing the active query cannot cause an
   * automatic request to restart.
   */
  useEffect(() => {
    if (authorizationDenial === null) {
      return;
    }

    queryClient.removeQueries({
      queryKey: ["admin", "moderation-history"],
    });

    setKnownModerators(new Map());
    setExpandedRows(new Set());
  }, [authorizationDenial, queryClient]);

  // ----------------------------------------------------------
  // EFFECTIVE AUTHORIZATION STATUS
  // ----------------------------------------------------------

  /**
   * The stored denial is authoritative.
   *
   * Do not depend exclusively on the current query error because
   * query eviction and subsequent errors can replace it.
   */
  const isAuthorizationError = authorizationDenial !== null;

  const effectiveAuthorizationStatus =
    authorizationDenial?.status ?? httpStatus;

  // ----------------------------------------------------------
  // SUCCESSFUL EXPLICIT RECOVERY
  // ----------------------------------------------------------

  /**
   * A successful recovery is the only event that clears the
   * stored authorization denial.
   *
   * dataUpdatedAt must be newer than the original denial timestamp
   * to ensure cached data cannot clear the denial.
   *
   * isError must be false, and no query operation can still be
   * running.
   */
  useEffect(() => {
    if (
      !authorizationDenial ||
      !isRecoveryRequested ||
      isError ||
      isFetching ||
      !data ||
      dataUpdatedAt <= authorizationDenial.timestamp
    ) {
      return;
    }

    setAuthorizationDenial(null);
    setIsRecoveryRequested(false);
  }, [
    authorizationDenial,
    isRecoveryRequested,
    isError,
    isFetching,
    data,
    dataUpdatedAt,
  ]);

  // ----------------------------------------------------------
  // FLATTEN PAGINATED RESULTS
  // ----------------------------------------------------------

  const actions = useMemo(() => {
    return data?.pages.flatMap((page) => page.actions) ?? [];
  }, [data]);

  // Never render cached audit records during authorization denial.

  const displayActions = isAuthorizationError ? [] : actions;

  // ----------------------------------------------------------
  // PRESERVE DISCOVERED MODERATORS
  // ----------------------------------------------------------

  useEffect(() => {
    if (isAuthorizationError) {
      setKnownModerators(new Map());
      setExpandedRows(new Set());
      return;
    }

    if (actions.length === 0) {
      return;
    }

    setKnownModerators((previous) => {
      const next = new Map(previous);

      let changed = false;

      for (const action of actions) {
        if (!action.moderator) {
          continue;
        }

        const moderator = action.moderator;

        const label = moderator.name || moderator.email || moderator.id;

        if (next.get(moderator.id) !== label) {
          next.set(moderator.id, label);
          changed = true;
        }
      }

      return changed ? next : previous;
    });
  }, [actions, isAuthorizationError]);

  // ----------------------------------------------------------
  // ACTION FILTER OPTIONS
  // ----------------------------------------------------------

  const actionOptions = useMemo(() => {
    const values = new Map(
      ACTION_TYPE_OPTIONS.map((option) => [option.value, option.label]),
    );

    for (const action of displayActions) {
      if (!values.has(action.actionType)) {
        values.set(action.actionType, formatActionType(action.actionType));
      }
    }

    if (actionType && !values.has(actionType)) {
      values.set(actionType, formatActionType(actionType));
    }

    return Array.from(values.entries())
      .map(([value, label]) => ({
        value,
        label,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [displayActions, actionType]);

  // ----------------------------------------------------------
  // TARGET FILTER OPTIONS
  // ----------------------------------------------------------

  const targetOptions = useMemo(() => {
    const values = new Map(
      TARGET_TYPE_OPTIONS.map((option) => [option.value, option.label]),
    );

    for (const action of displayActions) {
      const value = action.target.type;

      if (!values.has(value)) {
        values.set(value, value.charAt(0).toUpperCase() + value.slice(1));
      }
    }

    if (targetType && !values.has(targetType)) {
      values.set(
        targetType,
        targetType.charAt(0).toUpperCase() + targetType.slice(1),
      );
    }

    return Array.from(values.entries())
      .map(([value, label]) => ({
        value,
        label,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [displayActions, targetType]);

  // ----------------------------------------------------------
  // MODERATOR FILTER OPTIONS
  // ----------------------------------------------------------

  const moderatorOptions = useMemo(() => {
    if (isAuthorizationError) {
      return [];
    }

    const moderators = new Map(knownModerators);

    for (const action of displayActions) {
      if (action.moderator) {
        const moderator = action.moderator;

        moderators.set(
          moderator.id,
          moderator.name || moderator.email || moderator.id,
        );
      }
    }

    if (moderatorId && !moderators.has(moderatorId)) {
      moderators.set(moderatorId, moderatorId);
    }

    return Array.from(moderators.entries())
      .map(([value, label]) => ({
        value,
        label,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [displayActions, knownModerators, moderatorId, isAuthorizationError]);

  // ----------------------------------------------------------
  // FILTER STATUS
  // ----------------------------------------------------------

  const hasActiveFilters = Boolean(
    search.trim() ||
    actionType ||
    targetType ||
    moderatorId ||
    commentId.trim() ||
    reportId.trim(),
  );

  // ----------------------------------------------------------
  // CLEAR FILTERS
  // ----------------------------------------------------------

  const clearFilters = useCallback(() => {
    setSearch("");
    setActionType("");
    setTargetType("");
    setModeratorId("");
    setCommentId("");
    setReportId("");
    setExpandedRows(new Set());
  }, []);

  // ----------------------------------------------------------
  // TOGGLE METADATA
  // ----------------------------------------------------------

  const toggleMetadata = useCallback((id: string) => {
    setExpandedRows((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }, []);

  // ----------------------------------------------------------
  // INFINITE SCROLL
  // ----------------------------------------------------------

  useEffect(() => {
    const element = loadMoreRef.current;

    if (
      !element ||
      !hasNextPage ||
      isFetching ||
      isFetchingNextPage ||
      isAuthorizationError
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
          !isFetchingNextPage &&
          !isAuthorizationError
        ) {
          void fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isAuthorizationError,
    fetchNextPage,
    displayActions.length,
  ]);

  // ----------------------------------------------------------
  // RETRY NEXT PAGE
  // ----------------------------------------------------------

  const handleRetryNextPage = useCallback(() => {
    if (isFetching || isAuthorizationError) {
      return;
    }

    void fetchNextPage();
  }, [fetchNextPage, isFetching, isAuthorizationError]);

  // ----------------------------------------------------------
  // MANUAL LOAD MORE
  // ----------------------------------------------------------

  const handleLoadMore = useCallback(() => {
    if (
      !isFetching &&
      !isFetchingNextPage &&
      hasNextPage &&
      !isAuthorizationError
    ) {
      void fetchNextPage();
    }
  }, [
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isAuthorizationError,
  ]);

  // ----------------------------------------------------------
  // RETRY HISTORY REFRESH
  // ----------------------------------------------------------

  /**
   * Normal refresh:
   *   Refetch the currently selected query.
   *
   * Authorization recovery:
   *   Temporarily enable the query and explicitly refetch it.
   *
   * If recovery fails, reset isRecoveryRequested while retaining
   * authorizationDenial. This allows the next button click to
   * initiate another explicit recovery request.
   *
   * The denial is not cleared here. Only a successful fresh
   * response can clear it.
   */
  const handleRetryRefresh = useCallback(() => {
    if (isFetching) {
      return;
    }

    if (authorizationDenial) {
      setIsRecoveryRequested(true);

      void refetch()
        .then((result) => {
          if (result.isError) {
            setIsRecoveryRequested(false);
          }
        })
        .catch(() => {
          setIsRecoveryRequested(false);
        });

      return;
    }

    void refetch();
  }, [isFetching, authorizationDenial, refetch]);

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f5f8ff] text-[#10164d]">
      {/* SIDEBAR */}

      <ModerationSidebar />

      {/* MAIN CONTENT */}

      <main className="min-w-0 flex-1 p-2 md:p-1">
        <div className="flex min-h-[calc(100vh-16px)] flex-col overflow-hidden rounded-[24px] border border-[#e6eaf3] bg-white shadow-[0_2px_12px_rgba(16,22,77,0.03)]">
          {/* HEADER */}

          <ModerationHeader />

          {/* PAGE CONTENT */}

          <div className="flex-1 px-5 pt-5 pb-10 sm:px-7 lg:px-10">
            {/* BREADCRUMB */}

            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex flex-wrap items-center gap-2 text-sm"
            >
              <Link
                href="/moderation"
                className="flex items-center gap-2 text-[#0866e8] transition-colors hover:text-[#064eae]"
                aria-label="Back to moderation dashboard"
              >
                <ArrowLeft size={21} />
                <span>Admin</span>
              </Link>

              <ChevronRight size={16} className="text-[#7d88a8]" />

              <Link
                href="/moderation"
                className="text-[#0866e8] transition-colors hover:text-[#064eae]"
              >
                Moderation
              </Link>

              <ChevronRight size={16} className="text-[#7d88a8]" />

              <span className="font-medium text-[#536087]" aria-current="page">
                History
              </span>
            </nav>

            {/* PAGE TITLE */}

            <div className="mb-6">
              <h1 className="text-3xl font-extrabold tracking-[-1.5px] text-[#080d52] sm:text-4xl lg:text-[46px] lg:leading-[1.2]">
                Moderation History
              </h1>

              <p className="mt-2 text-base text-[#5e6a91] sm:text-lg">
                Review recorded moderation actions
              </p>
            </div>

            {/* SEARCH */}

            <div className="relative mb-3">
              <Search
                size={23}
                strokeWidth={2.2}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-[#536087]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search moderator, action, target or reason..."
                aria-label="Search moderation history"
                className="h-[50px] w-full rounded-xl border border-[#dce3f0] bg-white pr-12 pl-14 text-[15px] text-[#10164d] outline-none transition-all placeholder:text-[#667294] hover:border-[#b6cbea] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full p-1 text-[#71809f] hover:bg-[#edf4ff] hover:text-[#0866e8]"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* FILTERS */}

            <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <FilterSelect
                label="Action Type"
                value={actionType}
                options={actionOptions}
                onChange={setActionType}
              />

              <FilterSelect
                label="Target Type"
                value={targetType}
                options={targetOptions}
                onChange={setTargetType}
              />

              <FilterSelect
                label="Moderator"
                value={moderatorId}
                options={moderatorOptions}
                onChange={setModeratorId}
              />

              <input
                type="text"
                value={commentId}
                onChange={(event) => setCommentId(event.target.value)}
                placeholder="Comment ID"
                aria-label="Filter by comment ID"
                className="h-[52px] min-w-0 rounded-xl border border-[#dce3f0] bg-white px-4 text-sm text-[#10164d] outline-none transition-all placeholder:text-[#667294] hover:border-[#b6cbea] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
              />

              <input
                type="text"
                value={reportId}
                onChange={(event) => setReportId(event.target.value)}
                placeholder="Report ID"
                aria-label="Filter by report ID"
                className="h-[52px] min-w-0 rounded-xl border border-[#dce3f0] bg-white px-4 text-sm text-[#10164d] outline-none transition-all placeholder:text-[#667294] hover:border-[#b6cbea] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
              />
            </div>

            {/* ACTIVE FILTER INDICATOR */}

            {hasActiveFilters && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-[#687397]">
                  <Filter size={16} className="text-[#0866e8]" />
                  <span>Showing filtered moderation history</span>
                </div>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0866e8] transition-colors hover:text-[#064eae]"
                >
                  <X size={15} />
                  Clear all filters
                </button>
              </div>
            )}

            {/* HISTORY TABLE */}

            <section
              aria-label="Moderation actions history"
              className="overflow-hidden rounded-xl border border-[#dce3f0] bg-white"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] table-fixed border-collapse text-left">
                  <colgroup>
                    <col className="w-[20%]" />
                    <col className="w-[21%]" />
                    <col className="w-[13%]" />
                    <col className="w-[20%]" />
                    <col className="w-[15%]" />
                    <col className="w-[11%]" />
                  </colgroup>

                  <thead>
                    <tr className="h-[52px] border-b border-[#dce3f0] bg-[#edf4ff] text-[14px] font-bold text-[#080d52]">
                      <th className="px-4 py-3">Moderator</th>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Target</th>
                      <th className="px-4 py-3">Reason</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-3 py-3 text-center">Details</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#edf0f6]">
                    {/* INITIAL LOADING */}

                    {isPending && !isAuthorizationError && (
                      <tr>
                        <td colSpan={6} className="p-0">
                          <HistorySkeleton />
                        </td>
                      </tr>
                    )}

                    {/* INITIAL ERROR OR AUTHORIZATION ERROR */}

                    {(isAuthorizationError || (isError && !data)) && (
                      <tr>
                        <td colSpan={6}>
                          <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-12 text-center">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                              <AlertCircle size={27} className="text-red-500" />
                            </div>

                            <h3 className="text-lg font-bold text-[#10164d]">
                              {isAuthorizationError
                                ? effectiveAuthorizationStatus === 401
                                  ? "Session expired"
                                  : "Access denied"
                                : "Unable to load moderation history"}
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-[#687397]">
                              {isAuthorizationError
                                ? effectiveAuthorizationStatus === 401
                                  ? "Your session has expired. Sign in again to continue reviewing moderation history."
                                  : "You do not have permission to view moderation history. Contact an administrator if you believe this is a mistake."
                                : getErrorMessage(error)}
                            </p>

                            <button
                              type="button"
                              onClick={handleRetryRefresh}
                              disabled={isFetching}
                              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0866e8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              <RefreshCw
                                size={16}
                                className={isFetching ? "animate-spin" : ""}
                              />
                              Try again
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}

                    {/* BACKGROUND REFRESH ERROR WITH EMPTY CACHED DATA */}

                    {isError &&
                      Boolean(data) &&
                      !isAuthorizationError &&
                      actions.length === 0 && (
                        <tr>
                          <td colSpan={6}>
                            <div
                              className="flex min-h-[250px] flex-col items-center justify-center px-5 py-12 text-center"
                              role="alert"
                            >
                              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                                <AlertCircle
                                  size={27}
                                  className="text-red-500"
                                />
                              </div>

                              <h3 className="text-lg font-bold text-[#10164d]">
                                Unable to refresh moderation history
                              </h3>

                              <p className="mt-2 max-w-md text-sm leading-6 text-[#687397]">
                                {getErrorMessage(error)}
                              </p>

                              <button
                                type="button"
                                onClick={handleRetryRefresh}
                                disabled={isFetching}
                                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0866e8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7] disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <RefreshCw
                                  size={16}
                                  className={isFetching ? "animate-spin" : ""}
                                />
                                Try again
                              </button>
                            </div>
                          </td>
                        </tr>
                      )}

                    {/* EMPTY STATE */}

                    {!isPending &&
                      !isError &&
                      !isAuthorizationError &&
                      displayActions.length === 0 && (
                        <tr>
                          <td colSpan={6} className="p-0">
                            <EmptyHistory
                              filtered={hasActiveFilters}
                              onClear={clearFilters}
                            />
                          </td>
                        </tr>
                      )}

                    {/* ACTION ROWS */}

                    {!isAuthorizationError &&
                      displayActions.map((action) => {
                        const isExpanded = expandedRows.has(action.id);

                        const moderatorName = action.moderator
                          ? action.moderator.name ||
                            action.moderator.email ||
                            action.moderator.id
                          : "Deleted moderator";

                        return (
                          <React.Fragment key={action.id}>
                            <tr
                              className={`min-h-[72px] transition-colors hover:bg-[#f8faff] ${
                                isExpanded ? "bg-[#f8faff]" : ""
                              }`}
                            >
                              {/* MODERATOR */}

                              <td className="px-4 py-3">
                                <div className="flex min-w-0 items-center gap-3">
                                  <ModeratorAvatar
                                    name={action.moderator?.name}
                                    image={action.moderator?.image}
                                  />

                                  <div className="min-w-0">
                                    <p className="truncate text-[14px] font-semibold text-[#10164d]">
                                      {moderatorName}
                                    </p>

                                    <p className="mt-0.5 truncate text-[12px] text-[#647092]">
                                      {action.moderator?.email ||
                                        "Moderator unavailable"}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              {/* ACTION */}

                              <td className="px-4 py-3">
                                <div className="min-w-0">
                                  <p
                                    className="truncate text-[14px] font-bold text-[#080d52]"
                                    title={action.actionType}
                                  >
                                    {action.actionType}
                                  </p>

                                  {action.commentId && (
                                    <p
                                      className="mt-0.5 truncate text-[12px] text-[#647092]"
                                      title={action.commentId}
                                    >
                                      Comment ID: {truncateId(action.commentId)}
                                    </p>
                                  )}

                                  {!action.commentId && action.reportId && (
                                    <p
                                      className="mt-0.5 truncate text-[12px] text-[#647092]"
                                      title={action.reportId}
                                    >
                                      Report ID: {truncateId(action.reportId)}
                                    </p>
                                  )}
                                </div>
                              </td>

                              {/* TARGET */}

                              <td className="px-4 py-3">
                                <div className="min-w-0">
                                  <p className="truncate text-[14px] font-semibold text-[#10164d]">
                                    {action.target.type}
                                  </p>

                                  <p
                                    className="mt-0.5 truncate text-[12px] text-[#647092]"
                                    title={action.target.id}
                                  >
                                    {truncateId(action.target.id)}
                                  </p>
                                </div>
                              </td>

                              {/* REASON */}

                              <td className="px-4 py-3">
                                <p
                                  className="line-clamp-2 text-[14px] leading-5 text-[#10164d]"
                                  title={action.reason || ""}
                                >
                                  {action.reason || "No reason provided"}
                                </p>
                              </td>

                              {/* DATE */}

                              <td className="px-4 py-3">
                                <p className="text-[14px] font-medium text-[#10164d]">
                                  {formatDate(action.createdAt)}
                                </p>

                                <p className="mt-0.5 text-[13px] text-[#10164d]">
                                  {formatTime(action.createdAt)}
                                </p>
                              </td>

                              {/* METADATA BUTTON */}

                              <td className="px-3 py-3">
                                <button
                                  type="button"
                                  onClick={() => toggleMetadata(action.id)}
                                  aria-expanded={isExpanded}
                                  aria-controls={`metadata-${action.id}`}
                                  className="flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[13px] font-medium text-[#0866e8] transition-colors hover:bg-[#edf4ff]"
                                >
                                  <ChevronDown
                                    size={19}
                                    className={`shrink-0 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />

                                  <span>
                                    {isExpanded ? "Hide" : "Metadata"}
                                  </span>
                                </button>
                              </td>
                            </tr>

                            {/* EXPANDED METADATA */}

                            {isExpanded && (
                              <tr
                                id={`metadata-${action.id}`}
                                className="bg-[#f8faff]"
                              >
                                <td
                                  colSpan={6}
                                  className="border-t border-[#e6eaf3] px-5 py-5"
                                >
                                  <div className="rounded-xl border border-[#e1e8f5] bg-white p-4 sm:p-5">
                                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                      <div>
                                        <h3 className="text-sm font-bold text-[#10164d]">
                                          Moderation Action Details
                                        </h3>

                                        <p className="mt-1 text-xs text-[#687397]">
                                          Complete information about this
                                          recorded action.
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          toggleMetadata(action.id)
                                        }
                                        aria-label="Close metadata"
                                        className="rounded-lg p-2 text-[#647092] transition-colors hover:bg-[#edf4ff] hover:text-[#0866e8]"
                                      >
                                        <X size={18} />
                                      </button>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Action ID
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-[#10164d]">
                                          {action.id}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Moderator ID
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-[#10164d]">
                                          {action.moderator?.id ||
                                            "Unavailable"}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Action Type
                                        </p>

                                        <p className="mt-1 break-words text-sm font-medium text-[#10164d]">
                                          {action.actionType}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Target Type
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-[#10164d]">
                                          {action.target.type}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Target ID
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-[#10164d]">
                                          {action.target.id}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Comment ID
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-[#10164d]">
                                          {action.commentId || "N/A"}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Report ID
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-[#10164d]">
                                          {action.reportId || "N/A"}
                                        </p>
                                      </div>

                                      <div>
                                        <p className="text-xs font-medium text-[#687397]">
                                          Created At
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-[#10164d]">
                                          {formatDateTime(action.createdAt)}
                                        </p>
                                      </div>
                                    </div>

                                    {/* REASON */}

                                    <div className="mt-5 border-t border-[#edf0f6] pt-4">
                                      <p className="text-xs font-semibold text-[#687397]">
                                        Moderation Reason
                                      </p>

                                      <p className="mt-2 text-sm leading-6 text-[#10164d]">
                                        {action.reason || "No reason provided"}
                                      </p>
                                    </div>

                                    {/* METADATA JSON */}

                                    <div className="mt-5 border-t border-[#edf0f6] pt-4">
                                      <p className="mb-3 text-xs font-semibold text-[#687397]">
                                        Additional Metadata
                                      </p>

                                      {action.metadata &&
                                      Object.keys(action.metadata).length >
                                        0 ? (
                                        <pre className="max-h-[350px] overflow-auto rounded-lg border border-[#e6eaf3] bg-[#f7f9fd] p-4 text-xs leading-6 break-words whitespace-pre-wrap text-[#33416d]">
                                          {JSON.stringify(
                                            action.metadata,
                                            null,
                                            2,
                                          )}
                                        </pre>
                                      ) : (
                                        <p className="rounded-lg bg-[#f7f9fd] px-4 py-3 text-sm text-[#687397]">
                                          No additional metadata available.
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* INFINITE SCROLL FOOTER */}

              {!isPending &&
                displayActions.length > 0 &&
                !isAuthorizationError && (
                  <div className="border-t border-[#e6eaf3]">
                    {/* BACKGROUND REFETCH ERROR */}

                    {isError && !isFetchNextPageError && (
                      <div
                        className="flex flex-wrap items-center justify-center gap-3 border-b border-[#e6eaf3] px-4 py-4"
                        role="alert"
                      >
                        <AlertCircle size={19} className="text-red-500" />

                        <span className="text-sm text-[#687397]">
                          Unable to refresh moderation history. Previously
                          loaded actions are still available.
                        </span>

                        <button
                          type="button"
                          onClick={handleRetryRefresh}
                          disabled={isFetching}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] disabled:opacity-50"
                        >
                          <RefreshCw
                            size={15}
                            className={isFetching ? "animate-spin" : ""}
                          />
                          Try again
                        </button>
                      </div>
                    )}

                    {/* NEXT PAGE LOADING */}

                    {isFetchingNextPage && (
                      <div
                        className="flex min-h-[58px] items-center justify-center gap-3 px-4 py-4 text-sm text-[#536087]"
                        role="status"
                        aria-live="polite"
                      >
                        <LoaderCircle
                          size={23}
                          className="animate-spin text-[#0866e8]"
                        />

                        <span>Loading more actions...</span>
                      </div>
                    )}

                    {/* NEXT PAGE ERROR */}

                    {isFetchNextPageError && !isAuthorizationError && (
                      <div
                        className="flex flex-wrap items-center justify-center gap-3 px-4 py-4"
                        role="alert"
                      >
                        <AlertCircle size={19} className="text-red-500" />

                        <span className="text-sm text-[#687397]">
                          Failed to load more actions.
                        </span>

                        <button
                          type="button"
                          onClick={handleRetryNextPage}
                          disabled={isFetching}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] disabled:opacity-50"
                        >
                          <RefreshCw size={15} />
                          Try again
                        </button>
                      </div>
                    )}

                    {/* INTERSECTION OBSERVER SENTINEL */}

                    {hasNextPage && !isFetchNextPageError && (
                      <div
                        ref={loadMoreRef}
                        className="h-8"
                        aria-hidden="true"
                      />
                    )}

                    {/* MANUAL LOAD MORE FALLBACK */}

                    {hasNextPage && !isFetchingNextPage && (
                      <div className="flex justify-center border-t border-[#edf0f6] px-4 py-3">
                        <button
                          type="button"
                          onClick={handleLoadMore}
                          disabled={isFetching}
                          className="rounded-lg px-4 py-2 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] disabled:opacity-50"
                        >
                          Load more actions
                        </button>
                      </div>
                    )}

                    {/* ALL RECORDS LOADED */}

                    {!hasNextPage && !isFetchNextPageError && (
                      <div className="flex min-h-[50px] items-center justify-center gap-2 bg-[#f3f6fc] px-4 py-3 text-sm text-[#536087]">
                        <Check
                          size={20}
                          strokeWidth={2.5}
                          className="text-[#647092]"
                        />

                        <span>No more actions to load</span>
                      </div>
                    )}
                  </div>
                )}
            </section>

            {/* FOOTER INFORMATION */}

            {!isPending &&
              !isError &&
              !isAuthorizationError &&
              displayActions.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8290ad]">
                  <p>
                    Loaded {displayActions.length}{" "}
                    {displayActions.length === 1 ? "action" : "actions"}
                  </p>

                  {isFetching && !isFetchingNextPage && (
                    <div className="flex items-center gap-2">
                      <LoaderCircle size={14} className="animate-spin" />
                      Updating history...
                    </div>
                  )}
                </div>
              )}
          </div>
        </div>
      </main>
    </div>
  );
}
