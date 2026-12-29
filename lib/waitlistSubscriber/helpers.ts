import type {
  WaitlistSubscriberDetail,
  SubscriberApiResponse,
  TimelineEvent,
} from "@/types";

import { CheckCircle2, Mail, UserRoundPlus, XCircle } from "lucide-react";

interface ApiErrorResponse {
  error?: string;
}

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

// ============================================================
// API ERROR
// ============================================================

export class ApiError extends Error {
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

export async function fetchSubscriber(
  subscriberId: string,
  signal?: AbortSignal,
): Promise<WaitlistSubscriberDetail> {
  const response = await fetch(SUBSCRIBER_DETAIL_ENDPOINT(subscriberId), {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  let result: unknown;

  // Parse the response body.
  try {
    result = await response.json();
  } catch {
    throw new ApiError(
      "The server returned an invalid response. Please try again.",
      response.status,
    );
  }

  // Validate that the response body is a non-null object.
  // Arrays are not valid API response objects either.
  if (typeof result !== "object" || result === null || Array.isArray(result)) {
    throw new ApiError(
      "The server returned an invalid response. Please try again.",
      response.status,
    );
  }

  // Handle unsuccessful HTTP responses.
  if (!response.ok) {
    const message =
      "error" in result &&
      typeof result.error === "string" &&
      result.error.trim().length > 0
        ? result.error
        : "Unable to load subscriber details.";

    throw new ApiError(message, response.status);
  }

  // Validate the successful response structure.
  if (
    !("data" in result) ||
    typeof result.data !== "object" ||
    result.data === null ||
    Array.isArray(result.data)
  ) {
    throw new ApiError(
      "The server returned incomplete subscriber information.",
      response.status,
    );
  }

  // Validate the required subscriber fields.
  if (
    !("id" in result.data) ||
    typeof result.data.id !== "string" ||
    result.data.id.trim().length === 0 ||
    !("email" in result.data) ||
    typeof result.data.email !== "string" ||
    result.data.email.trim().length === 0
  ) {
    throw new ApiError(
      "The server returned incomplete subscriber information.",
      response.status,
    );
  }

  return result.data as WaitlistSubscriberDetail;
}

// ============================================================
// DATE UTILITIES
// ============================================================

export function isValidDate(value: string | null | undefined): boolean {
  if (!value) return false;

  return !Number.isNaN(new Date(value).getTime());
}

export function formatDate(value: string | null | undefined): string {
  if (!isValidDate(value)) return "—";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value!));
}

export function formatTime(value: string | null | undefined): string {
  if (!isValidDate(value)) return "";

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value!));
}

export function formatDateTime(value: string | null | undefined): string {
  if (!isValidDate(value)) return "—";

  return `${formatDate(value)} • ${formatTime(value)}`;
}

export function formatStatus(status: string): string {
  return status
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function formatSource(source: string | null): string {
  if (!source) return "—";

  return source
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// ============================================================
// ACTIVITY TIMELINE
// ============================================================

export function getTimelineEvents(
  subscriber: WaitlistSubscriberDetail,
): TimelineEvent[] {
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
