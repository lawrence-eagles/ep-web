import { type LucideIcon } from "lucide-react";

import { formatNumber } from "@/lib/waitlistSubscribers/helpers";

// ============================================================
// COMPONENT: STAT CARD
// ============================================================

type StatCardProps = {
  label: string;
  value: number | undefined;
  icon: LucideIcon;
  iconClassName: string;
  loading: boolean;
};

export default function StatCard({
  label,
  value,
  icon: Icon,
  iconClassName,
  loading,
}: StatCardProps) {
  return (
    <div className="flex min-h-[150px] min-w-0 flex-col justify-between rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-[0_2px_8px_rgba(16,22,77,0.04)] transition-shadow hover:shadow-[0_5px_16px_rgba(16,22,77,0.07)] sm:p-6">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClassName}`}
      >
        <Icon size={27} strokeWidth={2.5} />
      </div>

      <div>
        {loading ? (
          <div className="mb-2 h-9 w-24 animate-pulse rounded-lg bg-[#edf1f8]" />
        ) : (
          <p className="text-[27px] leading-9 font-bold tracking-tight text-[#10164d]">
            {formatNumber(value ?? 0)}
          </p>
        )}

        <p className="mt-1 text-sm font-medium text-[#10164d]">{label}</p>
      </div>
    </div>
  );
}
