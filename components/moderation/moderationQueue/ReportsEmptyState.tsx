import { FileText } from "lucide-react";

// ============================================================
// COMPONENT: EMPTY STATE
// ============================================================

export default function ReportsEmptyState({
  hasSearch,
  onClear,
}: {
  hasSearch: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#e5eaf4] bg-white px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2ff]">
        <FileText size={30} className="text-[#0866e8]" />
      </div>

      <h3 className="mt-5 text-xl font-bold text-[#10164d]">
        {hasSearch ? "No matching reports found" : "No reports available"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#69708e]">
        {hasSearch
          ? "We couldn't find any reports matching your search. Try a different search term."
          : "There are currently no reports in this category. New reports will appear here when users submit them."}
      </p>

      {hasSearch && (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 rounded-full border border-[#0874e8] px-5 py-2.5 font-semibold text-[#0866e8] hover:bg-[#edf4ff]"
        >
          Clear search
        </button>
      )}
    </div>
  );
}
