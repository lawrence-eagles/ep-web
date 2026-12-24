"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Image from "next/image";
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
  Shield,
  X,
} from "lucide-react";

import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

const MODERATION_HISTORY_ENDPOINT = `${API_BASE_URL}/api/v1/moderation/history`;

const PAGE_SIZE = 20;

const STALE_TIME = 30 * 1000;

const GC_TIME = 5 * 60 * 1000;

// ============================================================
// TYPES
// ============================================================

interface Moderator {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

interface ModerationTarget {
  type: string;
  id: string;
}

interface ModerationAction {
  id: string;

  moderator: Moderator | null;

  actionType: string;

  target: ModerationTarget;

  commentId: string | null;

  reportId: string | null;

  reason: string;

  metadata: Record<string, unknown> | null;

  createdAt: string;
}

interface ModerationPagination {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
}

interface ModerationHistoryResponse {
  actions: ModerationAction[];
  pagination: ModerationPagination;
}

interface ModerationHistoryFilters {
  search: string;
  actionType: string;
  targetType: string;
  moderatorId: string;
  commentId: string;
  reportId: string;
}

interface ModerationHistoryPageParam {
  cursor: string | null;
}

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

// ============================================================
// API ERROR
// ============================================================

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);

    this.name = "ApiError";
    this.status = status;
  }
}

// ============================================================
// HELPERS
// ============================================================

function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatActionType(actionType: string): string {
  return actionType
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function truncateId(id: string, length = 12): string {
  if (id.length <= length) return id;

  return `${id.slice(0, length)}...`;
}

function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

function formatTime(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsedDate);
}

function formatDateTime(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(parsedDate);
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// ============================================================
// DEBOUNCE HOOK
// ============================================================

function useDebouncedValue<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [value, delay]);

  return debouncedValue;
}

// ============================================================
// FETCH MODERATION HISTORY
// ============================================================

async function fetchModerationHistory({
  cursor,
  filters,
  signal,
}: {
  cursor: string | null;
  filters: ModerationHistoryFilters;
  signal: AbortSignal;
}): Promise<ModerationHistoryResponse> {
  const params = new URLSearchParams();

  params.set("limit", String(PAGE_SIZE));

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.actionType) {
    params.set("actionType", filters.actionType);
  }

  if (filters.targetType) {
    params.set("targetType", filters.targetType);
  }

  if (filters.moderatorId) {
    params.set("moderatorId", filters.moderatorId);
  }

  if (filters.commentId) {
    params.set("commentId", filters.commentId);
  }

  if (filters.reportId) {
    params.set("reportId", filters.reportId);
  }

  if (cursor) {
    params.set("cursor", cursor);
  }

  const response = await fetch(
    `${MODERATION_HISTORY_ENDPOINT}?${params.toString()}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
      signal,
    },
  );

  if (!response.ok) {
    let message = "Failed to fetch moderation history.";

    try {
      const errorData = (await response.json()) as ApiErrorResponse;

      message = errorData.error || errorData.message || message;
    } catch {
      // Keep the default error message.
    }

    throw new ApiError(message, response.status);
  }

  const data = (await response.json()) as ModerationHistoryResponse;

  if (
    !data ||
    !Array.isArray(data.actions) ||
    !data.pagination ||
    typeof data.pagination.hasMore !== "boolean"
  ) {
    throw new Error("Invalid moderation history response.");
  }

  return data;
}

// ============================================================
// MODERATOR AVATAR
// ============================================================

function ModeratorAvatar({
  name,
  image,
  size = "md",
}: {
  name?: string | null;
  image?: string | null;
  size?: "sm" | "md";
}) {
  const [imageError, setImageError] = useState(false);

  const dimensions = size === "sm" ? "h-8 w-8" : "h-11 w-11";

  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#dceaff] text-[#0866e8] ${dimensions}`}
    >
      {image && !imageError ? (
        <Image
          src={image}
          alt={name || "Moderator"}
          fill
          sizes={size === "sm" ? "32px" : "44px"}
          unoptimized
          className="object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className={`font-semibold ${textSize}`}>{getInitials(name)}</span>
      )}
    </div>
  );
}

// ============================================================
// SELECT FILTER
// ============================================================

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[52px] w-full appearance-none rounded-xl border border-[#dce3f0] bg-white px-4 pr-10 text-[14px] font-medium text-[#10164d] outline-none transition-all hover:border-[#a9c5ef] focus:border-[#0866e8] focus:ring-2 focus:ring-[#0866e8]/10"
      >
        <option value="">{label}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={19}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#10164d]"
      />
    </div>
  );
}

