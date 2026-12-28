import { formatNumber } from "@/lib/waitlistDashboard/helper";

// ============================================================
// DISTRIBUTION LEGEND
// ============================================================

export default function DistributionLegend({
  color,
  label,
  count,
  percentage,
}: {
  color: string;
  label: string;
  count: number;
  percentage: number;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className="mt-1.5 h-5 w-5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />

      <div className="min-w-0">
        <p className="font-semibold text-[#10164d]">{label}</p>

        <p className="text-[#334155]">
          {percentage}% ({formatNumber(count)})
        </p>
      </div>
    </div>
  );
}
