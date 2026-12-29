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

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.toLowerCase().includes("text/csv")) {
    throw new Error("The server did not return a valid CSV file.");
  }

  const blob = await response.blob();

  if (blob.size === 0) {
    throw new Error("The exported CSV file is empty.");
  }

  // Extract the filename from Content-Disposition.
  const disposition = response.headers.get("content-disposition");

  const filenameMatch = disposition?.match(
    /filename\s*=\s*(?:"([^"]+)"|([^;\s]+))/i,
  );

  const filename =
    filenameMatch?.[1] || filenameMatch?.[2] || "eaglespress-waitlist.csv";

  // Create a temporary download URL.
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

    // Revoke the temporary URL after the browser has
    // had time to begin processing the download.
    window.setTimeout(() => {
      window.URL.revokeObjectURL(objectUrl);
    }, 1000);
  }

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
