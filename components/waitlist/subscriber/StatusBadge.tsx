import { formatStatus } from "@/lib/waitlistSubscriber/helpers";
import { CheckCircle2, Clock3, XCircle } from "lucide-react";

// ============================================================
// STATUS COMPONENT
// ============================================================

export default function StatusBadge({
  status,
  large = false,
}: {
  status: string;
  large?: boolean;
}) {
  const normalizedStatus = status.toLowerCase();

  const isConfirmed = normalizedStatus === "confirmed";
  const isUnsubscribed = normalizedStatus === "unsubscribed";

  const isBounced = normalizedStatus === "bounced";
  const Icon = isConfirmed
    ? CheckCircle2
    : isUnsubscribed || isBounced
      ? XCircle
      : Clock3;

  const styles = isConfirmed
    ? "border-[#b8efd0] bg-[#e8fbf0] text-[#079653]"
    : isUnsubscribed || isBounced
      ? "border-[#fecaca] bg-[#fff0f0] text-[#dc2626]"
      : "border-[#fed7aa] bg-[#fff7ed] text-[#c66b13]";

  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border font-semibold ${styles} ${
        large ? "px-4 py-2 text-[16px]" : "px-3 py-1.5 text-[14px]"
      }`}
    >
      <Icon size={large ? 19 : 16} strokeWidth={2.5} />

      {formatStatus(status)}
    </span>
  );
}
