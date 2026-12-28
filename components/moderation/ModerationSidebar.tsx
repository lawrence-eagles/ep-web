"use client";

import { useEffect, useRef, useState } from "react";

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
  UsersRound,
  Download,
} from "lucide-react";

// ============================================================
// NAVIGATION ITEMS
// ============================================================

const moderationMenuItems = [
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
    label: "Banned Users",
    href: "/moderation/banned-users",
    icon: CircleSlash,
  },
  {
    label: "Analytics",
    href: "/moderation/analytics",
    icon: ChartNoAxesColumn,
  },
  {
    label: "Waitlist",
    href: "/waitlist",
    icon: LayoutDashboard,
  },
  {
    label: "Subscribers",
    href: "/waitlist/subscribers",
    icon: UsersRound,
  },
  {
    label: "Export",
    href: "/waitlist/export",
    icon: Download,
  },
];

// ============================================================
// COMPONENT: MODERATION SIDEBAR
// ============================================================

export default function ModerationSidebar() {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobileMenuRef = useRef<HTMLElement | null>(null);
  const hamburgerButtonRef = useRef<HTMLButtonElement | null>(null);

  // Tracks the current drawer state for the breakpoint listener.
  const mobileMenuOpenRef = useRef(mobileMenuOpen);
  mobileMenuOpenRef.current = mobileMenuOpen;

  // Tracks whether the drawer has actually been opened.
  const hasOpenedDrawerRef = useRef(false);

  // Prevents focus restoration when the viewport enters desktop mode.
  const skipFocusRestoreRef = useRef(false);

  // ----------------------------------------------------------
  // ACTIVE ROUTE DETECTION
  // ----------------------------------------------------------

  const isActive = (href: string) => {
    //Note I added: href === "/waitlist"
    if (href === "/moderation" || href === "/waitlist") {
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
  // CLOSE MOBILE DRAWER WHEN ENTERING DESKTOP BREAKPOINT
  // ----------------------------------------------------------

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        // Do not restore focus to the hamburger button because
        // it becomes hidden at the desktop breakpoint.
        if (mobileMenuOpenRef.current) {
          skipFocusRestoreRef.current = true;
        }

        setMobileMenuOpen(false);
      }
    };

    // Handle the case where the component mounts at desktop width.
    if (mediaQuery.matches) {
      setMobileMenuOpen(false);
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  // ----------------------------------------------------------
  // MOBILE DRAWER FOCUS MANAGEMENT
  // ----------------------------------------------------------

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const menu = mobileMenuRef.current;

    if (!menu) return;

    const getFocusableElements = () => {
      return Array.from(
        menu.querySelectorAll<HTMLElement>(
          [
            'a[href]:not([tabindex="-1"])',
            'button:not([disabled]):not([tabindex="-1"])',
            'input:not([disabled]):not([tabindex="-1"])',
            'select:not([disabled]):not([tabindex="-1"])',
            'textarea:not([disabled]):not([tabindex="-1"])',
            '[tabindex]:not([tabindex="-1"])',
          ].join(","),
        ),
      ).filter(
        (element) =>
          element.getAttribute("aria-hidden") !== "true" &&
          element.getClientRects().length > 0,
      );
    };

    // Move focus to the first navigation link when the drawer opens.
    const focusableElements = getFocusableElements();

    focusableElements[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const elements = getFocusableElements();

      if (elements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      const activeElement = document.activeElement;

      // Shift + Tab from the first element wraps to the last.
      if (
        event.shiftKey &&
        (activeElement === firstElement || !menu.contains(activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
        return;
      }

      // Tab from the last element wraps to the first.
      if (
        !event.shiftKey &&
        (activeElement === lastElement || !menu.contains(activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    // Prevent programmatic or pointer-driven focus from escaping
    // the open drawer.
    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !menu.contains(event.target)) {
        const firstElement = getFocusableElements()[0];

        firstElement?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [mobileMenuOpen]);

  // ----------------------------------------------------------
  // RETURN FOCUS WHEN MOBILE MENU CLOSES
  // ----------------------------------------------------------

  useEffect(() => {
    if (mobileMenuOpen) {
      // Remember that the drawer was genuinely opened.
      hasOpenedDrawerRef.current = true;
      return;
    }

    // Do not move focus on initial mount.
    if (!hasOpenedDrawerRef.current) return;

    // Reset the opened state after a genuine close.
    hasOpenedDrawerRef.current = false;

    // Skip focus restoration when transitioning to desktop.
    if (skipFocusRestoreRef.current) {
      skipFocusRestoreRef.current = false;
      return;
    }

    // Restore focus after closing the mobile drawer.
    hamburgerButtonRef.current?.focus();
  }, [mobileMenuOpen]);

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
          ref={hamburgerButtonRef}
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
            tabIndex={-1}
            className="fixed inset-0 z-[40] cursor-default bg-[#10164d]/25"
          />
        )}

        {/* Mobile Navigation Panel */}

        <aside
          ref={mobileMenuRef}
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
