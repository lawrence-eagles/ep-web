import React, { useState } from "react";

import Image from "next/image";

import { getInitials } from "@/lib/moderationHistory/helper";

// ============================================================
// MODERATOR AVATAR
// ============================================================

export default function ModeratorAvatar({
  name,
  image,
  size = "md",
}: {
  name?: string | null;
  image?: string | null;
  size?: "sm" | "md";
}) {
  const [imageError, setImageError] = useState(false);

  const dimensions = size === "sm" ? "h-8 w-8" : "h-11 w-11";

  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#dceaff] text-[#0866e8] ${dimensions}`}
    >
      {image && !imageError ? (
        <Image
          src={image}
          alt={name || "Moderator"}
          fill
          sizes={size === "sm" ? "32px" : "44px"}
          unoptimized
          className="object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className={`font-semibold ${textSize}`}>{getInitials(name)}</span>
      )}
    </div>
  );
}
