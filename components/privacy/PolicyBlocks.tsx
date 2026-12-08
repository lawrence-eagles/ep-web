import type { ReactNode } from "react";
import type { PrivacyContentBlock } from "@/types";
import { CheckCircle2 } from "lucide-react";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function getBlockId(title: string) {
  const number = title.match(/^(\d+\.\d+)/)?.[1];

  return number ? `section-${number.replace(".", "-")}` : slugify(title);
}

/**
 * Renders inline contact information as accessible links.
 * Ordinary policy text remains unchanged.
 */
function renderInlineText(text: string): ReactNode {
  const pattern = /(privacy@eaglespress\.com|https:\/\/eaglespress\.com)/gi;

  const parts = text.split(pattern);

  return parts.map((part, index) => {
    const normalized = part.toLowerCase();

    if (normalized === "privacy@eaglespress.com") {
      return (
        <a
          key={index}
          href="mailto:privacy@eaglespress.com"
          className="font-medium text-blue-600 underline decoration-blue-200 underline-offset-4 transition-colors hover:text-blue-800"
        >
          {part}
        </a>
      );
    }

    if (normalized === "https://eaglespress.com") {
      return (
        <a
          key={index}
          href="https://eaglespress.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-600 underline decoration-blue-200 underline-offset-4 transition-colors hover:text-blue-800"
        >
          {part}
        </a>
      );
    }

    return part;
  });
}

export default function PolicyBlocks({
  blocks,
  nested = false,
}: {
  blocks: PrivacyContentBlock[];
  nested?: boolean;
}) {
  return (
    <div className={nested ? "space-y-3" : "space-y-4"}>
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={index}
              className="text-sm leading-[1.9] text-slate-600 sm:text-[14px]"
            >
              {renderInlineText(block.text)}
            </p>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2.5 pl-1">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex items-start gap-3 text-sm leading-[1.8] text-slate-600 sm:text-[14px]"
                >
                  <CheckCircle2
                    size={16}
                    strokeWidth={2.5}
                    className="mt-1 shrink-0 text-blue-500"
                    aria-hidden="true"
                  />
                  <span>{renderInlineText(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <div
            key={index}
            id={getBlockId(block.title)}
            className="scroll-mt-28 space-y-3 pt-2"
          >
            <h3 className="text-base font-bold leading-snug text-[#10245a] sm:text-[16px]">
              {block.title}
            </h3>

            <PolicyBlocks blocks={block.blocks} nested />
          </div>
        );
      })}
    </div>
  );
}
