import { ModerationReport } from "@/types";
import Link from "next/link";

import { User } from "lucide-react";

import {
  getReportTitle,
  getReportTypeLabel,
  getRelativeTime,
  getReporterLabel,
} from "@/lib/moderationQueue/helpers";

import StatusBadge from "@/components/moderation/moderationQueue/StatusBadge";
import ReportThumbnail from "@/components/moderation/moderationQueue/ReportThumbnail";

// ============================================================
// COMPONENT: REPORT CARD
// ============================================================

export default function ReportCard({ report }: { report: ModerationReport }) {
  return (
    <article className="flex min-h-[136px] items-center gap-7 rounded-[20px] border border-[#e5eaf4] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(22,42,90,0.025)] transition-shadow hover:shadow-[0_5px_18px_rgba(22,42,90,0.07)] max-lg:gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-4 max-sm:px-3">
      {/* Thumbnail and Report Information */}
      <div className="flex min-w-0 flex-1 items-center gap-7 max-lg:gap-4 max-sm:w-full max-sm:gap-3">
        {/* Thumbnail */}
        <ReportThumbnail report={report} />

        {/* Report Information */}
        <div className="min-w-0 flex-1">
          <h2 className="line-clamp-2 text-[20px] leading-[1.3] font-bold tracking-[-0.4px] text-[#10164d] max-lg:text-[17px] max-sm:text-[15px]">
            {getReportTitle(report)}
          </h2>

          <p className="mt-1 truncate text-[16px] text-[#59618b] max-sm:text-[13px]">
            Reported as: {getReportTypeLabel(report.reason)}
          </p>

          <div className="mt-1 flex min-w-0 items-center gap-2 text-[15px] text-[#59618b] max-sm:text-[12px]">
            <User size={18} className="shrink-0 text-[#10164d]" />

            <span className="truncate">by {getReporterLabel(report)}</span>
          </div>
        </div>
      </div>

      {/* Status, Time and View Button */}
      <div className="flex shrink-0 items-center gap-5 max-lg:gap-3 max-sm:w-full max-sm:justify-between">
        {/* Status and Time */}
        <div className="flex w-[170px] shrink-0 flex-col items-start gap-2 max-lg:w-[125px] max-sm:w-auto">
          <StatusBadge status={report.status} />

          <time
            dateTime={report.createdAt}
            title={new Date(report.createdAt).toLocaleString()}
            className="text-[16px] text-[#10164d] max-sm:text-[12px]"
          >
            {getRelativeTime(report.createdAt)}
          </time>
        </div>

        {/* View Button */}
        <div className="shrink-0">
          <Link
            href={`/moderation/reports/${encodeURIComponent(report.id)}/${encodeURIComponent(report.targetType)}`}
            aria-label={`View report ${report.id}`}
            className="inline-flex h-[46px] min-w-[94px] items-center justify-center rounded-full border-[1.5px] border-[#0874e8] px-5 text-[17px] font-semibold text-[#0866e8] transition-colors hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] max-sm:h-[36px] max-sm:min-w-0 max-sm:px-3 max-sm:text-[13px]"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
