import {
  Globe,
  Sparkles,
  Bookmark,
  Share2,
  Layers3,
  Tag,
  Star,
  Flame,
  PencilLine,
  BriefcaseBusiness,
  Smartphone,
  GraduationCap,
  Users,
  ShieldCheck,
  UserRound,
  LockKeyhole,
  Database,
  FileText,
  Mail,
} from "lucide-react";
import { TermsSection, PolicySection } from "@/types";

// ─────────────────────────────────────────────────────────────
// FEATURE DATA
// ─────────────────────────────────────────────────────────────

export const features = [
  {
    title: "Discover News",
    description: "Get the latest news from around the world.",
    icon: Globe,
    color: "blue",
  },
  {
    title: "AI Summaries",
    description: "Cut through the noise with quick, accurate summaries.",
    icon: Sparkles,
    color: "sky",
  },
  {
    title: "Hot Trending News",
    description: "Get hot trending news on the go.",
    icon: Flame,
    color: "orange",
  },
  {
    title: "Save for Later",
    description: "Read them anytime, anywhere.",
    icon: Bookmark,
    color: "emerald",
  },
  {
    title: "Share & Engage",
    description: "Share with your audience and join the conversation.",
    icon: Share2,
    color: "orange",
  },
  {
    title: "Multiple Sources",
    description: "Explore content from trusted sources worldwide.",
    icon: Layers3,
    color: "teal",
  },
  {
    title: "Follow Categories",
    description: "Get updates on what you love.",
    icon: Tag,
    color: "green",
  },
  {
    title: "Smart Recommendations",
    description: "Discover perfect, tailored content for your interests.",
    icon: Star,
    color: "amber",
  },
];

export const featureColors: Record<
  string,
  { icon: string; background: string; border: string }
> = {
  blue: {
    icon: "text-blue-500",
    background: "bg-blue-50",
    border: "border-blue-100",
  },
  sky: {
    icon: "text-blue-500",
    background: "bg-sky-50",
    border: "border-sky-100",
  },
  emerald: {
    icon: "text-emerald-600",
    background: "bg-emerald-50",
    border: "border-emerald-100",
  },
  orange: {
    icon: "text-orange-500",
    background: "bg-orange-50",
    border: "border-orange-100",
  },
  teal: {
    icon: "text-teal-600",
    background: "bg-teal-50",
    border: "border-teal-100",
  },
  green: {
    icon: "text-green-600",
    background: "bg-green-50",
    border: "border-green-100",
  },
  amber: {
    icon: "text-amber-500",
    background: "bg-amber-50",
    border: "border-amber-100",
  },
};

// ─────────────────────────────────────────────────────────────
// AUDIENCE DATA
// ─────────────────────────────────────────────────────────────

export const audiences = [
  {
    title: "Content Creators & Bloggers",
    description:
      "Get fresh content ideas and stay ahead with newly aggregated news.",
    icon: PencilLine,
    image: "/home-cards/content-creators-and-bloggers.png",
  },
  {
    title: "Busy Professionals",
    description:
      "Get a personalized feed that fits your interests. Stay informed in minutes.",
    icon: BriefcaseBusiness,
    image: "/home-cards/busy-professionals.png",
  },
  {
    title: "Commuters & On-the-Go Readers",
    description: "Quick, one-handed scanning. Save for later and read anytime.",
    icon: Smartphone,
    image: "/home-cards/commuters-and-on-the-go-readers.png",
  },
  {
    title: "Students & Researchers",
    description:
      "Broad, current coverage of topics you track. Bookmark for later reference.",
    icon: GraduationCap,
    image: "/home-cards/students-and-researchers.png",
  },
  {
    title: "Community-Minded Readers",
    description: "Like, comment and share. Turn reading into a conversation.",
    icon: Users,
    image: "/home-cards/community-minded-readers.png",
  },
];

// ─────────────────────────────────────────────────────────────
// Terms and conditions data
// ─────────────────────────────────────────────────────────────

export const termsSections: TermsSection[] = [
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
        text: "1.3. By creating an account, accessing or using the Service, you agree to be bound by these Terms and our Privacy Policy, available at https://eaglespress.com/privacy-policy.com.",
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
        text: "14.2. Our collection, use, storage, sharing and retention of personal information are described in our Privacy Policy at https://eaglespress.com/privacy-policy.com.",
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
        text: "19.2. The latest version will be made available at the Eaglespress Terms and Conditions page at https://eaglespress.com/terms-and-conditions.com.",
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

// -----------------------------------------------------------------------------
// Privacy policy data
// -----------------------------------------------------------------------------
export const policySections: PolicySection[] = [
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
        text: "This Privacy Policy applies to information processed through Eaglespress, including account registration, authentication, profile management, news browsing, comments, social interactions, sharing, notifications, waiting-list subscriptions and enquiries submitted through our website contact form.",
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
      {
        type: "subsection",
        title: "2.9 Contact Form Information",
        blocks: [
          {
            type: "paragraph",
            text: "When you contact us through the contact form on our website, we collect the information you submit, including:",
          },
          {
            type: "list",
            items: [
              "Your name.",
              "Your email address.",
              "Subject of your message.",
              "Message content.",
              "reCAPTCHA response or verification token submitted with your form.",
            ],
          },
          {
            type: "paragraph",
            text: "We use this information to receive, review and respond to your enquiries, feedback, questions and other messages submitted through the contact form.",
          },
          {
            type: "paragraph",
            text: "The contact form uses EmailJS to process and deliver submitted messages and Google reCAPTCHA to help protect the form against automated and abusive submissions.",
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
      {
        type: "subsection",
        title: "3.8 Contact Form Enquiries",
        blocks: [
          {
            type: "paragraph",
            text: "We use information submitted through our website contact form to:",
          },
          {
            type: "list",
            items: [
              "Receive and review enquiries.",
              "Respond to questions and feedback.",
              "Communicate with individuals who contact us.",
              "Protect the contact form against automated submissions and spam.",
            ],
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
        title: "4.9 Contact Form Information",
        blocks: [
          {
            type: "paragraph",
            text: "EmailJS",
          },
          {
            type: "paragraph",
            text: "We use EmailJS to process and deliver messages submitted through the contact form on our website.",
          },
          {
            type: "paragraph",
            text: "When you submit the contact form, your name, email address, subject, message and associated reCAPTCHA response or verification token are transmitted to EmailJS for message processing and delivery.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.10 Contact Form Information",
        blocks: [
          {
            type: "paragraph",
            text: "Google reCAPTCHA",
          },
          {
            type: "paragraph",
            text: "We use Google reCAPTCHA to help protect our website contact form against automated submissions and spam.",
          },
          {
            type: "paragraph",
            text: "The contact form uses reCAPTCHA verification as part of the submission process. Information associated with this verification may be processed by Google to assess whether a submission is legitimate.",
          },
          {
            type: "paragraph",
            text: "Google's processing of information is subject to its applicable privacy policy and terms.",
          },
        ],
      },
      {
        type: "subsection",
        title: "4.11 Other Disclosures",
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
