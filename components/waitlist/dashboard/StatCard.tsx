import type { ElementType } from "react";
import { formatNumber } from "@/lib/waitlistDashboard/helper";

// ============================================================
// STATISTICS CARD
// ============================================================

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconBackground,
  iconColor,
  descriptionColor,
}: {
  title: string;
  value: number;
  description: string;
  icon: ElementType;
  iconBackground: string;
  iconColor: string;
  descriptionColor?: string;
}) {
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border border-[#e6eaf3] bg-white p-5 shadow-[0_2px_8px_rgba(16,22,77,0.03)] transition-shadow hover:shadow-md sm:p-6">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full ${iconBackground}`}
      >
        <Icon size={25} strokeWidth={2.5} className={iconColor} />
      </div>

      <p className="text-[28px] leading-tight font-bold tracking-tight text-[#10164d] sm:text-[30px]">
        {formatNumber(value)}
      </p>

      <h3 className="mt-1 text-[16px] font-medium text-[#10164d] sm:text-[17px]">
        {title}
      </h3>

      <p
        className={`mt-1 text-sm font-medium ${
          descriptionColor ?? "text-[#475569]"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
