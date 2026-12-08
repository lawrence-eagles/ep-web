import type { ReactNode } from "react";

type PolicySectionProps = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

const PolicySection = ({ id, number, title, children }: PolicySectionProps) => {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-base font-bold text-white shadow-md shadow-blue-500/20 sm:h-10 sm:w-10"
        >
          {number}
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <h2
            id={`${id}-heading`}
            className="text-lg font-bold leading-snug tracking-tight text-[#102345] sm:text-xl"
          >
            {title}
          </h2>

          <div className="mt-2 space-y-3 text-[13px] leading-[1.85] text-slate-500 sm:text-sm">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicySection;
