import { ModerationReport } from "@/types";
import { useState } from "react";
import Image from "next/image";

import {
  getReportTitle,
  getReportImage,
  getTargetIcon,
} from "@/lib/moderationQueue/helpers";

// ============================================================
// COMPONENT: REPORT THUMBNAIL
// ============================================================

export default function ReportThumbnail({
  report,
}: {
  report: ModerationReport;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageUrl = getReportImage(report);

  const Icon = getTargetIcon(report.targetType);

  if (!imageUrl || imageFailed) {
    return (
      <div className="flex h-[104px] w-[132px] shrink-0 items-center justify-center rounded-xl bg-[#e8effc] max-sm:h-[76px] max-sm:w-[88px]">
        <Icon size={34} className="text-[#0866e8]" strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <div className="relative h-[104px] w-[132px] shrink-0 overflow-hidden rounded-xl bg-[#e8effc] max-sm:h-[76px] max-sm:w-[88px]">
      <Image
        src={imageUrl}
        alt={getReportTitle(report)}
        fill
        sizes="132px"
        unoptimized
        onError={() => setImageFailed(true)}
        className="object-cover"
      />
    </div>
  );
}
