import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  UserRound,
  LockKeyhole,
  Database,
  Globe,
  FileText,
  Mail,
  ChevronRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

// The privacy policy is static legal content.
// Revalidate once every 24 hours.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Privacy Policy | Eaglespress",
  description:
    "Read the Eaglespress Privacy Policy to understand how we collect, use, store, process, and protect your personal information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Eaglespress",
    description:
      "Learn how Eaglespress collects, uses, stores, processes, and protects your personal information.",
    url: "/privacy-policy",
    type: "website",
  },
};

type ContentBlock =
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
      blocks: ContentBlock[];
    };

type PolicySection = {
  id: string;
  title: string;
  icon: LucideIcon;
  blocks: ContentBlock[];
};

const policySections: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    icon: FileText,
    blocks: [
      {
        type: "paragraph",
        text: 'Welcome to Eaglespress ("Eaglespress", "we", "us" or "our").',
      },
      {
        type: "paragraph",
        text: 'This Privacy Policy explains how Eaglespress collects, uses, stores, processes and shares personal information when you use our mobile application, website and related services (collectively, the "Services").',
      },
      {
        type: "paragraph",
        text: "We are committed to handling personal information responsibly and explaining how our Services use it.",
      },
      {
        type: "paragraph",
        text: "This Privacy Policy applies to information processed through Eaglespress, including account registration, authentication, profile management, news browsing, comments, social interactions, sharing, notifications and waiting-list subscriptions.",
      },
      {
        type: "paragraph",
        text: "Data Controller / Service Operator: Oputa Chinedu Lawrence (individual operating under the name Eaglespress).",
      },
      {
        type: "paragraph",
        text: "Business Address: Number 5, Akpega Street, Off Medical Store Road, Benin City, Edo State, Nigeria.",
      },
      {
        type: "paragraph",
        text: "Privacy Contact: privacy@eaglespress.com",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: Database,
    blocks: [
      {
        type: "paragraph",
        text: "We collect and process the following categories of information through our Services.",
      },
      {
        type: "subsection",
        title: "2.1 Account and Profile Information",
        blocks: [
          {
            type: "paragraph",
            text: "When you create an Eaglespress account, we process information including:",
          },
          {
            type: "list",
            items: [
              "Your name.",
              "Your email address.",
              "Your account identifier.",
              "Email verification status.",
              "Profile image URL and associated image file identifier.",
              "Account creation and update timestamps.",
            ],
          },
          {
            type: "paragraph",
            text: "If you register or authenticate using Google or Facebook, we also process the account information and authentication data made available through the relevant provider.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.2 Authentication and Security Information",
        blocks: [
          {
            type: "paragraph",
            text: "To authenticate users and maintain account security, we process:",
          },
          {
            type: "list",
            items: [
              "Authentication credentials.",
              "Account and authentication provider identifiers.",
              "Authentication session tokens.",
              "Session creation and expiration timestamps.",
              "Password-reset and email-verification information.",
              "OAuth access tokens, refresh tokens, ID tokens and associated scopes, where supplied by the authentication provider.",
            ],
          },
          {
            type: "paragraph",
            text: "We also process IP addresses and user-agent information associated with authentication sessions.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.3 User-Generated Content",
        blocks: [
          {
            type: "paragraph",
            text: "When you interact with Eaglespress, you may provide information such as:",
          },
          {
            type: "list",
            items: [
              "Comments and replies.",
              "Other content submitted through supported interaction features.",
              "Content reports and explanations submitted to moderators.",
              "Information relating to blocking other users or hiding comments.",
            ],
          },
          {
            type: "paragraph",
            text: "Comments and reports may contain personal information if you choose to include it.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.4 Social and Application Activity",
        blocks: [
          {
            type: "paragraph",
            text: "We process information about your interactions with the application, including:",
          },
          {
            type: "list",
            items: [
              "Articles you like.",
              "Articles you bookmark.",
              "Articles you share.",
              "Categories you follow.",
              "Comments you like.",
              "Users you block.",
              "Comments you choose to hide.",
              "Relevant interaction timestamps.",
            ],
          },
          {
            type: "paragraph",
            text: "This information supports the operation of social features, application functionality and content engagement measurement.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.5 Device and Push Notification Information",
        blocks: [
          {
            type: "paragraph",
            text: "If you register a device for push notifications, we may collect and store:",
          },
          {
            type: "list",
            items: [
              "Your push notification registration token.",
              "The associated user account.",
              "Device platform information, such as iOS, Android or web.",
              "Registration and last-seen timestamps.",
            ],
          },
          {
            type: "paragraph",
            text: "We may use this information to deliver notifications through Firebase Cloud Messaging.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.6 IP Addresses and Technical Information",
        blocks: [
          {
            type: "paragraph",
            text: "Certain application operations process technical information, including:",
          },
          {
            type: "list",
            items: [
              "IP addresses.",
              "User-agent information.",
              "Session information.",
              "Share-link access information.",
              "Request and operational error information.",
            ],
          },
          {
            type: "paragraph",
            text: "For tracked share links, we generate a keyed cryptographic hash of the visitor's IP address rather than storing the original IP address in the share-click record.",
          },
          {
            type: "paragraph",
            text: "We may also process IP addresses when performing security verification and rate limiting.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.7 Waiting-List Information",
        blocks: [
          {
            type: "paragraph",
            text: "If you subscribe to the Eaglespress waiting list, we collect:",
          },
          {
            type: "list",
            items: [
              "Your email address.",
              "Subscription status.",
              "Subscription source, where provided.",
              "Consent timestamp.",
              "Email verification timestamps.",
              "Subscription confirmation and unsubscribe timestamps.",
              "Hashed verification and unsubscribe tokens.",
            ],
          },
          {
            type: "paragraph",
            text: "We use this information to manage your subscription and deliver relevant waiting-list communications.",
          },
        ],
      },
      {
        type: "subsection",
        title: "2.8 Profile Images",
        blocks: [
          {
            type: "paragraph",
            text: "If you upload or select a profile image, we process the associated image file and store its verified URL and file identifier.",
          },
          {
            type: "paragraph",
            text: "Profile images are hosted using ImageKit.",
          },
        ],
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    icon: UserRound,
    blocks: [
      {
        type: "paragraph",
        text: "We use the information described above for the following purposes.",
      },
      {
        type: "subsection",
        title: "3.1 Account Management and Authentication",
        blocks: [
          {
            type: "paragraph",
            text: "We use account and authentication information to:",
          },
          {
            type: "list",
            items: [
              "Create and manage user accounts.",
              "Authenticate users.",
              "Verify email addresses.",
              "Maintain authentication sessions.",
              "Process password resets.",
              "Support Google and Facebook sign-in.",
              "Process account-deletion requests.",
            ],
          },
        ],
      },
      {
        type: "subsection",
        title: "3.2 Providing Application Features",
        blocks: [
          {
            type: "paragraph",
            text: "We process information to enable:",
          },
          {
            type: "list",
            items: [
              "News browsing.",
              "Article bookmarking.",
              "Article likes and sharing.",
              "Comment creation and replies.",
              "Comment likes.",
              "Category following.",
              "User blocking.",
              "Comment hiding.",
              "User reporting and moderation.",
            ],
          },
        ],
      },
      {
        type: "subsection",
        title: "3.3 Application Security and Abuse Prevention",
        blocks: [
          {
            type: "paragraph",
            text: "We use relevant information to:",
          },
          {
            type: "list",
            items: [
              "Protect accounts.",
              "Limit excessive requests.",
              "Detect automated or suspicious share-link activity.",
              "Verify waiting-list submissions.",
              "Prevent abuse of reporting and commenting features.",
              "Investigate technical errors and service failures.",
            ],
          },
        ],
      },
      {
        type: "subsection",
        title: "3.4 Share-Link Measurement",
        blocks: [
          {
            type: "paragraph",
            text: "We record certain share-link interactions to measure sharing activity and prevent duplicate click counting.",
          },
          {
            type: "paragraph",
            text: "This includes processing an IP-derived hash, user-agent information and timestamps.",
          },
        ],
      },
      {
        type: "subsection",
        title: "3.5 Push Notifications",
        blocks: [
          {
            type: "paragraph",
            text: "We may use registered device tokens to send push notifications relating to application activity.",
          },
          {
            type: "paragraph",
            text: "Firebase Cloud Messaging is used to deliver these notifications when they are sent.",
          },
        ],
      },
      {
        type: "subsection",
        title: "3.6 Waiting-List Communications",
        blocks: [
          {
            type: "paragraph",
            text: "We use waiting-list information to:",
          },
          {
            type: "list",
            items: [
              "Send email verification messages.",
              "Confirm subscriptions.",
              "Send relevant waiting-list announcements.",
              "Process unsubscribe requests.",
            ],
          },
        ],
      },
      {
        type: "subsection",
        title: "3.7 AI-Assisted News Summarisation",
        blocks: [
          {
            type: "paragraph",
            text: "Eaglespress uses OpenAI to generate summaries of news articles.",
          },
          {
            type: "paragraph",
            text: "Our backend retrieves publicly available news articles, extracts relevant article text and submits that content to OpenAI for summarisation.",
          },
          {
            type: "paragraph",
            text: "The backend's summarisation pipeline sends article content rather than account profiles or user-generated comments.",
          },
          {
            type: "paragraph",
            text: "We configure these OpenAI requests with the store: false setting.",
          },
          {
            type: "paragraph",
            text: "The resulting summaries are processed and stored as part of the Eaglespress news content.",
          },
        ],
      },
    ],
  },
  {
    id: "how-we-share-information",
    title: "How We Share Your Information",
    icon: Globe,
    blocks: [
      {
        type: "paragraph",
        text: "We share or transmit information to third-party service providers when necessary to operate Eaglespress.",
      },
      {
        type: "paragraph",
        text: "These providers process information for the specific services they provide.",
      },
      {
        type: "subsection",
        title: "4.1 Authentication Providers",
        blocks: [
          {
            type: "paragraph",
            text: "Google and Facebook",
          },
          {
            type: "paragraph",
            text: "We integrate Google and Facebook authentication to allow users to sign in through their respective accounts.",
          },
          {
            type: "paragraph",
            text: "Information exchanged during authentication is subject to the relevant provider's privacy policies and practices.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.2 Email Delivery Provider",
        blocks: [
          {
            type: "paragraph",
            text: "Resend",
          },
          {
            type: "paragraph",
            text: "We use Resend to deliver:",
          },
          {
            type: "list",
            items: [
              "Email verification messages.",
              "Password-reset messages.",
              "Account-deletion verification messages.",
              "Waiting-list verification emails.",
              "Waiting-list subscription communications.",
            ],
          },
          {
            type: "paragraph",
            text: "Relevant email addresses and message information are processed for delivery.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.3 Image Hosting Provider",
        blocks: [
          {
            type: "paragraph",
            text: "ImageKit",
          },
          {
            type: "paragraph",
            text: "We use ImageKit to host, retrieve and manage user profile images.",
          },
          {
            type: "paragraph",
            text: "Image files and associated file identifiers are processed through this service.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.4 Push Notification Provider",
        blocks: [
          {
            type: "paragraph",
            text: "Firebase Cloud Messaging",
          },
          {
            type: "paragraph",
            text: "We may use Firebase Cloud Messaging to deliver push notifications.",
          },
          {
            type: "paragraph",
            text: "Device registration tokens and notification payload information may be transmitted to Firebase for this purpose.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.5 AI Processing Provider",
        blocks: [
          {
            type: "paragraph",
            text: "OpenAI",
          },
          {
            type: "paragraph",
            text: "We transmit scraped news-article text to OpenAI to generate article summaries.",
          },
          {
            type: "paragraph",
            text: "This processing is part of our news-content pipeline.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.6 Security Verification Provider",
        blocks: [
          {
            type: "paragraph",
            text: "Cloudflare Turnstile",
          },
          {
            type: "paragraph",
            text: "We use Cloudflare Turnstile to verify waiting-list submissions and reduce automated abuse.",
          },
          {
            type: "paragraph",
            text: "The verification process may involve transmitting a visitor's IP address and security-verification token to Cloudflare.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.7 Background Processing and Storage",
        blocks: [
          {
            type: "paragraph",
            text: "Inngest",
          },
          {
            type: "paragraph",
            text: "We use Inngest to execute background workflows, including email delivery, notification processing and account-deletion operations.",
          },
          {
            type: "paragraph",
            text: "Cloudflare R2",
          },
          {
            type: "paragraph",
            text: "We use Cloudflare R2 to store external account-deletion records containing a deletion identifier, user identifier and deletion timestamp.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.8 Infrastructure Providers",
        blocks: [
          {
            type: "paragraph",
            text: "Eaglespress uses PostgreSQL and Redis for database and application storage.",
          },
          {
            type: "paragraph",
            text: "The providers, hosting locations and applicable infrastructure arrangements are:",
          },
          {
            type: "paragraph",
            text: "[INSERT CONFIRMED DATABASE, REDIS AND APPLICATION HOSTING PROVIDERS AND LOCATIONS]",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.9 Other Disclosures",
        blocks: [
          {
            type: "paragraph",
            text: "We may disclose information where necessary to comply with applicable legal obligations, respond to lawful requests from competent authorities, protect the security of our Services or establish, exercise or defend legal claims.",
          },
          {
            type: "paragraph",
            text: "We do not identify additional advertising or third-party analytics integrations in the backend implementation reviewed for this policy.",
          },
        ],
      },
    ],
  },
  {
    id: "data-storage-and-security",
    title: "Data Storage and Security",
    icon: ShieldCheck,
    blocks: [
      {
        type: "paragraph",
        text: "We use different storage systems depending on the information being processed.",
      },
      {
        type: "paragraph",
        text: "These include:",
      },
      {
        type: "list",
        items: [
          "PostgreSQL for account information, application records and user interactions.",
          "Redis for authentication secondary storage, caching and temporary application operations.",
          "ImageKit for profile image hosting.",
          "Cloudflare R2 for external account-deletion records.",
        ],
      },
      {
        type: "paragraph",
        text: "We implement technical and organisational measures intended to protect personal information against unauthorised access, disclosure, alteration and destruction.",
      },
      {
        type: "paragraph",
        text: "These measures include:",
      },
      {
        type: "list",
        items: [
          "Authentication and access-control mechanisms.",
          "Authentication and request rate limiting.",
          "Secure token generation and token hashing.",
          "Cryptographic hashing of IP addresses used in share-click measurement.",
          "AES-256-GCM encryption of waiting-list email outbox payloads.",
          "Server-side validation of uploaded profile-image ownership.",
          "Verification of account-deletion requests.",
          "Background processing and verification of account-deletion operations.",
        ],
      },
      {
        type: "paragraph",
        text: "We limit access to application functionality through authentication and server-side validation where required.",
      },
      {
        type: "paragraph",
        text: "However, no method of electronic storage or transmission is completely secure. We cannot guarantee absolute security.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: Database,
    blocks: [
      {
        type: "paragraph",
        text: "We retain personal information for as long as necessary to provide our Services, fulfil the purposes described in this Privacy Policy and comply with applicable legal obligations.",
      },
      {
        type: "paragraph",
        text: "Certain retention periods are configured within the application.",
      },
      {
        type: "paragraph",
        text: "These include:",
      },
      {
        type: "list",
        items: [
          "Authentication sessions: configured to expire after seven days.",
          "Waiting-list verification tokens: expire after 24 hours.",
          "Inactive push notification tokens: scheduled for removal after 30 days without activity.",
        ],
      },
      {
        type: "paragraph",
        text: "Other information, including account records, comments, reports, notifications, share-click records and operational logs, does not have a comprehensive retention schedule established in the reviewed backend implementation.",
      },
      {
        type: "paragraph",
        text: "We will establish and apply appropriate retention periods based on the purpose of the information, applicable legal requirements and operational needs.",
      },
    ],
  },
  {
    id: "account-deletion",
    title: "Account Deletion",
    icon: LockKeyhole,
    blocks: [
      {
        type: "paragraph",
        text: "You can request deletion of your Eaglespress account through the account-deletion functionality supported by our authentication system.",
      },
      {
        type: "paragraph",
        text: "The deletion process requires email verification.",
      },
      {
        type: "paragraph",
        text: "Once deletion is completed, associated account information and records configured for deletion through the database relationships are removed.",
      },
      {
        type: "paragraph",
        text: "However, certain information may remain where necessary for moderation, security, legal compliance or deletion-record integrity.",
      },
      {
        type: "paragraph",
        text: "For example:",
      },
      {
        type: "list",
        items: [
          "Previously submitted comments may remain with their author association removed.",
          "Moderation reports may remain with the reporting account identifier removed.",
          "Certain moderation records and associated content snapshots may remain.",
          "A deletion record containing the relevant user identifier and deletion timestamp may be retained in Cloudflare R2.",
        ],
      },
      {
        type: "paragraph",
        text: "Associated profile images are also scheduled for cleanup through ImageKit.",
      },
      {
        type: "paragraph",
        text: "Account deletion therefore does not necessarily result in the immediate or complete removal of every historical record associated with your previous activity.",
      },
    ],
  },
  {
    id: "waiting-list-unsubscription",
    title: "Waiting-List Unsubscription",
    icon: Mail,
    blocks: [
      {
        type: "paragraph",
        text: "If you subscribe to the Eaglespress waiting list, you can unsubscribe using the unsubscribe functionality provided in the waiting-list communications.",
      },
      {
        type: "paragraph",
        text: "When you unsubscribe:",
      },
      {
        type: "list",
        items: [
          "Your subscription status is changed to unsubscribed.",
          "Your unsubscribe timestamp is recorded.",
          "Your active unsubscribe and verification tokens are cleared.",
        ],
      },
      {
        type: "paragraph",
        text: "Unsubscribing does not automatically erase the underlying waiting-list record or email address from the database.",
      },
      {
        type: "paragraph",
        text: "If you have additional questions about your waiting-list information, you can contact us using the privacy contact details provided below.",
      },
    ],
  },
  {
    id: "cookies-and-similar-technologies",
    title: "Cookies and Similar Technologies",
    icon: Globe,
    blocks: [
      {
        type: "paragraph",
        text: "Eaglespress uses Better Auth for authentication and session management.",
      },
      {
        type: "paragraph",
        text: "The backend supports credentialed authentication requests and cookie parsing for web-based requests.",
      },
      {
        type: "paragraph",
        text: "Authentication may involve cookies or other session credentials depending on the platform and authentication client.",
      },
      {
        type: "paragraph",
        text: "The backend implementation reviewed does not contain a general cookie-consent management or cookie-preference system.",
      },
      {
        type: "paragraph",
        text: "The share-link redirect implementation also explicitly indicates that its attribution cookie is not implemented.",
      },
      {
        type: "paragraph",
        text: "We do not describe any additional analytics or advertising cookies as being implemented by the reviewed backend.",
      },
    ],
  },
  {
    id: "international-data-transfers",
    title: "International Data Transfers",
    icon: Globe,
    blocks: [
      {
        type: "paragraph",
        text: "Our third-party service providers may process information in countries other than the country in which you reside.",
      },
      {
        type: "paragraph",
        text: "The specific processing and storage locations depend on the infrastructure and service arrangements of the relevant providers.",
      },
      {
        type: "paragraph",
        text: "[INSERT CONFIRMED PROVIDER LOCATIONS AND APPLICABLE TRANSFER SAFEGUARDS]",
      },
    ],
  },
  {
    id: "your-privacy-rights",
    title: "Your Privacy Rights",
    icon: ShieldCheck,
    blocks: [
      {
        type: "paragraph",
        text: "Depending on the data-protection laws applicable to you, you may have rights concerning your personal information.",
      },
      {
        type: "paragraph",
        text: "These rights may include:",
      },
      {
        type: "list",
        items: [
          "Requesting access to personal information we hold about you.",
          "Requesting correction of inaccurate or incomplete information.",
          "Requesting deletion of personal information.",
          "Requesting restriction of certain processing activities.",
          "Objecting to certain processing activities.",
          "Requesting a copy of eligible personal information in a portable format.",
          "Withdrawing consent where processing is based on consent.",
          "Lodging a complaint with the relevant data-protection authority.",
        ],
      },
      {
        type: "paragraph",
        text: "To exercise these rights, contact us using: privacy@eaglespress.com",
      },
      {
        type: "paragraph",
        text: "We may request information necessary to verify your identity before processing a request.",
      },
      {
        type: "paragraph",
        text: "Certain information may be retained where required or permitted by applicable law, including information needed for legal compliance, security and moderation.",
      },
      {
        type: "paragraph",
        text: "The availability of an in-app export or privacy-management interface should not be inferred from this policy.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    icon: UserRound,
    blocks: [
      {
        type: "paragraph",
        text: "Eaglespress is intended for users who are at least eighteen (18) years old or the minimum age required by applicable law.",
      },
      {
        type: "paragraph",
        text: "We do not knowingly intend to collect personal information from children below the applicable minimum age.",
      },
      {
        type: "paragraph",
        text: "If we become aware that personal information has been collected from a child in circumstances where collection is not permitted, we will take appropriate steps in accordance with applicable law.",
      },
      {
        type: "paragraph",
        text: "If you believe that a child has provided personal information to Eaglespress improperly, contact us at privacy@eaglespress.com.",
      },
    ],
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites and Services",
    icon: Globe,
    blocks: [
      {
        type: "paragraph",
        text: "Eaglespress may display links to external news publishers, websites and other third-party services.",
      },
      {
        type: "paragraph",
        text: "When you follow an external link, you may be subject to the privacy practices and policies of that third party.",
      },
      {
        type: "paragraph",
        text: "We do not control the privacy practices of external websites and encourage you to review their privacy policies before providing personal information.",
      },
    ],
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Privacy Policy",
    icon: FileText,
    blocks: [
      {
        type: "paragraph",
        text: "We may update this Privacy Policy from time to time to reflect changes in:",
      },
      {
        type: "list",
        items: [
          "Our application functionality.",
          "Our data-processing activities.",
          "Third-party service providers.",
          "Applicable legal requirements.",
          "Our privacy and security practices.",
        ],
      },
      {
        type: "paragraph",
        text: "When we make material changes, we will update the effective date and may provide additional notice.",
      },
      {
        type: "paragraph",
        text: "We encourage you to review this Privacy Policy periodically.",
      },
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    icon: Mail,
    blocks: [
      {
        type: "paragraph",
        text: "If you have questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, contact us:",
      },
      {
        type: "paragraph",
        text: "Eaglespress",
      },
      {
        type: "paragraph",
        text: "Operator: Oputa Chinedu Lawrence",
      },
      {
        type: "paragraph",
        text: "Privacy Email: privacy@eaglespress.com",
      },
      {
        type: "paragraph",
        text: "Business Address: Number 5, Akpega Street, Off Medical Store Road, Benin City, Edo State, Country: Nigeria.",
      },
      {
        type: "paragraph",
        text: "Website: https://eaglespress.com",
      },
    ],
  },
];

const effectiveDate = "December 8, 2026";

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

function PolicyBlocks({
  blocks,
  nested = false,
}: {
  blocks: ContentBlock[];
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

function TableOfContents({
  activeSections,
}: {
  activeSections: PolicySection[];
}) {
  return (
    <nav aria-label="Privacy policy table of contents">
      <h2 className="mb-4 px-2 text-base font-bold text-[#10245a]">
        In this Policy
      </h2>

      <ul className="space-y-1">
        {activeSections.map((section, index) => {
          const Icon = section.icon;

          return (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-xs font-medium text-slate-600 transition-all hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <span className="text-[11px] font-bold">{index + 1}</span>
                </span>

                <span className="min-w-0 flex-1 leading-relaxed">
                  {section.title}
                </span>

                <ChevronRight
                  size={14}
                  className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function PolicySectionContent({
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

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-blue-50 bg-gradient-to-r from-[#f7fbff] via-[#f2f8ff] to-[#edf6ff]">
          {/* Decorative background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-20 top-[-100px] h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
            <div className="absolute bottom-[-100px] left-[35%] h-64 w-64 rounded-full bg-sky-200/30 blur-3xl" />
          </div>

          <div className="mx-auto grid min-h-[230px] max-w-[1320px] items-center gap-4 px-5 py-8 sm:px-8 sm:py-10 lg:min-h-[265px] lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-5">
            {/* Hero text */}
            <div className="relative z-10">
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                Legal
              </span>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0b1b50] sm:text-5xl lg:text-[48px]">
                Privacy Policy
              </h1>

              <p className="mt-3 max-w-[480px] text-sm leading-7 text-slate-500 sm:text-base">
                Your privacy matters to us. This Privacy Policy explains how we
                collect, use, store, and protect your information.
              </p>

              <p className="mt-3 text-xs font-medium text-slate-400">
                Effective Date: {effectiveDate}
              </p>
            </div>

            {/* Hero image */}
            <div className="relative mx-auto h-[190px] w-full max-w-[440px] sm:h-[230px] lg:h-[250px]">
              <Image
                src="/privacy-policy-hero-image.png"
                alt="Blue security shield with a lock representing Eaglespress privacy and data protection"
                fill
                preload
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 440px"
                className="object-contain"
              />
            </div>
          </div>
        </section>

        {/* Policy content */}
        <section className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-6">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
            {/* 
              IMPORTANT:
              Sticky positioning is applied directly to this grid item.
              overflow-x-clip on the page wrapper prevents an unintended
              ancestor scroll container.
            */}
            <aside className="relative min-w-0 self-start rounded-xl border border-blue-100 bg-gradient-to-br from-[#f7fbff] to-[#f0f7ff] p-3 lg:sticky lg:top-6 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto lg:overscroll-contain">
              <TableOfContents activeSections={policySections} />
            </aside>

            {/* Main policy card */}
            <article className="min-w-0 rounded-xl border border-blue-100 bg-white p-5 shadow-[0_2px_20px_rgba(30,100,200,0.025)] sm:p-7 lg:p-6 xl:p-8">
              {/* Policy introduction metadata */}
              <div className="mb-7 flex flex-col gap-2 border-b border-blue-50 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Eaglespress Legal
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Last Updated: {effectiveDate}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-full bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 sm:self-center">
                  <ShieldCheck size={15} aria-hidden="true" />
                  Your privacy matters
                </div>
              </div>

              {/* All 15 policy sections */}
              <div className="space-y-9 sm:space-y-10">
                {policySections.map((section, index) => (
                  <PolicySectionContent
                    key={section.id}
                    section={section}
                    index={index}
                  />
                ))}
              </div>

              {/* Contact callout */}
              <div className="mt-10 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50/90 to-sky-50/80 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Mail size={19} aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#10245a]">
                      Questions about your privacy?
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-slate-500">
                      Contact our privacy team at{" "}
                      <a
                        href="mailto:privacy@eaglespress.com"
                        className="font-semibold text-blue-600 hover:text-blue-800"
                      >
                        privacy@eaglespress.com
                      </a>
                      .
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                      We will review your privacy-related enquiries.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
