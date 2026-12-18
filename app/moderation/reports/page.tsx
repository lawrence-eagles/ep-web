"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";

import {
  Bell,
  ChevronDown,
  Search,
  User,
  Loader2,
  AlertCircle,
  RefreshCw,
  FileText,
  MessageSquare,
  Users,
  X,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";

// ============================================================
// CONFIGURATION
// ============================================================

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

const REPORTS_ENDPOINT = `${API_URL}/api/v1/moderation/reports`;

const REPORTS_QUERY_KEY = ["moderation", "reports"] as const;

const PAGE_SIZE = 20;

// ============================================================
// TYPES
// ============================================================

type ReportStatus = "pending" | "in_review" | "resolved" | "dismissed";

type ReportTargetType = "post" | "comment" | "user";

interface ReportTargetSnapshot {
  title?: string | null;
  description?: string | null;
  content?: string | null;
  imageUrl?: string | null;
  image?: string | null;
  url?: string | null;
  name?: string | null;
  username?: string | null;
  email?: string | null;
  avatar?: string | null;
  [key: string]: unknown;
}

interface ModerationReport {
  id: string;
  reporterId: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
  details: string | null;
  targetSnapshot: ReportTargetSnapshot | null;
  status: ReportStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  resolvedAt: string | null;
  resolutionNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ReportsPagination {
  limit: number;
  returned: number;
  hasMore: boolean;
  nextCursor: string | null;
}

interface ReportsResponse {
  reports: ModerationReport[];
  pagination: ReportsPagination;
}

interface ReportsPageParam {
  cursor?: string;
}

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const statusConfig: Record<
  ReportStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: {
    label: "Pending",
    className: "bg-[#fff0c2] text-[#c47700]",
  },
  in_review: {
    label: "In Review",
    className: "bg-[#dceaff] text-[#0866e8]",
  },
  resolved: {
    label: "Resolved",
    className: "bg-[#c9f5dc] text-[#087b48]",
  },
  dismissed: {
    label: "Dismissed",
    className: "bg-[#dceaff] text-[#0866e8]",
  },
};

// ============================================================
// FILTER CONFIGURATION
// ============================================================

const statusFilters = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In Review", value: "in_review" },
  { label: "Resolved", value: "resolved" },
  { label: "Dismissed", value: "dismissed" },
] as const;

const targetTypeOptions = [
  { label: "All Types", value: "all" },
  { label: "Posts", value: "post" },
  { label: "Comments", value: "comment" },
  { label: "Users", value: "user" },
] as const;

type StatusFilter = (typeof statusFilters)[number]["value"];
type TargetFilter = (typeof targetTypeOptions)[number]["value"];

// ============================================================
// API ERROR
// ============================================================

class ReportsApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ReportsApiError";
  }
}

// ============================================================
// API FUNCTION
// ============================================================

