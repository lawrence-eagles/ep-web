import { Search, Inbox } from "lucide-react";

// ============================================================
// COMPONENT: EMPTY STATE
// ============================================================

export default function EmptyState({ searching }: { searching: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf3ff] text-[#0866e8]">
        {searching ? <Search size={30} /> : <Inbox size={30} />}
      </div>

      <h3 className="text-base font-semibold text-[#10164d]">
        {searching ? "No subscribers found" : "No subscribers yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#7a8294]">
        {searching
          ? "We couldn't find any subscribers matching your search or selected filters."
          : "Your waitlist subscribers will appear here when someone joins your waitlist."}
      </p>
    </div>
  );
}
