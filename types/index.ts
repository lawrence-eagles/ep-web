import { type LucideIcon } from "lucide-react";

export type ContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    };

export type TermsSection = {
  id: string;
  title: string;
  blocks: ContentBlock[];
  callout?: {
    icon: "document" | "shield" | "mail" | "scale";
    text: string;
  };
};

export type PrivacyContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "subsection";
      title: string;
      blocks: PrivacyContentBlock[];
    };

export type PolicySection = {
  id: string;
  title: string;
  icon: LucideIcon;
  blocks: PrivacyContentBlock[];
};
