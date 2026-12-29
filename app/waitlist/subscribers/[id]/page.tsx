"use client";

import { useCallback, useMemo, useState } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Copy,
  Mail,
  RefreshCw,
  UserRoundPlus,
  XCircle,
} from "lucide-react";

import { useQuery } from "@tanstack/react-query";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(
  /\/+$/,
  "",
);

const SUBSCRIBER_DETAIL_ENDPOINT = (subscriberId: string) =>
  `${API_BASE_URL}/api/v1/waitlist/admin/subscribers/${encodeURIComponent(
    subscriberId,
  )}`;

const QUERY_STALE_TIME = 30 * 1000;
const QUERY_GC_TIME = 5 * 60 * 1000;

// ============================================================
// TYPES
// ============================================================

type SubscriberStatus = "pending" | "confirmed" | "unsubscribed" | string;

interface WaitlistSubscriber {
  id: string;
  email: string;
  status: SubscriberStatus;
  source: string | null;
  consentAt: string | null;
  verificationSentAt: string | null;
  confirmedAt: string | null;
  unsubscribedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface SubscriberApiResponse {
  data: WaitlistSubscriber;
}

interface ApiErrorResponse {
  error?: string;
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
// FETCH SUBSCRIBER
// ============================================================

async function fetchSubscriber(
  subscriberId: string,
  signal?: AbortSignal,
): Promise<WaitlistSubscriber> {
  const response = await fetch(SUBSCRIBER_DETAIL_ENDPOINT(subscriberId), {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  let result: SubscriberApiResponse | ApiErrorResponse;

  try {
    result = await response.json();
  } catch {
    throw new ApiError(
      "The server returned an invalid response. Please try again.",
      response.status,
    );
  }

  if (!response.ok) {
    const message =
      "error" in result && result.error
        ? result.error
        : "Unable to load subscriber details.";

    throw new ApiError(message, response.status);
  }

  if (
    !("data" in result) ||
    !result.data ||
    typeof result.data.id !== "string" ||
    typeof result.data.email !== "string"
  ) {
    throw new ApiError(
      "The server returned incomplete subscriber information.",
      response.status,
    );
  }

  return result.data;
}

// ============================================================
// DATE UTILITIES
// ============================================================

function isValidDate(value: string | null | undefined): boolean {
  if (!value) return false;

  return !Number.isNaN(new Date(value).getTime());
}

function formatDate(value: string | null | undefined): string {
  if (!isValidDate(value)) return "—";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value!));
}

function formatTime(value: string | null | undefined): string {
  if (!isValidDate(value)) return "";

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value!));
}

function formatDateTime(value: string | null | undefined): string {
  if (!isValidDate(value)) return "—";

  return `${formatDate(value)} • ${formatTime(value)}`;
}

