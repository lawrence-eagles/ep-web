"use client";

import { useEffect, useMemo, useRef } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CircleMinus,
  Clock3,
  Download,
  Eye,
  RefreshCw,
  UsersRound,
} from "lucide-react";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

const API_ENDPOINTS = {
  stats: "/api/v1/waitlist/admin/stats",
  subscribers: "/api/v1/waitlist/admin/subscribers",
};

const SUBSCRIBERS_PAGE_SIZE = 10;

const QUERY_STALE_TIME = 30 * 1000;
const QUERY_GC_TIME = 5 * 60 * 1000;

// ============================================================
// TYPES
// ============================================================

type SubscriberStatus = "pending" | "confirmed" | "unsubscribed" | "bounced";

interface WaitlistStats {
  total: number;
  pending: number;
  confirmed: number;
  unsubscribed: number;
  bounced: number;
}

interface WaitlistSubscriber {
  id: string;
  email: string;
  status: SubscriberStatus;
  source: string;
  consentAt: string | null;
  confirmedAt: string | null;
  unsubscribedAt: string | null;
  createdAt: string;
}

interface SubscribersPagination {
  limit: number;
  hasMore: boolean;
  nextCursor: string | null;
}

interface SubscribersResponse {
  data: WaitlistSubscriber[];
  pagination: SubscribersPagination;
}

interface ApiErrorResponse {
  error?: string;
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

async function fetchApi<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    let message = "Something went wrong. Please try again.";

    try {
      const errorData = (await response.json()) as ApiErrorResponse;

      if (errorData.error) {
        message = errorData.error;
      }
    } catch {
      // Keep the default error message.
    }

    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

// ============================================================
// API FUNCTIONS
// ============================================================

async function fetchWaitlistStats(
  signal?: AbortSignal,
): Promise<WaitlistStats> {
  return fetchApi<WaitlistStats>(API_ENDPOINTS.stats, signal);
}

async function fetchRecentSubscribers({
  pageParam,
  signal,
}: {
  pageParam: string | null;
  signal: AbortSignal;
}): Promise<SubscribersResponse> {
  const params = new URLSearchParams();

  params.set("limit", String(SUBSCRIBERS_PAGE_SIZE));

  if (pageParam) {
    params.set("cursor", pageParam);
  }

  return fetchApi<SubscribersResponse>(
    `${API_ENDPOINTS.subscribers}?${params.toString()}`,
    signal,
  );
}

// ============================================================
// FORMATTERS
// ============================================================

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

function getPercentage(value: number, total: number): number {
  if (total <= 0) return 0;

  return Math.round((value / total) * 100);
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const STATUS_CONFIG: Record<
  SubscriberStatus,
  {
    label: string;
    badge: string;
    dot: string;
  }
> = {
  confirmed: {
    label: "Confirmed",
    badge: "bg-[#dcfce7] text-[#15803d]",
    dot: "bg-[#16a34a]",
  },

  pending: {
    label: "Pending",
    badge: "bg-[#fef3c7] text-[#b45309]",
    dot: "bg-[#eab308]",
  },

  unsubscribed: {
    label: "Unsubscribed",
    badge: "bg-[#e5e7eb] text-[#4b5563]",
    dot: "bg-[#9ca3af]",
  },

  bounced: {
    label: "Bounced",
    badge: "bg-[#fee2e2] text-[#dc2626]",
    dot: "bg-[#ef4444]",
  },
};

// ============================================================
// CHART HELPERS
// ============================================================

function getDistributionGradient(stats: WaitlistStats): string {
  if (stats.total <= 0) {
    return "conic-gradient(#e5e7eb 0deg 360deg)";
  }

  const segments = [
    {
      value: stats.confirmed,
      color: "#0866e8",
    },
    {
      value: stats.pending,
      color: "#facc15",
    },
    {
      value: stats.unsubscribed,
      color: "#aeb6c2",
    },
    {
      value: stats.bounced,
      color: "#ef4444",
    },
  ];

  let currentAngle = 0;

  const gradientSegments = segments.map((segment) => {
    const nextAngle = currentAngle + (segment.value / stats.total) * 360;

    const result = `${segment.color} ${currentAngle}deg ${nextAngle}deg`;

    currentAngle = nextAngle;

    return result;
  });

  return `conic-gradient(${gradientSegments.join(", ")})`;
}

// ============================================================
// LOADING COMPONENTS
// ============================================================

function StatCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#e6eaf3] bg-white p-6 shadow-sm">
      <div className="mb-5 h-9 w-9 rounded-full bg-[#edf1f7]" />

      <div className="mb-3 h-8 w-28 rounded-lg bg-[#edf1f7]" />

      <div className="mb-3 h-5 w-32 rounded bg-[#edf1f7]" />

      <div className="h-4 w-24 rounded bg-[#edf1f7]" />
    </div>
  );
}

