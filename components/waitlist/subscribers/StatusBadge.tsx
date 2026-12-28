import type { WaitlistSubscriberStatus } from "@/types";

import { statusConfig } from "@/lib/waitlistSubscribers/helpers";

// ============================================================
// COMPONENT: STATUS BADGE
// ============================================================

export default function StatusBadge({
  status,
}: {
  status: WaitlistSubscriberStatus;
}) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex min-w-[112px] items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold ${config.className}`}
    >
      <span
        className={`mr-2 h-1.5 w-1.5 rounded-full ${config.dotClassName}`}
      />

      {config.label}
    </span>
  );
}
