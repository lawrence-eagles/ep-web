import type { ModerationReport, ReportTargetType } from "@/types";

import { FileText, MessageSquare, Users } from "lucide-react";

export function getReportTitle(report: ModerationReport): string {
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

export function getReportImage(report: ModerationReport): string | null {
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

export function getReportTypeLabel(reason: string): string {
  return reason
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function getRelativeTime(dateString: string): string {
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

export function getTargetIcon(targetType: ReportTargetType) {
  switch (targetType) {
    case "post":
      return FileText;

    case "comment":
      return MessageSquare;

    case "user":
      return Users;
  }
}

export function getReporterLabel(report: ModerationReport): string {
  // The current controller returns the reports table,
  // not a joined reporter profile.
  // Avoid presenting a reporter ID as a person's name.
  return `Reporter ${report.reporterId.slice(0, 8)}`;
}
