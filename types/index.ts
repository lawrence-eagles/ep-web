import { type LucideIcon, CheckCircle2 } from "lucide-react";

// ============================================================
// Terms of Service & Privacy Policy Types
// ============================================================

export type ContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    };

export type TermsSection = {
  id: string;
  title: string;
  blocks: ContentBlock[];
  callout?: {
    icon: "document" | "shield" | "mail" | "scale";
    text: string;
  };
};

export type PrivacyContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "subsection";
      title: string;
      blocks: PrivacyContentBlock[];
    };

export type PolicySection = {
  id: string;
  title: string;
  icon: LucideIcon;
  blocks: PrivacyContentBlock[];
};

// ============================================================
// Moderation Types
// ============================================================

export type ReportStatus = "pending" | "in_review" | "resolved" | "dismissed";

// ============================================================
// Moderation QUEUE Types
// ============================================================

export type ReportTargetType = "post" | "comment" | "user";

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

export interface ModerationReport {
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

export interface ReportsResponse {
  reports: ModerationReport[];
  pagination: ReportsPagination;
}

export interface ReportsPageParam {
  cursor?: string;
}

// ============================================================
// FILTER CONFIGURATION
// ============================================================

export const statusFilters = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In Review", value: "in_review" },
  { label: "Resolved", value: "resolved" },
  { label: "Dismissed", value: "dismissed" },
] as const;

export const targetTypeOptions = [
  { label: "All Types", value: "all" },
  { label: "Posts", value: "post" },
  { label: "Comments", value: "comment" },
  { label: "Users", value: "user" },
] as const;

export type StatusFilter = (typeof statusFilters)[number]["value"];
export type TargetFilter = (typeof targetTypeOptions)[number]["value"];

// ============================================================
// MODERATION DETAIL COMMENT TYPES
// ============================================================

export interface Report {
  id: string;
  targetType: string;
  targetId: string;
  status: ReportStatus;
  reason: string;
  details?: string | null;
  description?: string | null;
  additionalDetails?: string | null;
  resolutionNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
  reviewedAt?: string | null;
  resolvedAt?: string | null;
  reporterId?: string | null;
}

interface CommentAuthor {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

interface CommentData {
  id: string;
  content: string;
  parentId?: string | null;
  userId?: string | null;
  postId: string;
  isDeleted?: boolean;
  createdAt?: string;
}

interface PostData {
  id: string;
  title: string;
  slug?: string;
  description?: string | null;
  imageUrl?: string | null;
  url?: string | null;
}

interface CommentTarget {
  type: "comment";
  data: CommentData;
  isReply: boolean;
  author: CommentAuthor | null;
  post: PostData | null;
}

export interface ReportDetailsResponse {
  report: Report;
  target: CommentTarget | null;
  targetAvailable: boolean;
  message: string;
}

export interface ToastState {
  type: "success" | "error";
  message: string;
}

// ============================================================
// MODERATION DETAIL USER TYPES
// ============================================================

type ReportReason =
  | "spam"
  | "harassment"
  | "hate_speech"
  | "inappropriate_content"
  | "violence"
  | "misinformation"
  | "impersonation"
  | "other"
  | string;

export interface ModerationReportUser {
  id: string;
  targetId: string;
  targetType: string;
  reason: ReportReason;
  details?: string | null;
  description?: string | null;
  additionalDetails?: string | null;
  status: ReportStatus;
  createdAt?: string | Date | null;
  updatedAt?: string | Date | null;
  reviewedAt?: string | Date | null;
  resolvedAt?: string | Date | null;
  resolutionNotes?: string | null;
  reviewedBy?: string | null;
}

export interface ReportedUser {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
}

export interface ReportDetailsResponseUser {
  report: ModerationReportUser;
  target: {
    type: "user";
    data: ReportedUser;
  } | null;
  targetAvailable: boolean;
  message?: string;
}

export type ToastTypeUser = "success" | "error";

export interface ToastStateUser {
  id: number;
  type: ToastTypeUser;
  message: string;
}

// ============================================================
// BANNED USERS TYPES
// ============================================================

export interface BannedUser {
  userId: string;
  name: string;
  email: string;
  image: string | null;
  bannedBy: string | null;
  moderatorName: string | null;
  reason: string;
  bannedAt: string;
  expiresAt: string | null;
}

export interface BannedUsersResponse {
  users: BannedUser[];
  pagination: {
    limit: number;
    nextCursor: string | null;
    hasMore: boolean;
  };
}

export interface ToastStateBannedUsers {
  id: number;
  type: "success" | "error";
  message: string;
}

// ============================================================
// MODERATION HISTORY TYPES
// ============================================================

export interface Moderator {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

export interface ModerationTarget {
  type: string;
  id: string;
}

export interface ModerationAction {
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

export interface ModerationPagination {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
}

export interface ModerationHistoryResponse {
  actions: ModerationAction[];
  pagination: ModerationPagination;
}

export interface ModerationHistoryFilters {
  search: string;
  actionType: string;
  targetType: string;
  moderatorId: string;
  commentId: string;
  reportId: string;
}

export type ModerationHistoryQueryKey = readonly [
  "admin",
  "moderation-history",
  ModerationHistoryFilters,
];

// ============================================================
// WAITLIST DASHBOARD TYPES
// ============================================================

export type SubscriberStatus =
  | "pending"
  | "confirmed"
  | "unsubscribed"
  | "bounced";

export interface WaitlistStats {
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

export interface SubscribersResponse {
  data: WaitlistSubscriber[];
  pagination: SubscribersPagination;
}

// ============================================================
// WAITLIST SUBSCRIBERS TYPES
// ============================================================

export type WaitlistSubscriberStatus =
  | "pending"
  | "confirmed"
  | "unsubscribed"
  | "bounced";

type Subscriber = {
  id: string;
  email: string;
  status: WaitlistSubscriberStatus;
  source: string;
  consentAt: string | null;
  confirmedAt: string | null;
  unsubscribedAt: string | null;
  createdAt: string;
};

export type WaitlistSubscribersResponse = {
  data: Subscriber[];
  pagination: {
    limit: number;
    hasMore: boolean;
    nextCursor: string | null;
  };
};

export type SubscriberFilters = {
  search: string;
  status: WaitlistSubscriberStatus | "all";
};

// ============================================================
// WAITLIST SUBSCRIBER TYPES
// ============================================================

type SubscriberStatusDetail = "pending" | "confirmed" | "unsubscribed" | string;

export interface WaitlistSubscriberDetail {
  id: string;
  email: string;
  status: SubscriberStatusDetail;
  source: string | null;
  consentAt: string | null;
  verificationSentAt: string | null;
  confirmedAt: string | null;
  unsubscribedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriberApiResponse {
  data: WaitlistSubscriberDetail;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  icon: typeof CheckCircle2;
  color: "blue" | "green" | "gray" | "red";
}

// ============================================================
// WAITLIST EXPORT TYPES
// ============================================================

export interface WaitlistStatsExport {
  total: number;
  pending: number;
  confirmed: number;
  unsubscribed: number;
  bounced: number;
}

export interface StatsResponse {
  data?: WaitlistStatsExport;
  total?: number;
  pending?: number;
  confirmed?: number;
  unsubscribed?: number;
  bounced?: number;
}

export interface ExportResult {
  filename: string;
  size: number;
}
