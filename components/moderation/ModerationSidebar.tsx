"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  Users,
  History,
  ChartNoAxesColumn,
  CircleSlash,
} from "lucide-react";

const moderationMenuItems = [
  {
    label: "Dashboard",
    href: "/moderation",
    icon: LayoutDashboard,
  },
  {
    label: "Moderation",
    href: "/moderation/reports",
    icon: Shield,
  },
  {
    label: "Moderators",
    href: "/moderation/moderators",
    icon: Users,
  },
  {
    label: "History",
    href: "/moderation/history",
    icon: History,
  },
  {
    label: "Analytics",
    href: "/moderation/analytics",
    icon: ChartNoAxesColumn,
  },
  {
    label: "Banned Users",
    href: "/moderation/banned-users",
    icon: CircleSlash,
  },
];

export default function ModerationSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/moderation") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-[#e6eaf3] bg-white/70 max-lg:w-[220px] max-md:hidden">
      {/* Logo */}
      <div className="flex h-[105px] items-center border-b border-[#e6eaf3] px-8">
        <Link
          href="/moderation"
          aria-label="Eaglespress moderation dashboard"
          className="relative block h-[48px] w-[205px]"
        >
          <Image
            src="/eaglespress-web-logo.png"
            alt="Eaglespress"
            fill
            preload
            sizes="205px"
            className="object-contain object-left"
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Moderation navigation"
        className="flex flex-col gap-2 px-5 py-7"
      >
        {moderationMenuItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[50px] items-center gap-4 rounded-xl px-4 text-[16px] font-medium transition-colors duration-200 ${
                active
                  ? "bg-[#dceaff] text-[#0866e8]"
                  : "text-[#10164d] hover:bg-[#edf3ff] hover:text-[#0866e8]"
              }`}
            >
              <Icon
                size={24}
                strokeWidth={active ? 2.5 : 2}
                className="shrink-0"
              />

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
