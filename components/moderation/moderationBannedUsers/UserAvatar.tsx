import { useState } from "react";
import Image from "next/image";

// ============================================================
// AVATAR COMPONENT
// ============================================================

export default function UserAvatar({
  name,
  image,
}: {
  name: string;
  image: string | null;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e3edff] text-xl font-semibold text-[#0866e8] max-sm:h-14 max-sm:w-14">
      {image && !imageFailed ? (
        <Image
          src={image}
          alt={`${name}'s profile picture`}
          width={76}
          height={76}
          unoptimized
          className="h-full w-full rounded-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span aria-label={`${name}'s initials`}>{initials || "U"}</span>
      )}
    </div>
  );
}
