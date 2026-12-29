"use client";

import { useCallback, useMemo, useState } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import { ArrowLeft, Check, Copy, RefreshCw } from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";
import StatusBadge from "@/components/waitlist/subscriber/StatusBadge";
import DetailRow from "@/components/waitlist/subscriber/DetailRow";
import Timeline from "@/components/waitlist/subscriber/Timeline";
import SubscriberLoadingSkeleton from "@/components/waitlist/subscriber/SubscriberLoadingSkeleton";
import SubscriberError from "@/components/waitlist/subscriber/SubscriberError";
import SubscriberNotFound from "@/components/waitlist/subscriber/SubscriberNotFound";

import { useWaitlistSubscriberFetch } from "@/hooks/useWaitlistSubscriberFetch";

import {
  getTimelineEvents,
  ApiError,
  formatDateTime,
  formatSource,
} from "@/lib/waitlistSubscriber/helpers";

// ============================================================
// MAIN PAGE
// ============================================================

export default function WaitlistSubscriberDetail() {
  const params = useParams<{ id: string }>();

  const subscriberId = params?.id;

  const [copied, setCopied] = useState(false);

  // ----------------------------------------------------------
  // REACT QUERY
  // ----------------------------------------------------------

  const {
    data: subscriber,
    isLoading,
    isPending,
    isError,
    error,
    isFetching,
    isRefetching,
    refetch,
  } = useWaitlistSubscriberFetch(subscriberId);

  // ----------------------------------------------------------
  // TIMELINE
  // ----------------------------------------------------------

  const timelineEvents = useMemo(
    () => (subscriber ? getTimelineEvents(subscriber) : []),
    [subscriber],
  );

  // ----------------------------------------------------------
  // COPY EMAIL
  // ----------------------------------------------------------

  const handleCopyEmail = useCallback(async () => {
    if (!subscriber?.email) return;

    try {
      await navigator.clipboard.writeText(subscriber.email);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }, [subscriber?.email]);

  // ----------------------------------------------------------
  // LOADING / INVALID ID
  // ----------------------------------------------------------

  // isPending also covers initial queries paused while offline.
  const isInitialLoading = !subscriber && (isPending || !subscriberId);

  const isNotFound = error instanceof ApiError && error.status === 404;

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#f0f6ff] text-[#10164d]">
      {/* ====================================================
          SIDEBAR
      ==================================================== */}

      <ModerationSidebar />

      {/* ====================================================
          MAIN CONTENT
      ==================================================== */}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}

        <ModerationHeader />

        {/* Page content */}

        <main className="min-w-0 flex-1 px-4 pb-10 sm:px-6 lg:px-7">
          {/* Invalid ID */}

          {!subscriberId ? (
            <SubscriberError
              message="A valid subscriber ID is required to load this page."
              onRetry={() => window.location.reload()}
              isRetrying={false}
            />
          ) : isInitialLoading ? (
            <SubscriberLoadingSkeleton />
          ) : isError && !subscriber ? (
            isNotFound ? (
              <SubscriberNotFound />
            ) : (
              <SubscriberError
                message={
                  error?.message ||
                  "Something went wrong while loading subscriber information."
                }
                onRetry={() => {
                  void refetch();
                }}
                isRetrying={isRefetching}
              />
            )
          ) : subscriber ? (
            <div className="space-y-7">
              {/* ============================================
                  SUBSCRIBER PROFILE HEADER
              ============================================ */}

              <section className="rounded-2xl border border-[#e6eaf3] bg-white px-6 py-6 shadow-[0_2px_8px_rgba(16,22,77,0.04)] sm:px-8 sm:py-7 lg:px-10">
                {/* Back button */}

                <Link
                  href="/waitlist/subscribers"
                  className="inline-flex min-h-12 items-center gap-3 rounded-xl border border-[#d7e2f3] px-4 text-[15px] font-medium text-[#10164d] transition-colors hover:border-[#0866e8] hover:bg-[#f4f8ff] hover:text-[#0866e8]"
                >
                  <ArrowLeft size={21} strokeWidth={2.2} />
                  Back to Subscribers
                </Link>

                {/* Subscriber heading */}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                      <h1 className="min-w-0 break-all text-[25px] leading-tight font-bold tracking-tight text-[#10164d] sm:text-[32px] lg:text-[36px]">
                        {subscriber.email}
                      </h1>

                      <StatusBadge status={subscriber.status} large />
                    </div>

                    {/* Subscriber ID */}

                    <p className="mt-5 break-all text-[14px] text-[#34456f] sm:text-[17px]">
                      <span className="font-medium">Subscriber ID:</span>{" "}
                      {subscriber.id}
                    </p>

                    {/* Joined date */}

                    <p className="mt-2 text-[14px] text-[#34456f] sm:text-[17px]">
                      <span className="font-medium">Joined:</span>{" "}
                      {formatDateTime(subscriber.createdAt)}
                    </p>
                  </div>

                  {/* Copy email */}

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-5 text-[14px] font-semibold transition-colors sm:text-[15px] ${
                      copied
                        ? "border-[#b8efd0] bg-[#e8fbf0] text-[#079653]"
                        : "border-[#d7e2f3] bg-white text-[#0866e8] hover:border-[#0866e8] hover:bg-[#f4f8ff]"
                    }`}
                    aria-label="Copy subscriber email"
                  >
                    {copied ? <Check size={19} /> : <Copy size={19} />}

                    {copied ? "Copied!" : "Copy Email"}
                  </button>
                </div>

                {/* Background refetch indicator */}

                {isFetching && !isLoading && (
                  <div className="mt-5 flex items-center gap-2 text-xs text-[#64708d]">
                    <RefreshCw size={13} className="animate-spin" />
                    Refreshing subscriber information...
                  </div>
                )}
              </section>

              {/* ============================================
                  BACKGROUND REFRESH ERROR
              ============================================ */}

              {isError && subscriber && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#fecaca] bg-[#fff5f5] px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#b42318]">
                      Unable to refresh subscriber information
                    </p>

                    <p className="mt-1 text-sm text-[#8f3535]">
                      {error?.message ||
                        "Your displayed information may be outdated. Please try refreshing again."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      void refetch();
                    }}
                    disabled={isFetching}
                    className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-[#fecaca] bg-white px-4 text-sm font-semibold text-[#b42318] transition-colors hover:bg-[#fff0f0] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RefreshCw
                      size={15}
                      className={isFetching ? "animate-spin" : ""}
                    />

                    {isFetching ? "Retrying..." : "Retry"}
                  </button>
                </div>
              )}

              {/* ============================================
                  SUBSCRIBER INFORMATION + TIMELINE
              ============================================ */}

              <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.15fr_1fr]">
                {/* ========================================
                    SUBSCRIPTION INFORMATION
                ======================================== */}

                <section className="overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-[0_2px_8px_rgba(16,22,77,0.04)]">
                  {/* Card header */}

                  <div className="border-b border-[#edf0f6] px-6 py-5 sm:px-7">
                    <h2 className="text-[23px] font-bold tracking-tight text-[#10164d] sm:text-[26px]">
                      Subscription Information
                    </h2>
                  </div>

                  {/* Details */}

                  <dl className="px-6 py-3 sm:px-7">
                    <DetailRow label="Email" value={subscriber.email} />

                    <DetailRow label="Status">
                      <StatusBadge status={subscriber.status} />
                    </DetailRow>

                    <DetailRow
                      label="Source"
                      value={formatSource(subscriber.source)}
                    />

                    <DetailRow
                      label="Consent Date"
                      value={formatDateTime(subscriber.consentAt)}
                    />

                    <DetailRow
                      label="Verification Email Sent"
                      value={formatDateTime(subscriber.verificationSentAt)}
                    />

                    <DetailRow
                      label="Confirmation Date"
                      value={formatDateTime(subscriber.confirmedAt)}
                    />

                    <DetailRow
                      label="Registration Date"
                      value={formatDateTime(subscriber.createdAt)}
                    />

                    <DetailRow
                      label="Unsubscription Date"
                      value={formatDateTime(subscriber.unsubscribedAt)}
                    />

                    <DetailRow
                      label="Last Updated"
                      value={formatDateTime(subscriber.updatedAt)}
                    />
                  </dl>
                </section>

                {/* ========================================
                    ACTIVITY TIMELINE
                ======================================== */}

                <section className="overflow-hidden rounded-2xl border border-[#e6eaf3] bg-white shadow-[0_2px_8px_rgba(16,22,77,0.04)]">
                  {/* Card header */}

                  <div className="border-b border-[#edf0f6] px-6 py-5 sm:px-7">
                    <h2 className="text-[23px] font-bold tracking-tight text-[#10164d] sm:text-[26px]">
                      Activity Timeline
                    </h2>
                  </div>

                  {/* Timeline events */}

                  <Timeline events={timelineEvents} />
                </section>
              </div>

              {/* ============================================
                  FOOTER / REFRESH
              ============================================ */}

              <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
                <p className="text-xs text-[#71809e]">
                  Subscriber information is automatically refreshed according to
                  the dashboard's caching policy.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    void refetch();
                  }}
                  disabled={isFetching}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#d7e2f3] bg-white px-4 text-sm font-medium text-[#34456f] transition-colors hover:border-[#0866e8] hover:text-[#0866e8] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw
                    size={15}
                    className={isFetching ? "animate-spin" : ""}
                  />
                  Refresh Details
                </button>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
