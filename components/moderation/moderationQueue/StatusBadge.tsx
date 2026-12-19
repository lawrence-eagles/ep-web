import { ReportStatus } from "@/types";

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const statusConfig: Record<
  ReportStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: {
    label: "Pending",
    className: "bg-[#fff0c2] text-[#c47700]",
  },
  in_review: {
    label: "In Review",
    className: "bg-[#dceaff] text-[#0866e8]",
  },
  resolved: {
    label: "Resolved",
    className: "bg-[#c9f5dc] text-[#087b48]",
  },
  dismissed: {
    label: "Dismissed",
    className: "bg-[#dceaff] text-[#0866e8]",
  },
};

// ============================================================
// COMPONENT: STATUS BADGE
// ============================================================

export default function StatusBadge({ status }: { status: ReportStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}
