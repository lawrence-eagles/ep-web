import { Bell, ChevronDown, User } from "lucide-react";

// ============================================================
// COMPONENT: TOP HEADER
// ============================================================

export default function ModerationHeader() {
  return (
    <header className="flex h-[76px] shrink-0 items-center justify-end gap-8 px-8 max-sm:px-4">
      <button
        type="button"
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#10164d] transition-colors hover:bg-[#eaf1ff]"
      >
        <Bell size={25} strokeWidth={2} />
      </button>

      <button
        type="button"
        aria-label="Account menu"
        className="flex items-center gap-3 rounded-full p-1 transition-colors hover:bg-[#eaf1ff]"
      >
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#dceaff] text-[#0866e8]">
          <User size={25} />
        </div>

        <ChevronDown size={21} className="text-[#10164d]" />
      </button>
    </header>
  );
}
