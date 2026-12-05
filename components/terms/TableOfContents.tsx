import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { termsSections } from "@/utils/home/data";

const TableOfContents = () => {
  return (
    <aside
      aria-label="Terms and Conditions table of contents"
      className="h-fit rounded-xl border border-blue-100/80 bg-white p-3 shadow-[0_4px_20px_rgba(15,64,130,0.035)] lg:sticky lg:top-6"
    >
      <h2 className="px-3 pb-3 pt-1 text-base font-bold text-[#102b59]">
        Table of Contents
      </h2>

      <nav aria-label="Terms sections">
        <ol className="space-y-1">
          {termsSections.map((section, index) => (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                className="group flex min-h-9 items-center gap-3 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  {index + 1}
                </span>

                <span className="min-w-0 leading-5">{section.title}</span>

                <ChevronRight
                  size={14}
                  className="ml-auto shrink-0 text-blue-400 opacity-0 transition-opacity group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
};

export default TableOfContents;
