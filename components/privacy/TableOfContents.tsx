import Link from "next/link";
import type { PolicySection } from "@/types";
import { ChevronRight } from "lucide-react";

export default function TableOfContents({
  activeSections,
}: {
  activeSections: PolicySection[];
}) {
  return (
    <nav aria-label="Privacy policy table of contents">
      <h2 className="mb-4 px-2 text-base font-bold text-[#10245a]">
        In this Policy
      </h2>

      <ul className="space-y-1">
        {activeSections.map((section, index) => {
          const Icon = section.icon;

          return (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-xs font-medium text-slate-600 transition-all hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <span className="text-[11px] font-bold">{index + 1}</span>
                </span>

                <span className="min-w-0 flex-1 leading-relaxed">
                  {section.title}
                </span>

                <ChevronRight
                  size={14}
                  className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
