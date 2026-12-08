import type { PolicySection } from "@/types";
import PolicyBlocks from "@/components/privacy/PolicyBlocks";

export default function PolicySectionContent({
  section,
  index,
}: {
  section: PolicySection;
  index: number;
}) {
  const Icon = section.icon;

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-28"
    >
      <div className="flex items-start gap-4 sm:gap-5">
        {/* Number indicator */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-base font-bold text-white shadow-sm shadow-blue-500/20">
          {index + 1}
        </div>

        {/* Section content */}
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-center gap-2.5">
            <h2
              id={`${section.id}-heading`}
              className="text-[17px] font-bold leading-snug text-[#10245a] sm:text-[19px]"
            >
              {section.title}
            </h2>

            <Icon
              size={17}
              className="hidden shrink-0 text-blue-400 sm:block"
              aria-hidden="true"
            />
          </div>

          <PolicyBlocks blocks={section.blocks} />
        </div>
      </div>
    </section>
  );
}
