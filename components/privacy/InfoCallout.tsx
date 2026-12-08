import type { ReactNode, ElementType } from "react";
import { Info } from "lucide-react";

const InfoCallout = ({
  children,
  icon: Icon = Info,
}: {
  children: ReactNode;
  icon?: ElementType;
}) => (
  <div className="flex items-start gap-3 rounded-xl border border-blue-100/80 bg-gradient-to-r from-blue-50/90 to-sky-50/70 p-4 sm:gap-4 sm:p-5">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 sm:h-11 sm:w-11">
      <Icon size={21} strokeWidth={2.2} aria-hidden="true" />
    </span>

    <div className="min-w-0 flex-1 text-[12px] leading-[1.8] text-blue-800 sm:text-[13px]">
      {children}
    </div>
  </div>
);

export default InfoCallout;