// ============================================================
// INITIAL LOADING SKELETON
// ============================================================

function HistorySkeleton() {
  return (
    <div className="animate-pulse divide-y divide-[#edf0f6]">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="grid min-h-[76px] grid-cols-5 items-center gap-5 px-4 py-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-[#e9eef7]" />

            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-3 w-24 rounded bg-[#e9eef7]" />
              <div className="h-2.5 w-32 rounded bg-[#e9eef7]" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-24 rounded bg-[#e9eef7]" />
          </div>

          <div className="space-y-2">
            <div className="h-3 w-20 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-24 rounded bg-[#e9eef7]" />
          </div>

          <div className="h-3 w-28 rounded bg-[#e9eef7]" />

          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-[#e9eef7]" />
            <div className="h-2.5 w-16 rounded bg-[#e9eef7]" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// EMPTY STATE
// ============================================================

function EmptyHistory({
  filtered,
  onClear,
}: {
  filtered: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf4ff]">
        <Shield size={30} className="text-[#0866e8]" />
      </div>

      <h3 className="text-lg font-bold text-[#10164d]">
        {filtered
          ? "No matching moderation actions"
          : "No moderation history yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#687397]">
        {filtered
          ? "We couldn't find any moderation actions matching your search or filters. Try adjusting your criteria."
          : "Moderation actions will appear here when moderators take action on reports, comments, or users."}
      </p>

      {filtered && (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-lg bg-[#0866e8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7]"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function History() {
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
  // REACT QUERY 5: INFINITE QUERY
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
    queryKey: ["moderation-history", filters],

    queryFn: ({ pageParam, signal }) =>
      fetchModerationHistory({
        cursor: pageParam.cursor,
        filters,
        signal,
      }),

    initialPageParam: {
      cursor: null,
    } as ModerationHistoryPageParam,

    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.hasMore && lastPage.pagination.nextCursor) {
        return {
          cursor: lastPage.pagination.nextCursor,
        };
      }

      return undefined;
    },

    staleTime: STALE_TIME,

    gcTime: GC_TIME,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ApiError &&
        [400, 401, 403, 404].includes(error.status)
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });

  // ----------------------------------------------------------
  // FLATTEN PAGINATED RESULTS
  // ----------------------------------------------------------

  const actions = useMemo(() => {
    return data?.pages.flatMap((page) => page.actions) ?? [];
  }, [data]);

  // ----------------------------------------------------------
  // DERIVE FILTER OPTIONS FROM LOADED ACTIONS
  // ----------------------------------------------------------

  const actionOptions = useMemo(() => {
    const values = new Set(actions.map((action) => action.actionType));

    if (actionType) {
      values.add(actionType);
    }

    return Array.from(values)
      .sort()
      .map((value) => ({
        value,
        label: formatActionType(value),
      }));
  }, [actions, actionType]);

  const targetOptions = useMemo(() => {
    const values = new Set(actions.map((action) => action.target.type));

    if (targetType) {
      values.add(targetType);
    }

    return Array.from(values)
      .sort()
      .map((value) => ({
        value,
        label: value.charAt(0).toUpperCase() + value.slice(1),
      }));
  }, [actions, targetType]);

  const moderatorOptions = useMemo(() => {
    const moderators = new Map<string, string>();

    for (const action of actions) {
      if (action.moderator) {
        moderators.set(
          action.moderator.id,
          action.moderator.name ||
            action.moderator.email ||
            action.moderator.id,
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
  }, [actions, moderatorId]);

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
  //
  // Automatically fetch the next page when the sentinel
  // enters the viewport.
  // ----------------------------------------------------------

  useEffect(() => {
    const element = loadMoreRef.current;

    if (!element || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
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
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, actions.length]);

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f5f8ff] text-[#10164d]">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <ModerationSidebar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="min-w-0 flex-1 p-2 md:p-1">
        <div className="flex min-h-[calc(100vh-16px)] flex-col overflow-hidden rounded-[24px] border border-[#e6eaf3] bg-white shadow-[0_2px_12px_rgba(16,22,77,0.03)]">
          {/* =================================================
              HEADER
          ================================================= */}

          <ModerationHeader />

          {/* =================================================
              PAGE CONTENT
          ================================================= */}

          <div className="flex-1 px-5 pt-5 pb-10 sm:px-7 lg:px-10">
            {/* ===============================================
                BREADCRUMB
            =============================================== */}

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

            {/* ===============================================
                PAGE TITLE
            =============================================== */}

            <div className="mb-6">
              <h1 className="text-3xl font-extrabold tracking-[-1.5px] text-[#080d52] sm:text-4xl lg:text-[46px] lg:leading-[1.2]">
                Moderation History
              </h1>

              <p className="mt-2 text-base text-[#5e6a91] sm:text-lg">
                Review recorded moderation actions
              </p>
            </div>

            {/* ===============================================
                SEARCH
            =============================================== */}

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

            {/* ===============================================
                FILTERS
            =============================================== */}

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

            {/* ===============================================
                ACTIVE FILTER INDICATOR
            =============================================== */}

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

            {/* ===============================================
                HISTORY TABLE
            =============================================== */}

            <section
              aria-label="Moderation actions history"
              className="overflow-hidden rounded-xl border border-[#dce3f0] bg-white"
            >
              {/* =============================================
                  TABLE HEADER
              ============================================= */}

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

                  {/* =========================================
                      TABLE BODY
                  ========================================= */}

                  <tbody className="divide-y divide-[#edf0f6]">
                    {/* =======================================
                        INITIAL LOADING
                    ======================================= */}

                    {isPending && (
                      <tr>
                        <td colSpan={6} className="p-0">
                          <HistorySkeleton />
                        </td>
                      </tr>
                    )}

                    {/* =======================================
                        ERROR STATE
                    ======================================= */}

                    {isError && !data && (
                      <tr>
                        <td colSpan={6}>
                          <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-12 text-center">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                              <AlertCircle size={27} className="text-red-500" />
                            </div>

                            <h3 className="text-lg font-bold text-[#10164d]">
                              Unable to load moderation history
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-[#687397]">
                              {getErrorMessage(error)}
                            </p>

                            <button
                              type="button"
                              onClick={() => void refetch()}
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

                    {/* =======================================
                        EMPTY STATE
                    ======================================= */}

                    {!isPending && !isError && actions.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-0">
                          <EmptyHistory
                            filtered={hasActiveFilters}
                            onClear={clearFilters}
                          />
                        </td>
                      </tr>
                    )}

                    {/* =======================================
                        ACTION ROWS
                    ======================================= */}

                    {actions.map((action) => {
                      const isExpanded = expandedRows.has(action.id);

                      const moderatorName =
                        action.moderator?.name || "Deleted moderator";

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

                                <span>{isExpanded ? "Hide" : "Metadata"}</span>
                              </button>
                            </td>
                          </tr>

                          {/* =================================
                              EXPANDED METADATA
                          ================================= */}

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
                                        Complete information about this recorded
                                        action.
                                      </p>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => toggleMetadata(action.id)}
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
                                        {action.moderator?.id || "Unavailable"}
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
                                    Object.keys(action.metadata).length > 0 ? (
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

              {/* =============================================
                  INFINITE SCROLL FOOTER
              ============================================= */}

              {!isPending && !isError && actions.length > 0 && (
                <div className="border-t border-[#e6eaf3]">
                  {/* =========================================
                      NEXT PAGE LOADING
                  ========================================= */}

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

                  {/* =========================================
                      NEXT PAGE ERROR
                  ========================================= */}

                  {isFetchNextPageError && (
                    <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-4">
                      <AlertCircle size={19} className="text-red-500" />

                      <span className="text-sm text-[#687397]">
                        Failed to load more actions.
                      </span>

                      <button
                        type="button"
                        onClick={() => void fetchNextPage()}
                        disabled={isFetchingNextPage}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] disabled:opacity-50"
                      >
                        <RefreshCw size={15} />
                        Try again
                      </button>
                    </div>
                  )}

                  {/* =========================================
                      INTERSECTION OBSERVER SENTINEL
                  ========================================= */}

                  {hasNextPage && !isFetchNextPageError && (
                    <div ref={loadMoreRef} className="h-8" aria-hidden="true" />
                  )}

                  {/* =========================================
                      MANUAL LOAD MORE FALLBACK
                  ========================================= */}

                  {hasNextPage && !isFetchingNextPage && (
                    <div className="flex justify-center border-t border-[#edf0f6] px-4 py-3">
                      <button
                        type="button"
                        onClick={() => void fetchNextPage()}
                        disabled={isFetching}
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] disabled:opacity-50"
                      >
                        Load more actions
                      </button>
                    </div>
                  )}

                  {/* =========================================
                      ALL RECORDS LOADED
                  ========================================= */}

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

            {/* ===============================================
                FOOTER INFORMATION
            =============================================== */}

            {!isPending && !isError && actions.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8290ad]">
                <p>
                  Loaded {actions.length}{" "}
                  {actions.length === 1 ? "action" : "actions"}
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
