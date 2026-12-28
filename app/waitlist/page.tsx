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

import { useWaitlistDashboardFetchStats } from "@/hooks/useWaitlistDashboardFetchStats";
import { useWaitlistDashboardInfiniteQuery } from "@/hooks/useWaitlistDashboardInfiniteQuery";

import {
  getPercentage,
  getDistributionGradient,
  formatNumber,
  STATUS_CONFIG,
  formatDate,
} from "@/lib/waitlistDashboard/helper";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import DashboardChartSkeleton from "@/components/waitlist/dashboard/DashboardChartSkeleton";
import DistributionLegend from "@/components/waitlist/dashboard/DistributionLegend";
import ErrorMessage from "@/components/waitlist/dashboard/ErrorMessage";
import StatCard from "@/components/waitlist/dashboard/StatCard";
import StatCardSkeleton from "@/components/waitlist/dashboard/StatCardSkeleton";
import SubscriberTableSkeleton from "@/components/waitlist/dashboard/SubscriberTableSkeleton";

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
  } = useWaitlistDashboardFetchStats();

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
    isFetchNextPageError,
    isFetching: subscribersFetching,
    refetch: refetchSubscribers,
  } = useWaitlistDashboardInfiniteQuery();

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

    // Do not initialize the observer while a background
    // refresh or another subscriber request is in progress.
    if (!target || !hasNextPage || subscribersError || subscribersFetching) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !subscribersFetching
        ) {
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
  }, [
    hasNextPage,
    isFetchingNextPage,
    subscribersFetching,
    fetchNextPage,
    subscribersError,
  ]);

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
                      SUBSCRIBER QUERY ERROR
                  --------------------------------------- */}

                  {subscribersError && subscribers.length > 0 && (
                    <div className="mt-2">
                      <ErrorMessage
                        message={
                          subscribersErrorObject instanceof Error
                            ? subscribersErrorObject.message
                            : "Unable to load more subscribers."
                        }
                        onRetry={() =>
                          void (isFetchNextPageError
                            ? fetchNextPage()
                            : refetchSubscribers())
                        }
                        loading={
                          isFetchNextPageError
                            ? isFetchingNextPage
                            : subscribersFetching
                        }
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
