import type { ModerationReport, ReportTargetType } from "@/types";

import { FileText, MessageSquare, Users } from "lucide-react";

import {
  differenceInHours,
  differenceInMinutes,
  differenceInSeconds,
  isValid,
  parseISO,
} from "date-fns";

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
  if (!dateString || typeof dateString !== "string") {
    return "Unknown date";
  }

  const date = parseISO(dateString);

  if (!isValid(date)) {
    return "Unknown date";
  }

  const now = new Date();

  // Prevent future dates from displaying negative relative times.
  if (date.getTime() > now.getTime()) {
    return "Just now";
  }

  const seconds = differenceInSeconds(now, date);

  if (seconds < 60) {
    return "Just now";
  }

  const minutes = differenceInMinutes(now, date);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = differenceInHours(now, date);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  // Calculate elapsed 24-hour periods instead of local-day periods.
  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d ago`;
  }

  // Preserve weeks before calculating months.
  const weeks = Math.floor(days / 7);

  if (days < 30) {
    return `${weeks}w ago`;
  }

  // Preserve the 365-day boundary.
  // This prevents 360–364 days from returning "0y ago".
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months}mo ago`;
  }

  const years = Math.floor(days / 365);

  return `${years}y ago`;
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
