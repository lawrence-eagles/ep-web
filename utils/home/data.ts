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
} from "lucide-react";
import { TermsSection, PolicyLink } from "@/types";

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
// Table of contents
// Includes every main section and subsection in PRIVACY-POLICY.md.
// -----------------------------------------------------------------------------

export const policyLinks: PolicyLink[] = [
  { id: "introduction", label: "Introduction", number: "1" },

  {
    id: "information-we-collect",
    label: "Information We Collect",
    number: "2",
  },
  {
    id: "account-and-profile-information",
    label: "Account and Profile Information",
    number: "2.1",
  },
  {
    id: "authentication-and-security-information",
    label: "Authentication and Security Information",
    number: "2.2",
  },
  {
    id: "user-generated-content",
    label: "User-Generated Content",
    number: "2.3",
  },
  {
    id: "social-and-application-activity",
    label: "Social and Application Activity",
    number: "2.4",
  },
  {
    id: "device-and-push-notification-information",
    label: "Device and Push Notification Information",
    number: "2.5",
  },
  {
    id: "ip-addresses-and-technical-information",
    label: "IP Addresses and Technical Information",
    number: "2.6",
  },
  {
    id: "waiting-list-information",
    label: "Waiting-List Information",
    number: "2.7",
  },
  {
    id: "profile-images",
    label: "Profile Images",
    number: "2.8",
  },

  {
    id: "how-we-use-your-information",
    label: "How We Use Your Information",
    number: "3",
  },
  {
    id: "account-management-and-authentication",
    label: "Account Management and Authentication",
    number: "3.1",
  },
  {
    id: "providing-application-features",
    label: "Providing Application Features",
    number: "3.2",
  },
  {
    id: "application-security-and-abuse-prevention",
    label: "Application Security and Abuse Prevention",
    number: "3.3",
  },
  {
    id: "share-link-measurement",
    label: "Share-Link Measurement",
    number: "3.4",
  },
  {
    id: "push-notifications",
    label: "Push Notifications",
    number: "3.5",
  },
  {
    id: "waiting-list-communications",
    label: "Waiting-List Communications",
    number: "3.6",
  },
  {
    id: "ai-assisted-news-summarisation",
    label: "AI-Assisted News Summarisation",
    number: "3.7",
  },

  {
    id: "how-we-share-your-information",
    label: "How We Share Your Information",
    number: "4",
  },
  {
    id: "authentication-providers",
    label: "Authentication Providers",
    number: "4.1",
  },
  {
    id: "email-delivery-provider",
    label: "Email Delivery Provider",
    number: "4.2",
  },
  {
    id: "image-hosting-provider",
    label: "Image Hosting Provider",
    number: "4.3",
  },
  {
    id: "push-notification-provider",
    label: "Push Notification Provider",
    number: "4.4",
  },
  {
    id: "ai-processing-provider",
    label: "AI Processing Provider",
    number: "4.5",
  },
  {
    id: "security-verification-provider",
    label: "Security Verification Provider",
    number: "4.6",
  },
  {
    id: "background-processing-and-storage",
    label: "Background Processing and Storage",
    number: "4.7",
  },
  {
    id: "infrastructure-providers",
    label: "Infrastructure Providers",
    number: "4.8",
  },
  {
    id: "other-disclosures",
    label: "Other Disclosures",
    number: "4.9",
  },

  {
    id: "data-storage-and-security",
    label: "Data Storage and Security",
    number: "5",
  },
  {
    id: "data-retention",
    label: "Data Retention",
    number: "6",
  },
  {
    id: "account-deletion",
    label: "Account Deletion",
    number: "7",
  },
  {
    id: "waiting-list-unsubscription",
    label: "Waiting-List Unsubscription",
    number: "8",
  },
  {
    id: "cookies-and-similar-technologies",
    label: "Cookies and Similar Technologies",
    number: "9",
  },
  {
    id: "international-data-transfers",
    label: "International Data Transfers",
    number: "10",
  },
  {
    id: "your-privacy-rights",
    label: "Your Privacy Rights",
    number: "11",
  },
  {
    id: "childrens-privacy",
    label: "Children's Privacy",
    number: "12",
  },
  {
    id: "third-party-websites-and-services",
    label: "Third-Party Websites and Services",
    number: "13",
  },
  {
    id: "changes-to-this-privacy-policy",
    label: "Changes to This Privacy Policy",
    number: "14",
  },
  {
    id: "contact-us",
    label: "Contact Us",
    number: "15",
  },
];
