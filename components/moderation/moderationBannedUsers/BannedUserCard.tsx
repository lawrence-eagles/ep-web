import { BannedUser } from "@/types";
import { Ban, Clock, LoaderCircle } from "lucide-react";

import UserAvatar from "@/components/moderation/moderationBannedUsers/UserAvatar";

import {
  formatExpirationDate,
  formatRelativeDate,
} from "@/lib/moderationUnbanUsers/helpers";

// ============================================================
// BANNED USER CARD
// ============================================================

export default function BannedUserCard({
  user,
  onUnban,
  isUnbanning,
}: {
  user: BannedUser;
  onUnban: (user: BannedUser) => void;
  isUnbanning: boolean;
}) {
  const isPermanent = user.expiresAt === null;

  const expiryDate = user.expiresAt ? new Date(user.expiresAt) : null;

  const isExpired =
    expiryDate !== null &&
    (!Number.isFinite(expiryDate.getTime()) ||
      expiryDate.getTime() <= Date.now());

  const expirationLabel = isPermanent
    ? "Permanent"
    : formatExpirationDate(user.expiresAt!);

  return (
    <article className="group flex min-h-[168px] items-center gap-8 rounded-[18px] border border-[#e5eaf3] bg-white px-7 py-5 shadow-[0_2px_8px_rgba(16,22,77,0.025)] transition-all duration-200 hover:border-[#cbdafa] hover:shadow-[0_5px_18px_rgba(16,22,77,0.055)] max-lg:gap-5 max-lg:px-5 max-md:flex-wrap max-sm:gap-4 max-sm:px-4 max-sm:py-5">
      {/* User avatar */}

      <UserAvatar name={user.name} image={user.image} />

      {/* User information */}

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-[21px] font-bold tracking-[-0.4px] text-[#10164d] max-sm:text-lg">
          {user.name}
        </h2>

        <p className="mt-1 truncate text-[17px] text-[#46527d] max-sm:text-sm">
          {user.email}
        </p>

        <div className="mt-1.5">
          <p className="text-[15px] font-semibold text-[#0866e8]">Reason:</p>

          <p className="line-clamp-2 text-[16px] leading-[1.4] text-[#46527d] max-sm:text-sm">
            {user.reason}
          </p>
        </div>

        {user.moderatorName && (
          <p className="mt-2 text-xs text-[#8a92a9]">
            Banned by {user.moderatorName}
          </p>
        )}
      </div>

      {/* Ban duration */}

      <div className="flex w-[190px] shrink-0 flex-col items-start gap-2 max-lg:w-[165px] max-md:ml-[76px] max-sm:ml-[72px]">
        <span
          className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${
            isPermanent
              ? "bg-[#ffe1e3] text-[#c62828]"
              : "bg-[#dceaff] text-[#0866e8]"
          }`}
        >
          {isPermanent ? <Ban size={14} /> : <Clock size={14} />}

          <span className="truncate">{expirationLabel}</span>
        </span>

        <p className="text-[16px] font-medium text-[#10164d]">
          {formatRelativeDate(user.bannedAt)}
        </p>

        {isExpired && (
          <p className="text-xs text-[#b54708]">Expiration has passed</p>
        )}
      </div>

      {/* Unban action */}

      <div className="shrink-0 max-md:ml-auto">
        <button
          type="button"
          onClick={() => onUnban(user)}
          disabled={isUnbanning}
          aria-label={`Unban ${user.name}`}
          className="flex h-12 min-w-[105px] items-center justify-center gap-2 rounded-[18px] border border-[#0866e8] bg-white px-4 text-[17px] font-semibold text-[#0866e8] transition-all duration-200 hover:bg-[#0866e8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8] disabled:cursor-not-allowed disabled:opacity-50 max-sm:h-10 max-sm:min-w-[90px] max-sm:text-sm"
        >
          {isUnbanning ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            "Unban"
          )}
        </button>
      </div>
    </article>
  );
}
