"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import {
  AlertCircle,
  Check,
  Download,
  FileText,
  Info,
  Loader2,
  RefreshCw,
} from "lucide-react";

import ModerationSidebar from "@/components/moderation/ModerationSidebar";
import ModerationHeader from "@/components/moderation/ModerationHeader";

// ============================================================
// TYPES
// ============================================================

interface WaitlistStats {
  total: number;
  pending: number;
  confirmed: number;
  unsubscribed: number;
  bounced: number;
}

interface StatsResponse {
  data?: WaitlistStats;
  total?: number;
  pending?: number;
  confirmed?: number;
  unsubscribed?: number;
  bounced?: number;
}

interface ExportResult {
  filename: string;
  size: number;
}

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

const QUERY_KEY = ["waitlist", "export", "stats"] as const;

// ============================================================
// QUERY CONFIGURATION
// ============================================================

const QUERY_STALE_TIME = 30 * 1000;
const QUERY_GC_TIME = 5 * 60 * 1000;

// ============================================================
// HELPER FUNCTIONS
// ============================================================

async function getErrorMessage(response: Response): Promise<string> {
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

async function fetchWaitlistStats(): Promise<WaitlistStats> {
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

async function exportSubscribers(): Promise<ExportResult> {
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

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

// ============================================================
// LOADING SKELETON
// ============================================================

function StatsSkeleton() {
  return (
    <div
      aria-label="Loading subscriber statistics"
      aria-busy="true"
      className="grid grid-cols-1 gap-6 rounded-[20px] border border-[#e0e4ee] bg-white p-7 sm:grid-cols-2 sm:p-8"
    >
      <div className="flex items-center gap-8 border-b border-[#e0e4ee] pb-6 sm:border-r sm:border-b-0 sm:pb-0">
        <div className="h-[118px] w-[118px] shrink-0 animate-pulse rounded-full bg-[#eaf1ff]" />

        <div className="flex flex-col gap-3">
          <div className="h-10 w-36 animate-pulse rounded-lg bg-[#eaf1ff]" />
          <div className="h-6 w-40 animate-pulse rounded-lg bg-[#edf1f7]" />
        </div>
      </div>

      <div className="flex items-center gap-8 sm:pl-8">
        <div className="h-[118px] w-[118px] shrink-0 animate-pulse rounded-full bg-[#eaf1ff]" />

        <div className="flex flex-col gap-3">
          <div className="h-8 w-36 animate-pulse rounded-lg bg-[#eaf1ff]" />
          <div className="h-6 w-48 animate-pulse rounded-lg bg-[#edf1f7]" />
        </div>
      </div>
    </div>
  );
}

// ============================================================
// COMPONENT: EXPORT PAGE
// ============================================================

export default function Export() {
  // ----------------------------------------------------------
  // REACT QUERY: SUBSCRIBER STATISTICS
  // ----------------------------------------------------------

  const {
    data: stats,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery<WaitlistStats, Error>({
    queryKey: QUERY_KEY,
    queryFn: fetchWaitlistStats,
    staleTime: QUERY_STALE_TIME,
    gcTime: QUERY_GC_TIME,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });

  // ----------------------------------------------------------
  // REACT QUERY: CSV EXPORT MUTATION
  // ----------------------------------------------------------

  const {
    mutate: handleExport,
    isPending: isExporting,
    isError: isExportError,
    error: exportError,
    isSuccess: exportSuccess,
    data: exportResult,
    reset: resetExport,
  } = useMutation<ExportResult, Error>({
    mutationFn: exportSubscribers,
  });

  // ----------------------------------------------------------
  // EXPORT HANDLER
  // ----------------------------------------------------------

  const onExportClick = () => {
    resetExport();
    handleExport();
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="flex min-h-screen bg-[#eef3ff] p-[7px] text-[#10164d]">
      <div className="flex min-h-[calc(100vh-14px)] w-full overflow-hidden rounded-[20px] border border-[#e0e7f3] bg-white shadow-[0_2px_12px_rgba(16,22,77,0.04)]">
        {/* ==================================================
            SIDEBAR
        ================================================== */}

        <ModerationSidebar />

        {/* ==================================================
            MAIN CONTENT
        ================================================== */}

        <main className="flex min-w-0 flex-1 flex-col">
          {/* HEADER */}

          <ModerationHeader />

          {/* PAGE CONTENT */}

          <div className="flex-1 px-8 pb-10 pt-5 max-sm:px-4 max-sm:pt-6">
            {/* ==================================================
                PAGE TITLE
            ================================================== */}

            <div className="mb-7">
              <h1 className="text-[32px] font-bold tracking-tight text-[#10164d] max-sm:text-[26px]">
                Export Subscribers
              </h1>

              <p className="mt-1 text-[19px] text-[#34416f] max-sm:text-[15px]">
                Download your waitlist subscribers as a CSV file.
              </p>
            </div>

            {/* ==================================================
                SUBSCRIBER STATISTICS / CSV FORMAT
            ================================================== */}

            {isLoading ? (
              <StatsSkeleton />
            ) : isError && !stats ? (
              <section
                aria-live="polite"
                className="flex flex-col items-center justify-center rounded-[20px] border border-red-200 bg-red-50 px-6 py-10 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <AlertCircle size={28} />
                </div>

                <h2 className="text-lg font-semibold text-[#10164d]">
                  Unable to load subscriber statistics
                </h2>

                <p className="mt-2 max-w-md text-sm text-[#64708f]">
                  {error?.message ||
                    "Something went wrong while retrieving subscriber statistics."}
                </p>

                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0866e8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0755c4] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    size={17}
                    className={isFetching ? "animate-spin" : ""}
                  />
                  Try Again
                </button>
              </section>
            ) : (
              <section
                aria-label="Export information"
                className="grid grid-cols-1 gap-6 rounded-[20px] border border-[#e0e4ee] bg-white p-7 sm:grid-cols-2 sm:p-8"
              >
                {/* TOTAL SUBSCRIBERS */}

                <div className="flex min-w-0 items-center gap-8 border-b border-[#e0e4ee] pb-6 sm:border-r sm:border-b-0 sm:pb-0">
                  <div className="flex h-[118px] w-[118px] shrink-0 items-center justify-center rounded-full bg-[#e7f0ff] text-[#0866e8] max-sm:h-[78px] max-sm:w-[78px]">
                    <Download
                      size={66}
                      strokeWidth={2.5}
                      className="max-sm:h-11 max-sm:w-11"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[44px] leading-tight font-bold tracking-tight text-[#10164d] max-sm:text-[32px]">
                      {formatNumber(stats?.total ?? 0)}
                    </p>

                    <p className="mt-1 text-[21px] text-[#34416f] max-sm:text-[16px]">
                      Total Subscribers
                    </p>

                    {isFetching && (
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#64708f]">
                        <Loader2 size={12} className="animate-spin" />
                        Updating...
                      </span>
                    )}
                  </div>
                </div>

                {/* CSV FORMAT */}

                <div className="flex min-w-0 items-center gap-8 sm:pl-8">
                  <div className="flex h-[118px] w-[118px] shrink-0 items-center justify-center rounded-full bg-[#e7f0ff] text-[#0866e8] max-sm:h-[78px] max-sm:w-[78px]">
                    <FileText
                      size={66}
                      strokeWidth={2.5}
                      className="max-sm:h-11 max-sm:w-11"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-[29px] font-bold tracking-tight text-[#10164d] max-sm:text-[23px]">
                      CSV Format
                    </h2>

                    <p className="mt-1 text-[19px] leading-relaxed text-[#34416f] max-sm:text-[15px]">
                      Includes all subscriber records
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* ==================================================
                CSV FILE CONTENTS
            ================================================== */}

            <section
              aria-labelledby="csv-includes-heading"
              className="mt-7 rounded-[20px] border border-[#c6d8f5] bg-[#e7f0ff] px-9 py-7 max-sm:px-5 max-sm:py-6"
            >
              <h2
                id="csv-includes-heading"
                className="mb-6 text-[27px] font-bold tracking-tight text-[#10164d] max-sm:text-[22px]"
              >
                CSV File Includes
              </h2>

              <div className="grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2">
                {/* LEFT COLUMN */}

                <div className="flex flex-col gap-4">
                  {[
                    "Email address",
                    "Subscription status",
                    "Signup source",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-6">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16a765] text-white max-sm:h-8 max-sm:w-8">
                        <Check size={24} strokeWidth={3} />
                      </span>

                      <span className="text-[20px] text-[#10164d] max-sm:text-[16px]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* RIGHT COLUMN */}

                <div className="flex flex-col gap-4">
                  {[
                    "Consent date",
                    "Confirmation date",
                    "Unsubscription date",
                    "Registration date",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-6">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16a765] text-white max-sm:h-8 max-sm:w-8">
                        <Check size={24} strokeWidth={3} />
                      </span>

                      <span className="text-[20px] text-[#10164d] max-sm:text-[16px]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ==================================================
                EXPORT ACTION
            ================================================== */}

            <section className="mt-7 rounded-[20px] border border-[#e0e4ee] bg-white p-6 max-sm:p-5">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                {/* EXPORT BUTTON */}

                <button
                  type="button"
                  onClick={onExportClick}
                  disabled={isExporting}
                  aria-label="Export all waitlist subscribers as CSV"
                  className="inline-flex min-h-[76px] w-full shrink-0 items-center justify-center gap-5 rounded-xl bg-[#0866e8] px-10 text-[21px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#0755c4] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {isExporting ? (
                    <>
                      <Loader2 size={31} className="animate-spin" />

                      <span>Exporting...</span>
                    </>
                  ) : (
                    <>
                      <Download size={33} strokeWidth={2.5} />

                      <span>Export CSV</span>
                    </>
                  )}
                </button>

                {/* DIVIDER */}

                <div className="hidden h-[76px] w-px shrink-0 bg-[#dce2ef] sm:block" />

                {/* INFORMATION */}

                <div className="flex min-w-0 items-center gap-4 sm:pl-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7f0ff] text-[#0866e8]">
                    <Info
                      size={25}
                      fill="currentColor"
                      className="text-[#0866e8] [&_circle]:text-white"
                    />
                  </span>

                  <p className="text-[17px] leading-relaxed text-[#10164d] max-sm:text-[14px]">
                    This will download a file containing all waitlist
                    subscribers.
                  </p>
                </div>
              </div>

              {/* ==================================================
                  EXPORT ERROR
              ================================================== */}

              {isExportError && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                >
                  <AlertCircle
                    size={21}
                    className="mt-0.5 shrink-0 text-red-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-red-700">
                      Export failed
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                      {exportError?.message ||
                        "Unable to export subscribers. Please try again."}
                    </p>
                  </div>
                </div>
              )}

              {/* ==================================================
                  EXPORT SUCCESS
              ================================================== */}

              {exportSuccess && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <Check size={19} strokeWidth={3} />
                  </span>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-green-800">
                      Export completed successfully!
                    </p>

                    <p className="mt-1 break-all text-sm text-green-700">
                      {exportResult?.filename}
                    </p>

                    <p className="mt-1 text-xs text-green-700">
                      File size: {((exportResult?.size ?? 0) / 1024).toFixed(2)}{" "}
                      KB
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
