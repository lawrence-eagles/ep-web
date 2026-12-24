import { format, isValid } from "date-fns";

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
// HELPERS
// ============================================================

export function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function formatActionType(actionType: string): string {
  return actionType
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function truncateId(id: string, length = 12): string {
  if (id.length <= length) return id;

  return `${id.slice(0, length)}...`;
}

export function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (!isValid(parsedDate)) {
    return "Invalid date";
  }

  return format(parsedDate, "MMM d, yyyy");
}

export function formatTime(date: string): string {
  const parsedDate = new Date(date);

  if (!isValid(parsedDate)) {
    return "";
  }

  return format(parsedDate, "h:mm aa");
}

export function formatDateTime(date: string): string {
  const parsedDate = new Date(date);

  if (!isValid(parsedDate)) {
    return "Invalid date";
  }

  return format(parsedDate, "MMM d, yyyy, h:mm:ss aa");
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
