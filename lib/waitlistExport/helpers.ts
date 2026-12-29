import type { WaitlistStatsExport, StatsResponse, ExportResult } from "@/types";

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

// ============================================================
// CONFIGURATION
// ============================================================

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(
  /\/+$/,
  "",
);

const STATS_ENDPOINT = `${API_BASE_URL}/api/v1/waitlist/admin/stats`;

const EXPORT_ENDPOINT = `${API_BASE_URL}/api/v1/waitlist/admin/export`;

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export async function getErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as ApiErrorResponse;

    return (
      data.error ||
      data.message ||
      `Request failed with status ${response.status}.`
    );
  } catch {
    return `Request failed with status ${response.status}.`;
  }
}

// ============================================================
// FETCH SUBSCRIBER STATISTICS
// ============================================================

export async function fetchWaitlistStats(): Promise<WaitlistStatsExport> {
  const response = await fetch(STATS_ENDPOINT, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  // Handle HTTP errors.
  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  // Parse the API response.
  const result: StatsResponse = await response.json();

  // Support both response structures:
  // { data: { total, pending, confirmed, unsubscribed, bounced } }
  // { total, pending, confirmed, unsubscribed, bounced }

  const stats = result.data ?? result;

  // Validate and narrow the response.
  if (
    typeof stats.total !== "number" ||
    !Number.isFinite(stats.total) ||
    typeof stats.pending !== "number" ||
    !Number.isFinite(stats.pending) ||
    typeof stats.confirmed !== "number" ||
    !Number.isFinite(stats.confirmed) ||
    typeof stats.unsubscribed !== "number" ||
    !Number.isFinite(stats.unsubscribed) ||
    typeof stats.bounced !== "number" ||
    !Number.isFinite(stats.bounced)
  ) {
    throw new Error(
      "Invalid subscriber statistics response. Expected valid numeric values for all statistics.",
    );
  }

  // Return an explicitly typed object.
  return {
    total: stats.total,
    pending: stats.pending,
    confirmed: stats.confirmed,
    unsubscribed: stats.unsubscribed,
    bounced: stats.bounced,
  };
}

// ============================================================
// DOWNLOAD CSV FILE
// ============================================================

export async function exportSubscribers(): Promise<ExportResult> {
  const response = await fetch(EXPORT_ENDPOINT, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "text/csv",
    },
    cache: "no-store",
  });

  // ----------------------------------------------------------
  // HANDLE HTTP ERRORS
  // ----------------------------------------------------------

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  // ----------------------------------------------------------
  // VALIDATE CONTENT TYPE
  // ----------------------------------------------------------

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.toLowerCase().includes("text/csv")) {
    throw new Error("The server did not return a valid CSV file.");
  }

  // ----------------------------------------------------------
  // READ CSV BLOB
  // ----------------------------------------------------------

  const blob = await response.blob();

  if (blob.size === 0) {
    throw new Error("The exported CSV file is empty.");
  }

  // ----------------------------------------------------------
  // EXTRACT FILENAME FROM CONTENT-DISPOSITION
  // ----------------------------------------------------------

  const disposition = response.headers.get("content-disposition") || "";

  /**
   * Extract a Content-Disposition parameter.
   *
   * Supports:
   * filename="waitlist.csv"
   * filename=waitlist.csv
   * filename*=UTF-8''waitlist%20export.csv
   */
  const getDispositionParameter = (
    header: string,
    parameter: "filename" | "filename*",
  ): string | null => {
    const escapedParameter = parameter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(
      `(?:^|;)\\s*${escapedParameter}\\s*=\\s*(?:"((?:\\\\.|[^"])*)"|([^;]*))`,
      "i",
    );

    const match = header.match(regex);

    if (!match) {
      return null;
    }

    // Quoted parameter: unescape quoted-pair characters.
    if (match[1] !== undefined) {
      return match[1].replace(/\\(.)/g, "$1").trim();
    }

    return match[2]?.trim() || null;
  };

  /**
   * Decode RFC 5987 extended filename.
   *
   * Expected format:
   * UTF-8'language'percent-encoded-value
   *
   * Unsupported encodings and malformed values return null.
   * This allows the regular filename fallback to be used.
   */
  const decodeExtendedFilename = (value: string | null): string | null => {
    if (!value) {
      return null;
    }

    const extendedMatch = value.match(/^([^']*)'[^']*'(.*)$/s);

    if (!extendedMatch) {
      return null;
    }

    const charset = extendedMatch[1].trim().toLowerCase();
    const encodedFilename = extendedMatch[2];

    // Only UTF-8 is supported.
    if (charset !== "utf-8") {
      return null;
    }

    try {
      return decodeURIComponent(encodedFilename);
    } catch {
      // Malformed percent escapes or invalid UTF-8.
      return null;
    }
  };

  // ----------------------------------------------------------
  // PRIORITIZE FILENAME*
  // ----------------------------------------------------------

  const extendedFilename = decodeExtendedFilename(
    getDispositionParameter(disposition, "filename*"),
  );

  const regularFilename = getDispositionParameter(disposition, "filename");

  // RFC 6266: filename* takes precedence over filename.
  const rawFilename =
    extendedFilename || regularFilename || "eaglespress-waitlist.csv";

  // ----------------------------------------------------------
  // SANITIZE FILENAME
  // ----------------------------------------------------------

  const filename =
    rawFilename
      // Remove directory components.
      .split(/[\\/]/)
      .pop()
      // Remove control characters and unsafe filesystem characters.
      ?.replace(/[\u0000-\u001F\u007F<>:"|?*]/g, "_")
      // Prevent leading/trailing whitespace and dots.
      .trim()
      .replace(/^\.+/, "")
      .replace(/[.\s]+$/, "") || "eaglespress-waitlist.csv";

  // ----------------------------------------------------------
  // CREATE TEMPORARY DOWNLOAD URL
  // ----------------------------------------------------------

  const objectUrl = window.URL.createObjectURL(blob);

  const downloadLink = document.createElement("a");

  downloadLink.href = objectUrl;
  downloadLink.download = filename;
  downloadLink.style.display = "none";

  document.body.appendChild(downloadLink);

  try {
    downloadLink.click();
  } finally {
    downloadLink.remove();

    // Revoke the object URL after the browser has started
    // processing the download.
    window.setTimeout(() => {
      window.URL.revokeObjectURL(objectUrl);
    }, 1000);
  }

  // ----------------------------------------------------------
  // RETURN EXPORT RESULT
  // ----------------------------------------------------------

  return {
    filename,
    size: blob.size,
  };
}

// ============================================================
// FORMATTERS
// ============================================================

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
