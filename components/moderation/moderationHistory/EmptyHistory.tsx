import { Shield } from "lucide-react";

// ============================================================
// EMPTY STATE
// ============================================================

export default function EmptyHistory({
  filtered,
  onClear,
}: {
  filtered: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf4ff]">
        <Shield size={30} className="text-[#0866e8]" />
      </div>

      <h3 className="text-lg font-bold text-[#10164d]">
        {filtered
          ? "No matching moderation actions"
          : "No moderation history yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#687397]">
        {filtered
          ? "We couldn't find any moderation actions matching your search or filters. Try adjusting your criteria."
          : "Moderation actions will appear here when moderators take action on reports, comments, or users."}
      </p>

      {filtered && (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-lg bg-[#0866e8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7]"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
