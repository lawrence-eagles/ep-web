import { FileText, ShieldCheck, Mail, Scale } from "lucide-react";
import { TermsSection } from "@/types";

const getCalloutIcon = (
  icon: TermsSection["callout"] extends infer T
    ? T extends { icon: infer I }
      ? I
      : never
    : never,
) => {
  switch (icon) {
    case "shield":
      return ShieldCheck;
    case "mail":
      return Mail;
    case "scale":
      return Scale;
    default:
      return FileText;
  }
};

const SectionCallout = ({
  icon,
  text,
}: {
  icon: "document" | "shield" | "mail" | "scale";
  text: string;
}) => {
  const Icon = getCalloutIcon(icon);

  return (
    <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#edf6ff] px-3.5 py-3 sm:gap-4 sm:px-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
        <Icon
          size={23}
          strokeWidth={2.5}
          className="text-blue-600"
          aria-hidden="true"
        />
      </div>

      <p className="self-center text-[12px] leading-[1.8] text-[#5276ac] sm:text-[13px]">
        {text}
      </p>
    </div>
  );
};

export default SectionCallout;