function formatStatus(status: string): string {
  return status
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatSource(source: string | null): string {
  if (!source) return "—";

  return source
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// ============================================================
// STATUS COMPONENT
// ============================================================

function StatusBadge({
  status,
  large = false,
}: {
  status: string;
  large?: boolean;
}) {
  const normalizedStatus = status.toLowerCase();

  const isConfirmed = normalizedStatus === "confirmed";
  const isUnsubscribed = normalizedStatus === "unsubscribed";

  const Icon = isConfirmed ? CheckCircle2 : isUnsubscribed ? XCircle : Clock3;

  const styles = isConfirmed
    ? "border-[#b8efd0] bg-[#e8fbf0] text-[#079653]"
    : isUnsubscribed
      ? "border-[#fecaca] bg-[#fff0f0] text-[#dc2626]"
      : "border-[#fed7aa] bg-[#fff7ed] text-[#c66b13]";

  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border font-semibold ${styles} ${
        large ? "px-4 py-2 text-[16px]" : "px-3 py-1.5 text-[14px]"
      }`}
    >
      <Icon size={large ? 19 : 16} strokeWidth={2.5} />

      {formatStatus(status)}
    </span>
  );
}

// ============================================================
// DETAIL ROW
// ============================================================

function DetailRow({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-4 border-b border-[#e9edf5] px-1 py-[11px] last:border-b-0 max-sm:grid-cols-1 max-sm:gap-1">
      <dt className="text-[15px] font-medium text-[#10164d] sm:text-[16px]">
        {label}
      </dt>

      <dd className="min-w-0 break-words text-[15px] text-[#10164d] sm:text-[16px]">
        {children ?? value ?? "—"}
      </dd>
    </div>
  );
}

// ============================================================
// ACTIVITY TIMELINE TYPES
// ============================================================

interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  icon: typeof CheckCircle2;
  color: "blue" | "green" | "gray" | "red";
}

// ============================================================
// ACTIVITY TIMELINE
// ============================================================

function getTimelineEvents(subscriber: WaitlistSubscriber): TimelineEvent[] {
  const events: TimelineEvent[] = [];

  if (isValidDate(subscriber.createdAt)) {
    events.push({
      id: "joined",
      title: "Joined Waitlist",
      date: subscriber.createdAt,
      icon: UserRoundPlus,
      color: "blue",
    });
  }

  if (isValidDate(subscriber.consentAt)) {
    events.push({
      id: "consent",
      title: "Gave Consent",
      date: subscriber.consentAt!,
      icon: CheckCircle2,
      color: "blue",
    });
  }

  if (isValidDate(subscriber.verificationSentAt)) {
    events.push({
      id: "verification",
      title: "Verification Email Sent",
      date: subscriber.verificationSentAt!,
      icon: Mail,
      color: "blue",
    });
  }

  if (isValidDate(subscriber.confirmedAt)) {
    events.push({
      id: "confirmed",
      title: "Email Confirmed",
      date: subscriber.confirmedAt!,
      icon: CheckCircle2,
      color: "green",
    });
  }

  if (isValidDate(subscriber.unsubscribedAt)) {
    events.push({
      id: "unsubscribed",
      title: "Unsubscribed",
      date: subscriber.unsubscribedAt!,
      icon: XCircle,
      color: "red",
    });
  }

  return events.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
}

function Timeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) {
    return (
      <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 text-center">
        <Clock3 size={32} className="text-[#a4afc3]" />

        <p className="text-[14px] font-medium text-[#64708d]">
          No activity available yet.
        </p>
      </div>
    );
  }

  const iconStyles = {
    blue: "bg-[#eaf3ff] text-[#0866e8]",
    green: "bg-[#e7fbef] text-[#08a45d]",
    gray: "bg-[#f1f4f9] text-[#64748b]",
    red: "bg-[#fff0f0] text-[#dc2626]",
  };

  return (
    <div className="px-5 py-5 sm:px-7">
      {events.map((event, index) => {
        const Icon = event.icon;
        const isLast = index === events.length - 1;

        return (
          <div key={event.id} className="relative flex gap-5">
            {/* Timeline connector */}

            {!isLast && (
              <div className="absolute top-[64px] bottom-0 left-[35px] w-[2px] bg-[#dce7f8]" />
            )}

            {/* Timeline icon */}

            <div
              className={`relative z-10 flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full ${iconStyles[event.color]}`}
            >
              <Icon size={26} strokeWidth={2.5} />
            </div>

            {/* Timeline content */}

            <div className="min-w-0 flex-1 pt-2 pb-7">
              <h3 className="text-[16px] font-semibold tracking-tight text-[#10164d] sm:text-[17px]">
                {event.title}
              </h3>

              <p className="mt-1 text-[14px] text-[#34456f] sm:text-[15px]">
                {formatDateTime(event.date)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// LOADING SKELETON
// ============================================================

function SubscriberLoadingSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header card */}

      <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7 shadow-sm sm:p-9">
        <div className="h-10 w-56 rounded-lg bg-[#edf1f7]" />

        <div className="mt-8 h-9 max-w-[500px] rounded-lg bg-[#edf1f7]" />

        <div className="mt-5 h-5 max-w-[350px] rounded bg-[#edf1f7]" />

        <div className="mt-3 h-5 max-w-[270px] rounded bg-[#edf1f7]" />
      </div>

      {/* Information cards */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.15fr_1fr]">
        <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7">
          <div className="mb-7 h-8 w-64 rounded bg-[#edf1f7]" />

          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex justify-between gap-5 border-b border-[#edf1f7] py-4"
            >
              <div className="h-5 w-28 rounded bg-[#edf1f7]" />
              <div className="h-5 w-48 rounded bg-[#edf1f7]" />
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#e6eaf3] bg-white p-7">
          <div className="mb-8 h-8 w-52 rounded bg-[#edf1f7]" />

          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="mb-8 flex gap-5">
              <div className="h-16 w-16 rounded-full bg-[#edf1f7]" />

              <div className="flex-1 space-y-3 pt-2">
                <div className="h-5 w-36 rounded bg-[#edf1f7]" />
                <div className="h-4 w-44 rounded bg-[#edf1f7]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ERROR STATE
// ============================================================

function SubscriberError({
  message,
  onRetry,
  isRetrying,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 py-12 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fff0f0]">
        <CircleAlert size={30} className="text-[#dc2626]" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-[#10164d]">
        Unable to load subscriber
      </h2>

      <p className="mt-2 max-w-md text-[14px] leading-6 text-[#64708d]">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0866e8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw size={17} className={isRetrying ? "animate-spin" : ""} />

        {isRetrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}

// ============================================================
// NOT FOUND STATE
// ============================================================

function SubscriberNotFound() {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 py-12 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#edf3ff]">
        <Mail size={30} className="text-[#0866e8]" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-[#10164d]">
        Subscriber not found
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#64708d]">
        This subscriber may have been deleted or the subscriber ID may be
        invalid.
      </p>

      <Link
        href="/waitlist/subscribers"
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0866e8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7]"
      >
        <ArrowLeft size={17} />
        Back to Subscribers
      </Link>
    </div>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function WaitlistSubscriber() {
  const params = useParams<{ id: string }>();

  const subscriberId = params?.id;

  const [copied, setCopied] = useState(false);

  // ----------------------------------------------------------
  // REACT QUERY
  // ----------------------------------------------------------

  const {
    data: subscriber,
    isLoading,
    isError,
    error,
    isFetching,
    isRefetching,
    refetch,
  } = useQuery<WaitlistSubscriber, ApiError>({
    queryKey: ["admin", "waitlist", "subscriber", subscriberId],

    queryFn: ({ signal }) => fetchSubscriber(subscriberId, signal),

    enabled: Boolean(subscriberId),

    staleTime: QUERY_STALE_TIME,

    gcTime: QUERY_GC_TIME,

    refetchOnWindowFocus: true,

    refetchOnReconnect: true,

    retry: (failureCount, queryError) => {
      if (
        queryError instanceof ApiError &&
        queryError.status >= 400 &&
        queryError.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });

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

  const isInitialLoading = !subscriber && (isLoading || !subscriberId);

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