async function fetchModerationReports({
  pageParam,
  status,
  targetType,
  signal,
}: {
  pageParam: ReportsPageParam;
  status: StatusFilter;
  targetType: TargetFilter;
  signal: AbortSignal;
}): Promise<ReportsResponse> {
  const params = new URLSearchParams();

  // Pagination
  params.set("limit", String(PAGE_SIZE));

  // Status filter
  if (status !== "all") {
    params.set("status", status);
  }

  // Target type filter
  if (targetType !== "all") {
    params.set("targetType", targetType);
  }

  // Cursor pagination
  if (pageParam.cursor) {
    params.set("cursor", pageParam.cursor);
  }

  // API request
  const response = await fetch(`${REPORTS_ENDPOINT}?${params.toString()}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    signal,
    cache: "no-store",
  });

  // Handle unsuccessful responses
  if (!response.ok) {
    let message = "Unable to retrieve moderation reports.";

    try {
      const errorData: unknown = await response.json();

      if (
        typeof errorData === "object" &&
        errorData !== null &&
        "error" in errorData &&
        typeof errorData.error === "string"
      ) {
        message = errorData.error;
      }
    } catch {
      // Response wasn't valid JSON.
      // Keep the default error message.
    }

    throw new ReportsApiError(message, response.status);
  }

  // Parse successful response
  const data: unknown = await response.json();

  // Validate response structure
  if (
    typeof data !== "object" ||
    data === null ||
    !("reports" in data) ||
    !Array.isArray(data.reports) ||
    !("pagination" in data) ||
    typeof data.pagination !== "object" ||
    data.pagination === null
  ) {
    throw new Error("Invalid reports response from server.");
  }

  return data as ReportsResponse;
}

// ============================================================
// HELPERS
// ============================================================

function getReportTitle(report: ModerationReport): string {
  const snapshot = report.targetSnapshot;

  if (snapshot) {
    if (typeof snapshot.title === "string" && snapshot.title.trim()) {
      return snapshot.title;
    }

    if (typeof snapshot.content === "string" && snapshot.content.trim()) {
      return snapshot.content;
    }

    if (typeof snapshot.name === "string" && snapshot.name.trim()) {
      return snapshot.name;
    }

    if (typeof snapshot.username === "string" && snapshot.username.trim()) {
      return snapshot.username;
    }
  }

  switch (report.targetType) {
    case "post":
      return "Reported post";

    case "comment":
      return "Reported comment";

    case "user":
      return "Reported user";

    default:
      return "Reported content";
  }
}

function getReportImage(report: ModerationReport): string | null {
  const snapshot = report.targetSnapshot;

  if (!snapshot) return null;

  const candidates = [snapshot.imageUrl, snapshot.image, snapshot.avatar];

  return (
    candidates.find(
      (value): value is string =>
        typeof value === "string" && /^https?:\/\//i.test(value),
    ) ?? null
  );
}

function getReportTypeLabel(reason: string): string {
  return reason
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function getRelativeTime(dateString: string): string {
  const timestamp = new Date(dateString).getTime();

  if (!Number.isFinite(timestamp)) {
    return "Unknown date";
  }

  const difference = Math.max(0, Date.now() - timestamp);

  const seconds = Math.floor(difference / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 5) {
    return `${weeks}w ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months}mo ago`;
  }

  return `${Math.floor(days / 365)}y ago`;
}

function getTargetIcon(targetType: ReportTargetType) {
  switch (targetType) {
    case "post":
      return FileText;

    case "comment":
      return MessageSquare;

    case "user":
      return Users;
  }
}

function getReporterLabel(report: ModerationReport): string {
  // The current controller returns the reports table,
  // not a joined reporter profile.
  // Avoid presenting a reporter ID as a person's name.
  return `Reporter ${report.reporterId.slice(0, 8)}`;
}

// ============================================================
// COMPONENT: STATUS BADGE
// ============================================================

function StatusBadge({ status }: { status: ReportStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}

// ============================================================
// COMPONENT: REPORT THUMBNAIL
// ============================================================

function ReportThumbnail({ report }: { report: ModerationReport }) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageUrl = getReportImage(report);

  const Icon = getTargetIcon(report.targetType);

  if (!imageUrl || imageFailed) {
    return (
      <div className="flex h-[104px] w-[132px] shrink-0 items-center justify-center rounded-xl bg-[#e8effc] max-sm:h-[76px] max-sm:w-[88px]">
        <Icon size={34} className="text-[#0866e8]" strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <div className="relative h-[104px] w-[132px] shrink-0 overflow-hidden rounded-xl bg-[#e8effc] max-sm:h-[76px] max-sm:w-[88px]">
      <Image
        src={imageUrl}
        alt={getReportTitle(report)}
        fill
        sizes="132px"
        unoptimized
        onError={() => setImageFailed(true)}
        className="object-cover"
      />
    </div>
  );
}

// ============================================================
// COMPONENT: REPORT CARD
// ============================================================

function ReportCard({ report }: { report: ModerationReport }) {
  return (
    <article className="flex min-h-[136px] items-center gap-7 rounded-[20px] border border-[#e5eaf4] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(22,42,90,0.025)] transition-shadow hover:shadow-[0_5px_18px_rgba(22,42,90,0.07)] max-lg:gap-4 max-sm:gap-3 max-sm:px-3">
      {/* Thumbnail */}
      <ReportThumbnail report={report} />

      {/* Report Information */}
      <div className="min-w-0 flex-1">
        <h2 className="line-clamp-2 text-[20px] leading-[1.3] font-bold tracking-[-0.4px] text-[#10164d] max-lg:text-[17px] max-sm:text-[15px]">
          {getReportTitle(report)}
        </h2>

        <p className="mt-1 truncate text-[16px] text-[#59618b] max-sm:text-[13px]">
          Reported as: {getReportTypeLabel(report.reason)}
        </p>

        <div className="mt-1 flex min-w-0 items-center gap-2 text-[15px] text-[#59618b] max-sm:text-[12px]">
          <User size={18} className="shrink-0 text-[#10164d]" />

          <span className="truncate">by {getReporterLabel(report)}</span>
        </div>
      </div>

      {/* Status and Time */}
      <div className="flex w-[170px] shrink-0 flex-col items-start gap-2 max-lg:w-[125px] max-sm:w-auto">
        <StatusBadge status={report.status} />

        <time
          dateTime={report.createdAt}
          title={new Date(report.createdAt).toLocaleString()}
          className="text-[16px] text-[#10164d] max-sm:text-[12px]"
        >
          {getRelativeTime(report.createdAt)}
        </time>
      </div>

      {/* View Button */}
      <div className="shrink-0">
        <Link
          href={`/moderation/reports/${encodeURIComponent(report.id)}`}
          aria-label={`View report ${report.id}`}
          className="inline-flex h-[46px] min-w-[94px] items-center justify-center rounded-full border-[1.5px] border-[#0874e8] px-5 text-[17px] font-semibold text-[#0866e8] transition-colors hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] max-sm:h-[36px] max-sm:min-w-0 max-sm:px-3 max-sm:text-[13px]"
        >
          View
        </Link>
      </div>
    </article>
  );
}

// ============================================================
// COMPONENT: LOADING SKELETON
// ============================================================

function ReportSkeleton() {
  return (
    <div className="flex min-h-[136px] animate-pulse items-center gap-6 rounded-[20px] border border-[#e5eaf4] bg-white px-5 py-4 max-sm:gap-3 max-sm:px-3">
      <div className="h-[104px] w-[132px] shrink-0 rounded-xl bg-[#e8edf6] max-sm:h-[76px] max-sm:w-[88px]" />

      <div className="flex flex-1 flex-col gap-3">
        <div className="h-5 w-3/4 rounded bg-[#e8edf6]" />
        <div className="h-4 w-1/2 rounded bg-[#e8edf6]" />
        <div className="h-4 w-2/5 rounded bg-[#e8edf6]" />
      </div>

      <div className="flex w-[140px] flex-col gap-3">
        <div className="h-8 w-24 rounded-full bg-[#e8edf6]" />
        <div className="h-4 w-16 rounded bg-[#e8edf6]" />
      </div>

      <div className="h-10 w-20 rounded-full bg-[#e8edf6]" />
    </div>
  );
}

// ============================================================
// COMPONENT: ERROR STATE
// ============================================================

function ReportsError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <AlertCircle size={28} className="text-red-500" />
      </div>

      <h3 className="text-xl font-bold text-[#10164d]">
        Unable to load reports
      </h3>

      <p className="mt-2 max-w-md text-sm text-[#69708e]">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0866e8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0755c5]"
      >
        <RefreshCw size={17} />
        Try again
      </button>
    </div>
  );
}

// ============================================================
// COMPONENT: EMPTY STATE
// ============================================================

function ReportsEmptyState({
  hasSearch,
  onClear,
}: {
  hasSearch: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#e5eaf4] bg-white px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2ff]">
        <FileText size={30} className="text-[#0866e8]" />
      </div>

      <h3 className="mt-5 text-xl font-bold text-[#10164d]">
        {hasSearch ? "No matching reports found" : "No reports available"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#69708e]">
        {hasSearch
          ? "We couldn't find any reports matching your search. Try a different search term."
          : "There are currently no reports in this category. New reports will appear here when users submit them."}
      </p>

      {hasSearch && (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-full border border-[#0874e8] px-5 py-2.5 font-semibold text-[#0866e8] hover:bg-[#edf4ff]"
        >
          Clear search
        </button>
      )}
    </div>
  );
}

// ============================================================
// COMPONENT: TOP HEADER
// ============================================================

function ModerationHeader() {
  return (
    <header className="flex h-[76px] shrink-0 items-center justify-end gap-8 px-8 max-sm:px-4">
      <button
        type="button"
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#10164d] transition-colors hover:bg-[#eaf1ff]"
      >
        <Bell size={25} strokeWidth={2} />
      </button>

      <button
        type="button"
        aria-label="Account menu"
        className="flex items-center gap-3 rounded-full p-1 transition-colors hover:bg-[#eaf1ff]"
      >
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#dceaff] text-[#0866e8]">
          <User size={25} />
        </div>

        <ChevronDown size={21} className="text-[#10164d]" />
      </button>
    </header>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function ReportsQueue() {
  const queryClient = useQueryClient();

  const [activeStatus, setActiveStatus] = useState<StatusFilter>("all");

  const [activeTarget, setActiveTarget] = useState<TargetFilter>("all");

  const [search, setSearch] = useState("");

  const observerRef = useRef<HTMLDivElement | null>(null);

  // ----------------------------------------------------------
  // REACT QUERY: INFINITE REPORTS
  // ----------------------------------------------------------

  const reportsQuery = useInfiniteQuery({
    queryKey: [
      ...REPORTS_QUERY_KEY,
      {
        status: activeStatus,
        targetType: activeTarget,
      },
    ],

    initialPageParam: {} as ReportsPageParam,

    queryFn: ({ pageParam, signal }) =>
      fetchModerationReports({
        pageParam,
        status: activeStatus,
        targetType: activeTarget,
        signal,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.pagination.hasMore || !lastPage.pagination.nextCursor) {
        return undefined;
      }

      return {
        cursor: lastPage.pagination.nextCursor,
      };
    },

    staleTime: 30 * 1000,

    gcTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, error) => {
      if (
        error instanceof ReportsApiError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });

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

  const loadMore = useCallback(() => {
    if (
      reportsQuery.hasNextPage &&
      !reportsQuery.isFetchingNextPage &&
      !reportsQuery.isFetching
    ) {
      void reportsQuery.fetchNextPage();
    }
  }, [
    reportsQuery.hasNextPage,
    reportsQuery.isFetchingNextPage,
    reportsQuery.isFetching,
    reportsQuery.fetchNextPage,
  ]);

  useEffect(() => {
    const element = observerRef.current;

    if (!element) return;

    if (
      !reportsQuery.hasNextPage ||
      reportsQuery.isFetchingNextPage ||
      reportsQuery.isFetching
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
    reportsQuery.hasNextPage,
    reportsQuery.isFetchingNextPage,
    reportsQuery.isFetching,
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
            ================================================= */}

            {!initialLoading && !initialError && filteredReports.length > 0 && (
              <div
                ref={observerRef}
                aria-hidden="true"
                className="h-2 w-full"
              />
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
