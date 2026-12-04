import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, ShieldCheck, Mail, Scale, ChevronRight } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Revalidate this static page every 24 hours.
// The page is otherwise eligible for static generation.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Terms and Conditions | Eaglespress",
  description:
    "Read the Eaglespress Terms of Service to understand the rules, conditions, and responsibilities governing your use of our website and mobile application.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms and Conditions | Eaglespress",
    description:
      "Learn about the terms and conditions governing your use of Eaglespress.",
    url: "/terms-and-conditions",
    siteName: "Eaglespress",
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
    };

type TermsSection = {
  id: string;
  title: string;
  blocks: ContentBlock[];
  callout?: {
    icon: "document" | "shield" | "mail" | "scale";
    text: string;
  };
};

const termsSections: TermsSection[] = [
  {
    id: "acceptance-of-these-terms",
    title: "Acceptance of These Terms",
    blocks: [
      {
        type: "paragraph",
        text: '1.1. These Terms of Service ("Terms") govern your access to and use of Eaglespress, including its website, associated mobile applications and related services (collectively, the "Service").',
      },
      {
        type: "paragraph",
        text: '1.2. The Service is operated by Oputa Chinedu Lawrence, an individual operating under the name Eaglespress ("Eaglespress", "we", "us" or "our"). References to Eaglespress in these Terms refer to the individual operating the Service under that name.',
      },
      {
        type: "paragraph",
        text: "1.3. By creating an account, accessing or using the Service, you agree to be bound by these Terms and our Privacy Policy, available at ",
      },
      {
        type: "paragraph",
        text: "1.4. If you do not agree to these Terms, you must not create an account or use the parts of the Service to which these Terms apply.",
      },
    ],
    callout: {
      icon: "document",
      text: "These Terms of Service apply to everyone accessing or using Eaglespress, including website visitors, registered users and subscribers.",
    },
  },

  {
    id: "description-of-the-service",
    title: "Description of the Service",
    blocks: [
      {
        type: "paragraph",
        text: "2.1. Eaglespress is a news aggregation and discovery platform that collects news information from external publishers and news sources and makes that information available through organised news feeds.",
      },
      {
        type: "paragraph",
        text: "2.2. Depending on the features available, the Service allows users to:",
      },
      {
        type: "list",
        items: [
          "a. Discover news articles through personalised, following, trending and category-based feeds;",
          "b. Read article titles, descriptions and AI-generated summaries;",
          "c. Follow news categories and interact with articles;",
          "d. Like articles and comments;",
          "e. Comment on articles and reply to other comments;",
          "f. Edit and delete their own comments;",
          "g. Bookmark articles;",
          "h. Manage their profile and profile image;",
          "i. Block other users and manage their blocked-user lists;",
          "j. Report articles, comments and users;",
          "k. Hide reported comments from their own view;",
          "l. Share Eaglespress through supported sharing channels; and",
          "m. Receive push notifications where the relevant functionality and device permissions are available.",
        ],
      },
      {
        type: "paragraph",
        text: "2.3. Eaglespress may also provide an email waitlist through which interested individuals can register to receive verification, welcome and other relevant waitlist communications.",
      },
      {
        type: "paragraph",
        text: "2.4. The Service is a news discovery and engagement platform. It does not represent that it is the original publisher or author of every article made available through the platform.",
      },
    ],
  },

  {
    id: "eligibility",
    title: "Eligibility",
    blocks: [
      {
        type: "paragraph",
        text: "3.1. You must be at least eighteen (18) years old or the minimum age required by applicable law, whichever is higher, to create and maintain an account.",
      },
      {
        type: "paragraph",
        text: "3.2. By registering, you represent that you satisfy the applicable eligibility requirements.",
      },
      {
        type: "paragraph",
        text: "3.3. If you do not satisfy these requirements, you must not register for or use the account-based features of the Service.",
      },
      {
        type: "paragraph",
        text: "3.4. Where applicable law requires parental or guardian consent for a particular user, that consent must be obtained before the relevant personal data is collected or the Service is used.",
      },
    ],
  },

  {
    id: "account-registration-and-security",
    title: "Account Registration and Security",
    blocks: [
      {
        type: "paragraph",
        text: "4.1. Certain features of Eaglespress require an account.",
      },
      {
        type: "paragraph",
        text: "4.2. Account registration and authentication may be provided through:",
      },
      {
        type: "list",
        items: [
          "a. Email and password;",
          "b. Google authentication; or",
          "c. Facebook authentication.",
        ],
      },
      {
        type: "paragraph",
        text: "Additional supported authentication methods may be made available through the associated mobile application.",
      },
      {
        type: "paragraph",
        text: "4.3. Email verification is required for email-and-password registration.",
      },
      {
        type: "paragraph",
        text: "4.4. You agree to:",
      },
      {
        type: "list",
        items: [
          "a. Provide accurate and current registration information;",
          "b. Keep your login credentials confidential;",
          "c. Take reasonable steps to prevent unauthorised access to your account;",
          "d. Notify Eaglespress promptly if you suspect that your account has been compromised; and",
          "e. Not impersonate another person or create an account using another person's identity without authorisation.",
        ],
      },
      {
        type: "paragraph",
        text: "4.5. You are responsible for activities carried out through your account, except to the extent that applicable law provides otherwise or the activity results from our failure to exercise legally required care.",
      },
      {
        type: "paragraph",
        text: "4.6. Eaglespress may use verification and security measures to protect accounts and the Service.",
      },
      {
        type: "paragraph",
        text: "4.7. Password resets and account-deletion requests may require additional verification through the email address associated with your account.",
      },
    ],
  },

  {
    id: "user-generated-content",
    title: "User-Generated Content",
    blocks: [
      {
        type: "paragraph",
        text: "5.1. The Service allows users to submit certain content, including:",
      },
      {
        type: "list",
        items: [
          "a. Comments on news articles;",
          "b. Replies to comments; and",
          "c. Profile images and avatars.",
        ],
      },
      {
        type: "paragraph",
        text: 'These materials are collectively referred to as "User Content".',
      },
      {
        type: "paragraph",
        text: "5.2. You retain ownership of User Content that you own or have the right to submit.",
      },
      {
        type: "paragraph",
        text: "5.3. By submitting User Content, you represent that:",
      },
      {
        type: "list",
        items: [
          "a. You own the content or have the necessary rights and permissions to submit it;",
          "b. Your submission does not infringe another person's intellectual property, privacy or other legal rights;",
          "c. Your submission does not contain unlawful material; and",
          "d. Your submission does not violate these Terms.",
        ],
      },
      {
        type: "paragraph",
        text: "5.4. You grant Eaglespress a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, display, transmit and otherwise process your User Content to the extent reasonably necessary to:",
      },
      {
        type: "list",
        items: [
          "a. Operate and provide the Service;",
          "b. Display comments, replies and profile images to other users;",
          "c. Maintain and improve the functionality of the Service;",
          "d. Provide storage, hosting and other technical services through our service providers;",
          "e. Protect the Service and enforce these Terms; and",
          "f. Comply with applicable legal obligations.",
        ],
      },
      {
        type: "paragraph",
        text: "5.5. This licence does not transfer ownership of your User Content to Eaglespress.",
      },
      {
        type: "paragraph",
        text: "5.6. The licence is limited to the purposes described in clause 5.4. It does not grant Eaglespress ownership of your content or an unrestricted right to commercially exploit it.",
      },
      {
        type: "paragraph",
        text: "5.7. You may edit or delete your comments through the functionality provided by the Service. Deleting a comment may also remove its associated replies under the current comment-deletion functionality.",
      },
      {
        type: "paragraph",
        text: "5.8. If you delete your account, certain comments may remain available in anonymised form, without their original account association. This may be necessary to preserve the integrity of existing discussions and moderation records.",
      },
      {
        type: "paragraph",
        text: "5.9. User Content may also be removed, hidden or restricted through the moderation functionality described in these Terms.",
      },
    ],
    callout: {
      icon: "shield",
      text: "You retain ownership of your content. Eaglespress only receives the limited licence necessary to operate, maintain and protect the Service.",
    },
  },

  {
    id: "acceptable-use",
    title: "Acceptable Use",
    blocks: [
      {
        type: "paragraph",
        text: "6.1. You agree to use Eaglespress lawfully and responsibly.",
      },
      {
        type: "paragraph",
        text: "6.2. You must not use the Service to submit or distribute content that:",
      },
      {
        type: "list",
        items: [
          "a. Is unlawful or infringes another person's rights;",
          "b. Constitutes spam or abusive promotional material;",
          "c. Contains harassment, bullying, threats or targeted abuse;",
          "d. Promotes hate speech or unlawful discrimination;",
          "e. Contains unlawful threats of violence or dangerous material;",
          "f. Contains unlawful, exploitative or non-consensual sexual material;",
          "g. Impersonates another person or misrepresents your identity; or",
          "h. Otherwise violates applicable law or these Terms.",
        ],
      },
      {
        type: "paragraph",
        text: "6.3. You must not:",
      },
      {
        type: "list",
        items: [
          "a. Attempt to gain unauthorised access to accounts, systems or restricted areas of the Service;",
          "b. Interfere with the security or proper functioning of Eaglespress;",
          "c. Circumvent authentication, technical safeguards or applicable usage limits; or",
          "d. Use the Service in a manner that materially disrupts its availability or operation.",
        ],
      },
      {
        type: "paragraph",
        text: "6.4. Users may report content that they believe contains misinformation, spam, impersonation, harassment, hate speech, violence, sexual material or other inappropriate content.",
      },
      {
        type: "paragraph",
        text: "6.5. Eaglespress does not guarantee that all content submitted by users will be independently fact-checked or reviewed before it becomes available.",
      },
    ],
  },

  {
    id: "comments-reporting-and-moderation",
    title: "Comments, Reporting and Moderation",
    blocks: [
      {
        type: "paragraph",
        text: "7.1. Eaglespress provides features that allow users to report posts, comments and other users.",
      },
      {
        type: "paragraph",
        text: "7.2. Reports may be submitted using the reporting categories made available in the Service.",
      },
      {
        type: "paragraph",
        text: "7.3. Users may hide certain reported comments from their own view. Hiding a comment does not necessarily delete the original comment or remove it for other users.",
      },
      {
        type: "paragraph",
        text: "7.4. Authorised moderators may review reports and take appropriate moderation action, including:",
      },
      {
        type: "list",
        items: [
          "a. Resolving or dismissing reports;",
          "b. Removing comments and associated replies;",
          "c. Restricting a user's ability to submit comments; and",
          "d. Applying temporary or permanent comment restrictions.",
        ],
      },
      {
        type: "paragraph",
        text: "7.5. A comment restriction does not necessarily mean that the user's entire Eaglespress account has been suspended or deleted.",
      },
      {
        type: "paragraph",
        text: "7.6. Moderation decisions may be recorded for administrative, security and accountability purposes.",
      },
      {
        type: "paragraph",
        text: "7.7. Users must not abuse the reporting system by knowingly submitting false, misleading or malicious reports.",
      },
    ],
  },

  {
    id: "news-articles-and-third-party-publisher-content",
    title: "News Articles and Third-Party Publisher Content",
    blocks: [
      {
        type: "paragraph",
        text: "8.1. Eaglespress obtains news information from external publishers, RSS feeds and other configured news sources.",
      },
      {
        type: "paragraph",
        text: "8.2. Such information may include article titles, descriptions, links, publisher information, images and summaries.",
      },
      {
        type: "paragraph",
        text: "8.3. The original articles, photographs, trademarks and other publisher materials remain the property of their respective owners or rights holders.",
      },
      {
        type: "paragraph",
        text: "8.4. Eaglespress does not claim ownership of third-party publisher materials merely because they are referenced, indexed, retrieved or displayed through the Service.",
      },
      {
        type: "paragraph",
        text: "8.5. Where available, the Service identifies the relevant publisher or source and provides a link to the original article.",
      },
      {
        type: "paragraph",
        text: "8.6. Visiting an external publisher's website means that you are interacting with an independent third party. That publisher's own terms and privacy practices apply to your use of its website.",
      },
      {
        type: "paragraph",
        text: "8.7. Eaglespress does not guarantee that every external article will remain accessible, accurate, current or available.",
      },
      {
        type: "paragraph",
        text: "8.8. If you believe that content made available through Eaglespress infringes your intellectual property rights, contact us at copyright@eaglespress.com.",
      },
      {
        type: "paragraph",
        text: "Please include sufficient information to identify the material, the rights allegedly infringed and the action requested.",
      },
      {
        type: "paragraph",
        text: "8.9. Eaglespress will review properly submitted complaints and take action as required by applicable law.",
      },
    ],
    callout: {
      icon: "shield",
      text: "Third-party articles, photographs, trademarks and publisher materials remain the property of their respective owners.",
    },
  },

  {
    id: "artificial-intelligence-and-automated-summaries",
    title: "Artificial Intelligence and Automated Summaries",
    blocks: [
      {
        type: "paragraph",
        text: "9.1. Eaglespress uses automated artificial intelligence technology to generate summaries of certain news articles.",
      },
      {
        type: "paragraph",
        text: "9.2. The summarisation process uses article content obtained from external news sources and is intended to provide readers with concise overviews of the relevant articles.",
      },
      {
        type: "paragraph",
        text: "9.3. AI-generated summaries are provided for informational and convenience purposes.",
      },
      {
        type: "paragraph",
        text: "9.4. Although Eaglespress instructs its summarisation systems to produce factual and concise summaries, automated outputs may contain:",
      },
      {
        type: "list",
        items: [
          "a. Inaccuracies or factual errors;",
          "b. Missing information or important context;",
          "c. Incomplete representations of the original article; or",
          "d. Errors in names, figures, dates or other details.",
        ],
      },
      {
        type: "paragraph",
        text: "9.5. Eaglespress does not guarantee that AI-generated summaries are complete, accurate or free from errors.",
      },
      {
        type: "paragraph",
        text: "9.6. You should consult the original publisher's article when you require complete information or need to verify an important fact.",
      },
      {
        type: "paragraph",
        text: "9.7. News summaries are not professional financial, medical, legal, investment or other specialist advice.",
      },
      {
        type: "paragraph",
        text: "9.8. You remain responsible for independently assessing information before relying on it when making important decisions.",
      },
    ],
  },

  {
    id: "sharing-referrals-and-notifications",
    title: "Sharing, Referrals and Notifications",
    blocks: [
      {
        type: "paragraph",
        text: "10.1. Eaglespress may allow users to generate and share application referral links through supported channels, including social networks, messaging services, email and copied links.",
      },
      {
        type: "paragraph",
        text: "10.2. Referral links may be used to measure visits and other referral activity.",
      },
      {
        type: "paragraph",
        text: "10.3. Referral tracking may involve technical identifiers, hashed IP information, browser information and attribution cookies, as explained in our Privacy Policy.",
      },
      {
        type: "paragraph",
        text: "10.4. Sharing through external platforms is subject to the relevant platform's terms and policies.",
      },
      {
        type: "paragraph",
        text: "10.5. Push notifications may be delivered through third-party notification services where supported and where the relevant device permissions and settings allow.",
      },
      {
        type: "paragraph",
        text: "10.6. Eaglespress does not guarantee that every notification will be delivered successfully or without delay.",
      },
    ],
  },

  {
    id: "third-party-services",
    title: "Third-Party Services",
    blocks: [
      {
        type: "paragraph",
        text: "11.1. Certain functions of Eaglespress depend on third-party services and providers.",
      },
      {
        type: "paragraph",
        text: "11.2. These may include:",
      },
      {
        type: "list",
        items: [
          "a. Google and Facebook for authentication;",
          "b. OpenAI for automated news summarisation;",
          "c. ImageKit for image handling;",
          "d. Resend for transactional email delivery;",
          "e. Firebase for push notifications;",
          "f. Cloudflare services for security and data storage; and",
          "g. External news publishers and social platforms.",
        ],
      },
      {
        type: "paragraph",
        text: "11.3. Third-party services are operated independently of Eaglespress.",
      },
      {
        type: "paragraph",
        text: "11.4. Where you interact directly with a third-party service, you may be required to comply with that provider's own terms, policies and requirements.",
      },
      {
        type: "paragraph",
        text: "11.5. Eaglespress is not responsible for the independent policies, availability or operations of third-party websites and services, subject to any liability that cannot lawfully be excluded.",
      },
      {
        type: "paragraph",
        text: "11.6. A third-party service may change its functionality, impose technical restrictions or become unavailable, which may affect corresponding Eaglespress features.",
      },
    ],
  },

  {
    id: "intellectual-property-rights",
    title: "Intellectual Property Rights",
    blocks: [
      {
        type: "paragraph",
        text: "12.1. Subject to third-party rights and User Content, the Eaglespress name, branding, software, original designs, platform functionality and other proprietary materials are owned by Oputa Chinedu Lawrence.",
      },
      {
        type: "paragraph",
        text: "12.2. Nothing in these Terms transfers ownership of Eaglespress intellectual property to users.",
      },
      {
        type: "paragraph",
        text: "12.3. Subject to compliance with these Terms, Eaglespress grants you a limited, non-exclusive, non-transferable and revocable right to access and use the Service for its intended purposes.",
      },
      {
        type: "paragraph",
        text: "12.4. You must not represent Eaglespress branding, software or proprietary materials as your own.",
      },
      {
        type: "paragraph",
        text: "12.5. All rights not expressly granted under these Terms remain with their respective owners.",
      },
    ],
  },

  {
    id: "fees-and-waitlist",
    title: "Fees and Waitlist",
    blocks: [
      {
        type: "paragraph",
        text: "13.1. The functionality covered by these Terms is currently intended to be provided without a user access fee.",
      },
      {
        type: "paragraph",
        text: "13.2. No paid subscription, recurring payment or automatic renewal arrangement is established by the functionality reviewed for this draft.",
      },
      {
        type: "paragraph",
        text: "13.3. If Eaglespress introduces paid features, applicable pricing and payment terms will be disclosed before users are asked to purchase those features.",
      },
      {
        type: "paragraph",
        text: "13.4. Joining the Eaglespress email waitlist is separate from creating an Eaglespress user account.",
      },
      {
        type: "paragraph",
        text: "13.5. Waitlist registration may require email verification.",
      },
      {
        type: "paragraph",
        text: "13.6. Waitlist subscribers may unsubscribe using the unsubscribe functionality provided in the relevant email communications.",
      },
      {
        type: "paragraph",
        text: "13.7. Unsubscribing from the waitlist does not automatically delete an independently registered Eaglespress user account.",
      },
    ],
  },

  {
    id: "privacy-cookies-and-data-retention",
    title: "Privacy, Cookies and Data Retention",
    blocks: [
      {
        type: "paragraph",
        text: "14.1. Your use of Eaglespress involves the processing of personal information in connection with account registration, authentication, application functionality, user interactions, notifications and security.",
      },
      {
        type: "paragraph",
        text: "14.2. Our collection, use, storage, sharing and retention of personal information are described in our Privacy Policy.",
      },
      {
        type: "paragraph",
        text: "14.3. The Service may use cookies and technical identifiers for authentication, referral attribution, security and related operational purposes.",
      },
      {
        type: "paragraph",
        text: "14.4. Eaglespress may retain certain records after account deletion where reasonably necessary for:",
      },
      {
        type: "list",
        items: [
          "a. Moderation and reporting records;",
          "b. Security and fraud prevention;",
          "c. Maintaining the integrity of existing discussions;",
          "d. Processing account deletion and maintaining deletion records; or",
          "e. Complying with applicable legal obligations.",
        ],
      },
      {
        type: "paragraph",
        text: "14.5. Account deletion does not necessarily result in the immediate removal of all associated records, as described in our Privacy Policy.",
      },
      {
        type: "paragraph",
        text: "14.6. Nothing in these Terms limits any mandatory rights you may have under applicable data-protection legislation.",
      },
    ],
  },

  {
    id: "service-availability-and-disclaimers",
    title: "Service Availability and Disclaimers",
    blocks: [
      {
        type: "paragraph",
        text: '15.1. Eaglespress is provided on an "as available" basis, subject to applicable law.',
      },
      {
        type: "paragraph",
        text: "15.2. We do not guarantee that:",
      },
      {
        type: "list",
        items: [
          "a. The Service will always be available or uninterrupted;",
          "b. News feeds will always contain the latest information;",
          "c. External publishers will maintain their feeds or links;",
          "d. AI-generated summaries will always be accurate or complete;",
          "e. Every feature will operate without technical errors; or",
          "f. Third-party integrations will remain continuously available.",
        ],
      },
      {
        type: "paragraph",
        text: "15.3. To the maximum extent permitted by applicable law, Eaglespress disclaims implied warranties that may lawfully be excluded.",
      },
      {
        type: "paragraph",
        text: "15.4. Nothing in these Terms excludes any warranty or consumer right that cannot lawfully be excluded.",
      },
    ],
  },

  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    blocks: [
      {
        type: "paragraph",
        text: "16.1. To the maximum extent permitted by applicable law, Eaglespress and Oputa Chinedu Lawrence, including their officers, employees and authorised representatives, shall not be liable for indirect, incidental, special, exemplary or consequential losses arising from the use of or inability to use the Service.",
      },
      {
        type: "paragraph",
        text: "16.2. Nothing in these Terms excludes or limits any liability that cannot lawfully be excluded or limited under applicable law. Any limitation of liability under these Terms shall apply only to the extent permitted by applicable law.",
      },
      {
        type: "paragraph",
        text: "16.3. Eaglespress shall not be responsible for losses arising solely from:",
      },
      {
        type: "list",
        items: [
          "a. Errors, omissions or inaccuracies in third-party news articles;",
          "b. Inaccuracies or omissions in AI-generated summaries;",
          "c. Changes to or unavailability of external publishers or third-party services; or",
          "d. A user's failure to protect their account credentials.",
        ],
      },
      {
        type: "paragraph",
        text: "16.4. Nothing in these Terms excludes or limits liability for:",
      },
      {
        type: "list",
        items: [
          "a. Fraud or fraudulent misrepresentation;",
          "b. Death or personal injury caused by negligence, where exclusion is prohibited;",
          "c. Wilful misconduct, where exclusion is prohibited;",
          "d. Breach of any non-excludable statutory obligation; or",
          "e. Any other liability that cannot legally be excluded or limited.",
        ],
      },
    ],
  },

  {
    id: "user-indemnification",
    title: "User Indemnification",
    blocks: [
      {
        type: "paragraph",
        text: "17.1. To the extent permitted by applicable law, you agree to indemnify and hold harmless Oputa Chinedu Lawrence, operating under the name Eaglespress, and any authorised representatives against third-party claims, losses, liabilities and reasonable legal expenses arising directly from:",
      },
      {
        type: "list",
        items: [
          "a. Your User Content infringing another person's intellectual property or other legal rights;",
          "b. Your unlawful use of the Service;",
          "c. Your material breach of these Terms; or",
          "d. Your misuse of another person's account or identity.",
        ],
      },
      {
        type: "paragraph",
        text: "17.2. This indemnification applies only to the extent that the relevant claim or loss results from your conduct or breach.",
      },
      {
        type: "paragraph",
        text: "17.3. Nothing in this clause requires you to indemnify Eaglespress for losses caused by Eaglespress's own negligence, wilful misconduct or breach of applicable law, to the extent such indemnification is prohibited.",
      },
    ],
  },

  {
    id: "account-deletion-and-termination",
    title: "Account Deletion and Termination",
    blocks: [
      {
        type: "paragraph",
        text: "18.1. You may stop using Eaglespress at any time.",
      },
      {
        type: "paragraph",
        text: "18.2. You may request deletion of your account through the account-deletion functionality provided by the Service.",
      },
      {
        type: "paragraph",
        text: "18.3. Account deletion may require email verification.",
      },
      {
        type: "paragraph",
        text: "18.4. Following account deletion:",
      },
      {
        type: "list",
        items: [
          "a. Your account and associated authentication records will be deleted in accordance with the applicable deletion process;",
          "b. User-linked records may be deleted through database relationships;",
          "c. Certain comments may remain in anonymised form;",
          "d. Reports and moderation records may be retained; and",
          "e. Profile-image deletion may be processed through an asynchronous cleanup operation.",
        ],
      },
      {
        type: "paragraph",
        text: "18.5. You should refer to our Privacy Policy for further information about deletion, retention and applicable data rights.",
      },
      {
        type: "paragraph",
        text: "18.6. Eaglespress may remove or soft-delete comments and impose temporary or permanent restrictions on commenting through its moderation functionality.",
      },
      {
        type: "paragraph",
        text: "18.7. The comment-restriction mechanism is distinct from account deletion or general account suspension.",
      },
      {
        type: "paragraph",
        text: "18.8. Clauses concerning intellectual property, retained User Content, privacy, disclaimers, liability, indemnification and any other provisions that by their nature should survive will continue to apply after account deletion or cessation of use, to the extent permitted by law.",
      },
    ],
  },

  {
    id: "changes-to-these-terms",
    title: "Changes to These Terms",
    blocks: [
      {
        type: "paragraph",
        text: "19.1. Eaglespress may update these Terms where necessary to reflect changes in the Service, applicable law, security requirements or business operations.",
      },
      {
        type: "paragraph",
        text: "19.2. The latest version will be made available at the Eaglespress Terms and Conditions page.",
      },
      {
        type: "paragraph",
        text: "19.3. Where a change materially affects your rights or obligations, Eaglespress will provide reasonable advance notice of the change through email, an in-app notification, or a notice on the Eaglespress website, as appropriate and where required by applicable law. Minor changes, including spelling corrections, formatting updates and clarifications that do not materially affect your rights or obligations, may be made without individual notice.",
      },
      {
        type: "paragraph",
        text: "19.4. Where renewed affirmative acceptance is required, you may be asked to accept the updated Terms before continuing to use the affected features.",
      },
      {
        type: "paragraph",
        text: "19.5. The effective date of the updated Terms will be displayed at the beginning of the document.",
      },
    ],
  },

  {
    id: "governing-law-and-dispute-resolution",
    title: "Governing Law and Dispute Resolution",
    blocks: [
      {
        type: "paragraph",
        text: "20.1. These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without prejudice to mandatory consumer-protection or other statutory rights that apply to you.",
      },
      {
        type: "paragraph",
        text: "20.2. If a dispute arises concerning these Terms or the Service, the parties should first attempt to resolve it through good-faith discussions.",
      },
      {
        type: "paragraph",
        text: "20.3. If a dispute cannot be resolved informally within thirty (30) days after one party gives the other written notice of the dispute, either party may refer the dispute to a court of competent jurisdiction in Edo State, Nigeria, subject to applicable laws and any mandatory consumer-protection rights or jurisdictional requirements.",
      },
      {
        type: "paragraph",
        text: "20.4. Where court proceedings are selected, the courts of competent jurisdiction in Edo State, Nigeria, shall have non-exclusive jurisdiction, subject to mandatory applicable law.",
      },
      {
        type: "paragraph",
        text: "20.5. Nothing in this clause prevents either party from seeking urgent legal relief where appropriate.",
      },
    ],
    callout: {
      icon: "scale",
      text: "These Terms are governed by the laws of the Federal Republic of Nigeria, subject to applicable mandatory legal protections.",
    },
  },

  {
    id: "general-provisions",
    title: "General Provisions",
    blocks: [
      {
        type: "paragraph",
        text: "21.1. Entire Agreement: These Terms and the Privacy Policy constitute the agreement between you and Eaglespress concerning your use of the Service, subject to any additional terms expressly applicable to particular features.",
      },
      {
        type: "paragraph",
        text: "21.2. Severability: If any provision is held to be invalid or unenforceable, the remaining provisions will continue to apply to the extent legally permissible.",
      },
      {
        type: "paragraph",
        text: "21.3. No Waiver: Failure to enforce a provision does not constitute a waiver of the right to enforce it later.",
      },
      {
        type: "paragraph",
        text: "21.4. Assignment: You may not transfer your rights or obligations under these Terms without our prior written consent. Any assignment by Eaglespress shall be subject to applicable law and shall not diminish mandatory user rights.",
      },
      {
        type: "paragraph",
        text: "21.5. Language: These Terms are written in English. If Eaglespress provides translations of these Terms into other languages for convenience, the English version shall prevail in the event of any inconsistency or conflict between the English version and a translated version, to the extent permitted by applicable law.",
      },
    ],
  },

  {
    id: "contact-information",
    title: "Contact Information",
    blocks: [
      {
        type: "paragraph",
        text: "22.1. For questions, complaints, legal notices and other communications concerning these Terms, please contact:",
      },
      {
        type: "paragraph",
        text: "Eaglespress",
      },
      {
        type: "paragraph",
        text: "Legal Operator: Oputa Chinedu Lawrence (individual operating under the name Eaglespress)",
      },
      {
        type: "paragraph",
        text: "Business/Contact Address: Number 5, Akpega Street, Off Medical Store Road, Benin City, Edo State, Nigeria.",
      },
      {
        type: "paragraph",
        text: "General Support Email: support@eaglespress.com",
      },
      {
        type: "paragraph",
        text: "Legal Notices Email: legal@eaglespress.com",
      },
      {
        type: "paragraph",
        text: "Copyright Complaints: copyright@eaglespress.com",
      },
      {
        type: "paragraph",
        text: "Official Website: https://eaglespress.com",
      },
    ],
    callout: {
      icon: "mail",
      text: "For general support, contact support@eaglespress.com. For legal notices, contact legal@eaglespress.com. For copyright complaints, contact copyright@eaglespress.com.",
    },
  },
];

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

