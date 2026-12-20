import type { ReportStatus } from "@/types";
import {
  getStatusClasses,
  getStatusLabel,
} from "@/lib/moderationDetailComment/helpers";

// ============================================================
// STATUS BADGE
// ============================================================

export default function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold ${getStatusClasses(status)}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