function DashboardChartSkeleton() {
  return (
    <div className="flex min-h-[290px] animate-pulse flex-col items-center justify-center gap-5 rounded-xl bg-white">
      <div className="h-48 w-48 rounded-full border-[35px] border-[#edf1f7]" />

      <div className="h-4 w-36 rounded bg-[#edf1f7]" />
    </div>
  );
}

function SubscriberTableSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-5">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="h-5 flex-1 rounded bg-[#edf1f7]" />
          <div className="h-6 w-20 rounded-full bg-[#edf1f7]" />
          <div className="h-5 w-24 rounded bg-[#edf1f7]" />
        </div>
      ))}
    </div>
  );
}

// ============================================================
// ERROR COMPONENT
// ============================================================

function ErrorMessage({
  message,
  onRetry,
  loading = false,
}: {
  message: string;
  onRetry: () => void;
  loading?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-100 bg-red-50/60 px-5 py-8 text-center">
      <AlertCircle size={30} className="text-red-500" />

      <p className="max-w-md text-sm text-[#10164d]">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg bg-[#0866e8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0756c7] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
        Try again
      </button>
    </div>
  );
}

// ============================================================
// STATISTICS CARD
// ============================================================

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconBackground,
  iconColor,
  descriptionColor,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconBackground: string;
  iconColor: string;
  descriptionColor?: string;
}) {
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-[0_2px_8px_rgba(16,22,77,0.03)] transition-shadow hover:shadow-md sm:p-6">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full ${iconBackground}`}
      >
        <Icon size={25} strokeWidth={2.5} className={iconColor} />
      </div>

      <p className="text-[28px] leading-tight font-bold tracking-tight text-[#10164d] sm:text-[30px]">
        {formatNumber(value)}
      </p>

      <h3 className="mt-1 text-[16px] font-medium text-[#10164d] sm:text-[17px]">
        {title}
      </h3>

      <p
        className={`mt-1 text-sm font-medium ${
          descriptionColor ?? "text-[#475569]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

// ============================================================
// DISTRIBUTION LEGEND
// ============================================================

function DistributionLegend({
  color,
  label,
  count,
  percentage,
}: {
  color: string;
  label: string;
  count: number;
  percentage: number;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className="mt-1.5 h-5 w-5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />

      <div className="min-w-0">
        <p className="font-semibold text-[#10164d]">{label}</p>

        <p className="text-[#334155]">
          {percentage}% ({formatNumber(count)})
        </p>
      </div>
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function WaitlistDashboard() {
  const observerRef = useRef<HTMLDivElement | null>(null);

  // ----------------------------------------------------------
  // WAITLIST STATISTICS QUERY
  // ----------------------------------------------------------

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    error: statsErrorObject,
    refetch: refetchStats,
    isFetching: statsFetching,
  } = useQuery({
    queryKey: ["admin", "waitlist", "stats"],

    queryFn: ({ signal }) => fetchWaitlistStats(signal),

    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,
    refetchOnReconnect: true,

    retry: 2,
  });

  // ----------------------------------------------------------
  // RECENT SUBSCRIBERS INFINITE QUERY
  // ----------------------------------------------------------

  const {
    data: subscribersData,
    isLoading: subscribersLoading,
    isError: subscribersError,
    error: subscribersErrorObject,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching: subscribersFetching,
    refetch: refetchSubscribers,
  } = useInfiniteQuery({
    queryKey: ["admin", "waitlist", "subscribers", "recent"],

    queryFn: ({ pageParam, signal }) =>
      fetchRecentSubscribers({
        pageParam,
        signal,
      }),

    initialPageParam: null as string | null,

    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasMore
        ? (lastPage.pagination.nextCursor ?? undefined)
        : undefined;
    },

    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,
    refetchOnReconnect: true,

    retry: 2,
  });

  // ----------------------------------------------------------
  // FLATTEN SUBSCRIBER PAGES
  // ----------------------------------------------------------

  const subscribers = useMemo(() => {
    return subscribersData?.pages.flatMap((page) => page.data) ?? [];
  }, [subscribersData]);

  // ----------------------------------------------------------
  // INFINITE SCROLL
  // ----------------------------------------------------------

  useEffect(() => {
    const target = observerRef.current;

    if (!target || !hasNextPage || subscribersError) {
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
        rootMargin: "150px",
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, subscribersError]);

  // ----------------------------------------------------------
  // DERIVED STATISTICS
  // ----------------------------------------------------------

  const total = stats?.total ?? 0;

  const confirmed = stats?.confirmed ?? 0;
  const pending = stats?.pending ?? 0;
  const unsubscribed = stats?.unsubscribed ?? 0;
  const bounced = stats?.bounced ?? 0;

  const confirmedPercentage = getPercentage(confirmed, total);

  const pendingPercentage = getPercentage(pending, total);

  const unsubscribedPercentage = getPercentage(unsubscribed, total);

  const bouncedPercentage = getPercentage(bounced, total);

  const distributionGradient = useMemo(() => {
    if (!stats) return undefined;

    return getDistributionGradient(stats);
  }, [stats]);

  // ----------------------------------------------------------
  // REFRESH STATISTICS
  // ----------------------------------------------------------

  const handleRefreshStats = async () => {
    await refetchStats();
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f7f9fe] text-[#10164d]">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <ModerationSidebar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="flex min-w-0 flex-1 flex-col">
        {/* HEADER */}

        <ModerationHeader />

        {/* PAGE CONTENT */}

        <div className="w-full flex-1 px-5 pb-8 sm:px-7 lg:px-8">
          {/* =================================================
              PAGE TITLE
          ================================================= */}

          <div className="mb-6">
            <Image
              src="/eaglespress-web-logo.png"
              alt="Eaglespress"
              width={180}
              height={45}
              preload
              className="mb-4 h-auto w-[150px] object-contain object-left md:hidden"
            />

            <h1 className="text-[30px] leading-tight font-bold tracking-tight text-[#10164d] sm:text-[36px] lg:text-[42px]">
              Waitlist Dashboard
            </h1>

            <p className="mt-2 text-[15px] text-[#10164d] sm:text-[18px]">
              Overview of your Eaglespress waitlist performance.
            </p>
          </div>

          {/* =================================================
              STATISTICS CARDS
          ================================================= */}

          <section aria-label="Waitlist statistics" className="mb-6">
            {statsLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StatCardSkeleton key={index} />
                ))}
              </div>
            ) : statsError ? (
              <ErrorMessage
                message={
                  statsErrorObject instanceof Error
                    ? statsErrorObject.message
                    : "Unable to load waitlist statistics."
                }
                onRetry={() => void refetchStats()}
                loading={statsFetching}
              />
            ) : stats ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <StatCard
                  title="Total Subscribers"
                  value={total}
                  description="All waitlist subscribers"
                  icon={UsersRound}
                  iconBackground="bg-[#e0edff]"
                  iconColor="text-[#0866e8]"
                  descriptionColor="text-[#475569]"
                />

                <StatCard
                  title="Confirmed"
                  value={confirmed}
                  description={`${confirmedPercentage}% of total`}
                  icon={CheckCircle2}
                  iconBackground="bg-[#dcfce7]"
                  iconColor="text-[#16a34a]"
                  descriptionColor="text-[#15803d]"
                />

                <StatCard
                  title="Pending"
                  value={pending}
                  description={`${pendingPercentage}% of total`}
                  icon={Clock3}
                  iconBackground="bg-[#fef3c7]"
                  iconColor="text-[#eab308]"
                  descriptionColor="text-[#475569]"
                />

                <StatCard
                  title="Unsubscribed"
                  value={unsubscribed}
                  description={`${unsubscribedPercentage}% of total`}
                  icon={CircleMinus}
                  iconBackground="bg-[#e5e7eb]"
                  iconColor="text-[#9ca3af]"
                  descriptionColor="text-[#475569]"
                />

                <StatCard
                  title="Bounced"
                  value={bounced}
                  description={`${bouncedPercentage}% of total`}
                  icon={AlertCircle}
                  iconBackground="bg-[#fee2e2]"
                  iconColor="text-[#ef4444]"
                  descriptionColor="text-[#475569]"
                />
              </div>
            ) : null}
          </section>

          {/* =================================================
              DISTRIBUTION AND QUICK ACTIONS
          ================================================= */}

          <section className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.15fr_0.95fr]">
            {/* ---------------------------------------------
                SUBSCRIBER DISTRIBUTION
            --------------------------------------------- */}

            <div className="min-w-0 rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-[0_2px_8px_rgba(16,22,77,0.03)] sm:p-6">
              <h2 className="mb-5 text-[22px] font-bold tracking-tight text-[#10164d] sm:text-[25px]">
                Subscriber Distribution
              </h2>

              {statsLoading ? (
                <DashboardChartSkeleton />
              ) : statsError ? (
                <ErrorMessage
                  message="Unable to load subscriber distribution."
                  onRetry={() => void refetchStats()}
                  loading={statsFetching}
                />
              ) : stats ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center gap-7 sm:flex-row sm:justify-around sm:gap-8">
                  {/* DONUT CHART */}

                  <div
                    className="relative flex h-[215px] w-[215px] shrink-0 items-center justify-center rounded-full sm:h-[235px] sm:w-[235px]"
                    style={{
                      background: distributionGradient,
                    }}
                    role="img"
                    aria-label={`Subscriber distribution: ${confirmedPercentage}% confirmed, ${pendingPercentage}% pending, ${unsubscribedPercentage}% unsubscribed, ${bouncedPercentage}% bounced`}
                  >
                    <div className="flex h-[135px] w-[135px] flex-col items-center justify-center rounded-full bg-white sm:h-[150px] sm:w-[150px]">
                      <p className="text-[27px] leading-tight font-bold tracking-tight text-[#10164d] sm:text-[30px]">
                        {formatNumber(total)}
                      </p>

                      <p className="text-[16px] font-medium text-[#10164d]">
                        Total
                      </p>
                    </div>
                  </div>

                  {/* LEGEND */}

                  <div className="flex w-full flex-col justify-center gap-3 sm:w-auto">
                    <DistributionLegend
                      color="#0866e8"
                      label="Confirmed"
                      count={confirmed}
                      percentage={confirmedPercentage}
                    />

                    <DistributionLegend
                      color="#facc15"
                      label="Pending"
                      count={pending}
                      percentage={pendingPercentage}
                    />

                    <DistributionLegend
                      color="#aeb6c2"
                      label="Unsubscribed"
                      count={unsubscribed}
                      percentage={unsubscribedPercentage}
                    />

                    <DistributionLegend
                      color="#ef4444"
                      label="Bounced"
                      count={bounced}
                      percentage={bouncedPercentage}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* ---------------------------------------------
                QUICK ACTIONS
            --------------------------------------------- */}

            <div className="flex min-w-0 flex-col rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-[0_2px_8px_rgba(16,22,77,0.03)] sm:p-6">
              <h2 className="mb-5 text-[22px] font-bold tracking-tight text-[#10164d] sm:text-[25px]">
                Quick Actions
              </h2>

              <div className="flex flex-1 flex-col justify-center gap-4">
                {/* VIEW ALL SUBSCRIBERS */}

                <Link
                  href="/waitlist/subscribers"
                  className="flex min-h-[68px] items-center justify-center gap-4 rounded-2xl bg-[#0866e8] px-4 py-4 text-center text-[16px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0756c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] sm:text-[18px]"
                >
                  <UsersRound
                    size={29}
                    strokeWidth={2.3}
                    className="shrink-0"
                  />

                  <span>View All Subscribers</span>

                  <ArrowRight size={23} className="shrink-0" />
                </Link>

                {/* EXPORT SUBSCRIBERS */}

                <Link
                  href="/waitlist/export"
                  className="flex min-h-[68px] items-center justify-center gap-4 rounded-2xl border border-[#0866e8] bg-white px-4 py-4 text-center text-[16px] font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] sm:text-[18px]"
                >
                  <Download size={29} strokeWidth={2.3} className="shrink-0" />

                  <span>Export Subscribers</span>
                </Link>

                {/* REFRESH STATISTICS */}

                <button
                  type="button"
                  onClick={handleRefreshStats}
                  disabled={statsFetching}
                  className="flex min-h-[68px] items-center justify-center gap-4 rounded-2xl border border-[#0866e8] bg-white px-4 py-4 text-center text-[16px] font-semibold text-[#0866e8] transition-colors hover:bg-[#edf4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[18px]"
                >
                  <RefreshCw
                    size={29}
                    strokeWidth={2.3}
                    className={`shrink-0 ${
                      statsFetching ? "animate-spin" : ""
                    }`}
                  />

                  <span>
                    {statsFetching
                      ? "Refreshing Statistics..."
                      : "Refresh Statistics"}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* =================================================
              RECENT SUBSCRIBERS
          ================================================= */}

          <section className="overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-[0_2px_8px_rgba(16,22,77,0.03)]">
            {/* ---------------------------------------------
                SECTION HEADER
            --------------------------------------------- */}

            <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6">
              <div>
                <h2 className="text-[21px] font-bold tracking-tight text-[#10164d] sm:text-[24px]">
                  Recent Subscribers
                </h2>

                <p className="mt-1 text-xs text-[#64748b] sm:text-sm">
                  Latest people who joined your waitlist.
                </p>
              </div>

              <Link
                href="/waitlist/subscribers"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0866e8] transition-colors hover:text-[#0756c7] sm:text-base"
              >
                View all
                <ArrowRight size={20} />
              </Link>
            </div>

            {/* ---------------------------------------------
                SUBSCRIBERS CONTENT
            --------------------------------------------- */}

            <div className="px-4 pb-4 sm:px-5">
              {subscribersLoading ? (
                <div className="overflow-hidden rounded-xl border border-[#e6eaf3]">
                  <SubscriberTableSkeleton />
                </div>
              ) : subscribersError && subscribers.length === 0 ? (
                <ErrorMessage
                  message={
                    subscribersErrorObject instanceof Error
                      ? subscribersErrorObject.message
                      : "Unable to load recent subscribers."
                  }
                  onRetry={() => void refetchSubscribers()}
                  loading={subscribersFetching}
                />
              ) : subscribers.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#dbe3ef] px-5 py-14 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#edf4ff]">
                    <UsersRound size={27} className="text-[#0866e8]" />
                  </div>

                  <h3 className="text-lg font-semibold text-[#10164d]">
                    No subscribers yet
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-[#64748b]">
                    Your recent waitlist subscribers will appear here once
                    people start signing up.
                  </p>
                </div>
              ) : (
                <>
                  {/* DESKTOP / TABLET TABLE */}

                  <div className="hidden overflow-x-auto rounded-xl border border-[#e6eaf3] md:block">
                    <table className="w-full min-w-[760px] border-collapse text-left">
                      <thead>
                        <tr className="bg-[#f0f3ff] text-[#10164d]">
                          <th className="px-4 py-3 text-sm font-bold">Email</th>

                          <th className="px-4 py-3 text-sm font-bold">
                            Status
                          </th>

                          <th className="px-4 py-3 text-sm font-bold">
                            Source
                          </th>

                          <th className="px-4 py-3 text-sm font-bold">
                            Date Joined
                          </th>

                          <th className="px-4 py-3 text-right text-sm font-bold">
                            Action
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {subscribers.map((subscriber) => {
                          const status = STATUS_CONFIG[subscriber.status];

                          return (
                            <tr
                              key={subscriber.id}
                              className="border-t border-[#e6eaf3] transition-colors hover:bg-[#f8faff]"
                            >
                              <td className="max-w-[260px] truncate px-4 py-3 text-sm font-medium text-[#10164d]">
                                {subscriber.email}
                              </td>

                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}
                                >
                                  {status.label}
                                </span>
                              </td>

                              <td className="px-4 py-3 text-sm text-[#334155]">
                                {subscriber.source || "Unknown"}
                              </td>

                              <td className="whitespace-nowrap px-4 py-3 text-sm text-[#334155]">
                                {formatDate(subscriber.createdAt)}
                              </td>

                              <td className="px-4 py-3 text-right">
                                <Link
                                  href={`/waitlist/subscribers/${encodeURIComponent(subscriber.id)}`}
                                  aria-label={`View subscriber ${subscriber.email}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#0866e8] px-4 py-1.5 text-xs font-semibold text-[#0866e8] transition-colors hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8]"
                                >
                                  View
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* MOBILE SUBSCRIBER CARDS */}

                  <div className="flex flex-col gap-3 md:hidden">
                    {subscribers.map((subscriber) => {
                      const status = STATUS_CONFIG[subscriber.status];

                      return (
                        <article
                          key={subscriber.id}
                          className="rounded-xl border border-[#e6eaf3] p-4 transition-colors hover:bg-[#f8faff]"
                        >
                          <div className="mb-3 flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-2">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e0edff]">
                                <UsersRound
                                  size={17}
                                  className="text-[#0866e8]"
                                />
                              </div>

                              <p className="min-w-0 break-all text-sm font-semibold text-[#10164d]">
                                {subscriber.email}
                              </p>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.badge}`}
                            >
                              {status.label}
                            </span>
                          </div>

                          <div className="mb-3 grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-[#64748b]">Source</p>

                              <p className="mt-1 text-sm font-medium text-[#10164d]">
                                {subscriber.source || "Unknown"}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-[#64748b]">
                                Date Joined
                              </p>

                              <p className="mt-1 text-sm font-medium text-[#10164d]">
                                {formatDate(subscriber.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="flex justify-end border-t border-[#e6eaf3] pt-3">
                            <Link
                              href={`/waitlist/subscribers/${encodeURIComponent(subscriber.id)}`}
                              className="inline-flex items-center gap-2 rounded-lg border border-[#0866e8] px-4 py-2 text-sm font-semibold text-[#0866e8] transition-colors hover:bg-[#0866e8] hover:text-white"
                            >
                              <Eye size={16} />
                              View Subscriber
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* ---------------------------------------
                      INFINITE SCROLL OBSERVER
                  --------------------------------------- */}

                  <div
                    ref={observerRef}
                    className="flex min-h-12 items-center justify-center py-4"
                    aria-live="polite"
                  >
                    {isFetchingNextPage ? (
                      <div className="flex items-center gap-2 text-sm font-medium text-[#64748b]">
                        <RefreshCw
                          size={17}
                          className="animate-spin text-[#0866e8]"
                        />
                        Loading more subscribers...
                      </div>
                    ) : hasNextPage ? (
                      <span className="text-xs text-[#94a3b8]">
                        Scroll to load more
                      </span>
                    ) : subscribers.length > 0 ? (
                      <span className="text-xs text-[#94a3b8]">
                        You have reached the end of the subscriber list.
                      </span>
                    ) : null}
                  </div>

                  {/* ---------------------------------------
                      NEXT PAGE ERROR
                  --------------------------------------- */}

                  {subscribersError && subscribers.length > 0 && (
                    <div className="mt-2">
                      <ErrorMessage
                        message={
                          subscribersErrorObject instanceof Error
                            ? subscribersErrorObject.message
                            : "Unable to load more subscribers."
                        }
                        onRetry={() => void fetchNextPage()}
                        loading={isFetchingNextPage}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          {/* =================================================
              FOOTER
          ================================================= */}

          <footer className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#e6eaf3] py-5 text-xs text-[#94a3b8] sm:flex-row">
            <p>
              © {new Date().getFullYear()} Eaglespress. All rights reserved.
            </p>

            <p>Waitlist Administration</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
