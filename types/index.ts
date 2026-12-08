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


export type PolicyLink = {
  id: string;
  label: string;
  number: string;
};