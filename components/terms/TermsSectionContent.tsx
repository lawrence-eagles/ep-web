import Link from "next/link";
import SectionCallout from "@/components/terms/SectionCallout";
import { TermsSection } from "@/types";

const TermsSectionContent = ({
  section,
  index,
}: {
  section: TermsSection;
  index: number;
}) => {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-8"
    >
      <div className="flex items-start gap-3.5 sm:gap-4">
        {/* Section number */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white shadow-sm shadow-blue-500/20">
          {index + 1}
        </div>

        {/* Section content */}
        <div className="min-w-0 flex-1 pt-0.5">
          <h2
            id={`${section.id}-heading`}
            className="text-[16px] font-bold leading-6 text-[#102b59] sm:text-[17px]"
          >
            {section.title}
          </h2>

          <div className="mt-1.5 space-y-2.5 text-[12px] leading-[1.85] text-[#5276ac] sm:text-[13px]">
            {section.blocks.map((block, blockIndex) => {
              if (block.type === "list") {
                return (
                  <ul
                    key={`${section.id}-list-${blockIndex}`}
                    className="space-y-1.5 pl-1"
                  >
                    {block.items.map((item, itemIndex) => (
                      <li
                        key={`${section.id}-item-${itemIndex}`}
                        className="pl-1"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }

              // Replace the existing Privacy Policy phrase with a link.
              if (
                (section.id === "acceptance-of-these-terms" ||
                  section.id === "privacy-cookies-and-data-retention") &&
                block.text.includes("Privacy Policy")
              ) {
                const policyIndex = block.text.indexOf("Privacy Policy");

                const beforePolicy = block.text.slice(0, policyIndex);

                const afterPolicy = block.text.slice(
                  policyIndex + "Privacy Policy".length,
                );

                const isAcceptanceClause =
                  section.id === "acceptance-of-these-terms";

                return (
                  <p key={`${section.id}-paragraph-${blockIndex}`}>
                    {beforePolicy}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 transition-colors hover:text-blue-800"
                    >
                      Privacy Policy
                    </Link>
                    {afterPolicy}
                    {isAcceptanceClause && afterPolicy.includes("available at")
                      ? "https://eaglespress.com"
                      : null}
                  </p>
                );
              }

              return (
                <p key={`${section.id}-paragraph-${blockIndex}`}>
                  {block.text}
                </p>
              );
            })}
          </div>

          {section.callout && (
            <SectionCallout
              icon={section.callout.icon}
              text={section.callout.text}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default TermsSectionContent;
