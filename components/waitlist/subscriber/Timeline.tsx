import type { TimelineEvent } from "@/types";
import { Clock3 } from "lucide-react";

import { formatDateTime } from "@/lib/waitlistSubscriber/helpers";

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) {
    return (
      <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 text-center">
        <Clock3 size={32} className="text-[#a4afc3]" />

        <p className="text-[14px] font-medium text-[#64708d]">
          No activity available yet.
        </p>
      </div>
    );
  }

  const iconStyles = {
    blue: "bg-[#eaf3ff] text-[#0866e8]",
    green: "bg-[#e7fbef] text-[#08a45d]",
    gray: "bg-[#f1f4f9] text-[#64748b]",
    red: "bg-[#fff0f0] text-[#dc2626]",
  };

  return (
    <div className="px-5 py-5 sm:px-7">
      {events.map((event, index) => {
        const Icon = event.icon;
        const isLast = index === events.length - 1;

        return (
          <div key={event.id} className="relative flex gap-5">
            {/* Timeline connector */}

            {!isLast && (
              <div className="absolute top-[64px] bottom-0 left-[35px] w-[2px] bg-[#dce7f8]" />
            )}

            {/* Timeline icon */}

            <div
              className={`relative z-10 flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full ${iconStyles[event.color]}`}
            >
              <Icon size={26} strokeWidth={2.5} />
            </div>

            {/* Timeline content */}

            <div className="min-w-0 flex-1 pt-2 pb-7">
              <h3 className="text-[16px] font-semibold tracking-tight text-[#10164d] sm:text-[17px]">
                {event.title}
              </h3>

              <p className="mt-1 text-[14px] text-[#34456f] sm:text-[15px]">
                {formatDateTime(event.date)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
