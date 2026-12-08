import type { PolicyLink } from "@/types";
import { ChevronRight } from "lucide-react";

const PolicyLinkItem = ({ item }: { item: PolicyLink }) => {
  const isMainSection = !item.number.includes(".");

  return (
    <a
      href={`#${item.id}`}
      className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 text-[12px] transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
        isMainSection ? "font-medium text-slate-700" : "ml-3 text-slate-500"
      }`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold transition-colors ${
          isMainSection
            ? "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
            : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600"
        }`}
      >
        {isMainSection ? item.number : item.number}
      </span>

      <span className="min-w-0 flex-1 leading-relaxed">{item.label}</span>

      {isMainSection && (
        <ChevronRight
          size={13}
          className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500"
          aria-hidden="true"
        />
      )}
    </a>
  );
};

export default PolicyLinkItem;