const TableOfContents = () => {
  return (
    <aside
      aria-label="Terms and Conditions table of contents"
      className="h-fit rounded-xl border border-blue-100/80 bg-white p-3 shadow-[0_4px_20px_rgba(15,64,130,0.035)] lg:sticky lg:top-6"
    >
      <h2 className="px-3 pb-3 pt-1 text-base font-bold text-[#102b59]">
        Table of Contents
      </h2>

      <nav aria-label="Terms sections">
        <ol className="space-y-1">
          {termsSections.map((section, index) => (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                className="group flex min-h-9 items-center gap-3 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  {index + 1}
                </span>

                <span className="min-w-0 leading-5">{section.title}</span>

                <ChevronRight
                  size={14}
                  className="ml-auto shrink-0 text-blue-400 opacity-0 transition-opacity group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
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

              // The Privacy Policy is an internal page on Eaglespress.
              if (
                block.text.endsWith("our Privacy Policy, available at ") ||
                block.text.endsWith("are described in our Privacy Policy.")
              ) {
                return (
                  <p key={`${section.id}-paragraph-${blockIndex}`}>
                    {block.text}
                    {section.id === "acceptance-of-these-terms" ||
                    section.id === "privacy-cookies-and-data-retention" ? (
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 transition-colors hover:text-blue-800"
                      >
                        Privacy Policy
                      </Link>
                    ) : null}
                    {section.id === "acceptance-of-these-terms"
                      ? ", available at https://eaglespress.com"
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

const TermsAndConditionsPage = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-white">
        {/* Hero section */}
        <section className="relative overflow-hidden border-b border-blue-50 bg-gradient-to-r from-[#f5faff] via-[#f7fbff] to-[#eaf5ff]">
          {/* Decorative background elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-blue-200/20 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/70 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-[1320px] items-center gap-5 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:py-8">
            {/* Hero text */}
            <div className="relative z-10 max-w-[560px]">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600 sm:text-sm">
                Legal
              </p>

              <h1 className="text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#102b59] sm:text-4xl lg:text-[42px]">
                Terms and Conditions
              </h1>

              <p className="mt-3 max-w-[440px] text-[14px] leading-[1.8] text-[#5276ac] sm:text-[15px]">
                Please read these Terms of Service carefully before using
                Eaglespress. By using our app and website, you agree to be bound
                by these terms.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-500">
                <span>
                  Effective Date:{" "}
                  <span className="text-[#102b59]">December 4, 2026</span>
                </span>

                <span className="hidden h-1 w-1 rounded-full bg-blue-300 sm:block" />

                <span>
                  Last Updated:{" "}
                  <span className="text-[#102b59]">December 4, 2026</span>
                </span>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto lg:max-w-[480px]">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-blue-200/30 blur-3xl"
              />

              <Image
                src="/terms-and-conditions-hero-image.png"
                alt="Illustration of a terms and conditions document with a blue verification checkmark"
                width={900}
                height={650}
                preload
                fetchPriority="high"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 480px"
                className="relative z-10 h-auto w-full object-contain"
              />
            </div>
          </div>
        </section>

        {/* Terms content */}
        <section className="mx-auto max-w-[1320px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-5">
          <div className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] lg:gap-5">
            {/* Table of contents */}
            <div className="order-1">
              <TableOfContents />
            </div>

            {/* Main legal document */}
            <article
              aria-label="Eaglespress Terms of Service"
              className="order-2 min-w-0 rounded-xl border border-blue-100/80 bg-white p-4 shadow-[0_4px_24px_rgba(15,64,130,0.035)] sm:p-6 lg:p-6 xl:p-7"
            >
              {/* Document introduction */}
              <div className="mb-6 border-b border-slate-100 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      Eaglespress
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-[#102b59]">
                      Terms of Service
                    </h2>
                  </div>

                  <div className="rounded-lg bg-blue-50 px-3 py-2 text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Effective
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-blue-700">
                      December 4, 2026
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-[12px] leading-[1.8] text-[#5276ac]">
                  These Terms of Service govern your access to and use of
                  Eaglespress, including our website, mobile applications and
                  related services. Please read the following provisions
                  carefully.
                </p>
              </div>

              {/* All 22 legal sections */}
              <div className="space-y-6 sm:space-y-7">
                {termsSections.map((section, index) => (
                  <TermsSectionContent
                    key={section.id}
                    section={section}
                    index={index}
                  />
                ))}
              </div>

              {/* Document closing */}
              <div className="mt-8 border-t border-slate-100 pt-5">
                <p className="text-center text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600">
                  End of Terms of Service
                </p>

                <p className="mt-2 text-center text-[11px] text-slate-400">
                  © 2026 Eaglespress. All rights reserved.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default TermsAndConditionsPage;
