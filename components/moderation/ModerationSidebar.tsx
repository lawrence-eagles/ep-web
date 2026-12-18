"use client";

import { useState } from "react";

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
  Menu,
  X,
} from "lucide-react";

// ============================================================
// NAVIGATION ITEMS
// ============================================================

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

// ============================================================
// COMPONENT: MODERATION SIDEBAR
// ============================================================

export default function ModerationSidebar() {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ----------------------------------------------------------
  // ACTIVE ROUTE DETECTION
  // ----------------------------------------------------------

  const isActive = (href: string) => {
    if (href === "/moderation") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // ----------------------------------------------------------
  // CLOSE MOBILE MENU
  // ----------------------------------------------------------

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <>
      {/* =====================================================
          DESKTOP SIDEBAR
      ===================================================== */}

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

      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}

      <div className="md:hidden">
        {/* Hamburger Button */}

        <button
          type="button"
          onClick={() => setMobileMenuOpen((previous) => !previous)}
          aria-label={
            mobileMenuOpen
              ? "Close moderation navigation"
              : "Open moderation navigation"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-moderation-navigation"
          className="fixed top-5 left-4 z-[60] flex h-11 w-11 items-center justify-center rounded-xl border border-[#e6eaf3] bg-white text-[#10164d] shadow-sm transition-colors hover:bg-[#edf3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866e8]"
        >
          {mobileMenuOpen ? (
            <X size={24} strokeWidth={2.2} />
          ) : (
            <Menu size={24} strokeWidth={2.2} />
          )}
        </button>

        {/* Mobile Menu Overlay */}

        {mobileMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-[40] cursor-default bg-[#10164d]/25"
          />
        )}

        {/* Mobile Navigation Panel */}

        <aside
          id="mobile-moderation-navigation"
          aria-label="Mobile moderation navigation"
          aria-hidden={!mobileMenuOpen}
          className={`fixed top-0 bottom-0 left-0 z-[50] flex w-[280px] max-w-[85vw] flex-col border-r border-[#e6eaf3] bg-white shadow-xl transition-transform duration-300 ease-in-out ${
            mobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full pointer-events-none"
          }`}
        >
          {/* Mobile Logo */}

          <div className="flex h-[105px] shrink-0 items-center border-b border-[#e6eaf3] px-6">
            <Link
              href="/moderation"
              onClick={closeMobileMenu}
              aria-label="Eaglespress moderation dashboard"
              className="relative block h-[45px] w-[205px]"
              tabIndex={mobileMenuOpen ? 0 : -1}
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

          {/* Mobile Navigation Links */}

          <nav
            aria-label="Moderation mobile navigation"
            className="flex flex-col gap-2 overflow-y-auto px-5 py-7"
          >
            {moderationMenuItems.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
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
      </div>
    </>
  );
}
