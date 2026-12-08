import type { ReactNode } from "react";

type PolicySubsectionProps = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

// -----------------------------------------------------------------------------
// Reusable components
// -----------------------------------------------------------------------------

const PolicySubsection = ({
  id,
  number,
  title,
  children,
}: PolicySubsectionProps) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-l-2 border-blue-100 pl-4 sm:pl-5"
    >
      <h3
        id={`${id}-heading`}
        className="text-sm font-bold leading-relaxed text-[#18345f] sm:text-[15px]"
      >
        {number} {title}
      </h3>

      <div className="mt-2 space-y-3 text-[13px] leading-[1.85] text-slate-500 sm:text-sm">
        {children}
      </div>
    </section>
  );
};

export default PolicySubsection;
