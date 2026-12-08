import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cookie,
  Database,
  FileText,
  Globe,
  Info,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PolicyLinkItem from "@/components/privacy/PolicyLinkItem";
import PolicySection from "@/components/privacy/PolicySection";
import PolicySubsection from "@/components/privacy/PolicySubsection";
import PolicyList from "@/components/privacy/PolicyList";
import InfoCallout from "@/components/privacy/InfoCallout";

import { policyLinks } from "@/utils/home/data";
// -----------------------------------------------------------------------------
// Page configuration and caching
// -----------------------------------------------------------------------------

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
      "Learn how Eaglespress handles your personal information and protects your privacy.",
    url: "/privacy-policy",
    type: "website",
  },
};

// This is a static legal document. Revalidate it once every 24 hours.
export const revalidate = 86400;

// -----------------------------------------------------------------------------
// Privacy Policy Page
// -----------------------------------------------------------------------------

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />

      <main>
        {/* ----------------------------------------------------------------- */}
        {/* Hero */}
        {/* ----------------------------------------------------------------- */}

        <section className="relative isolate overflow-hidden border-b border-blue-50 bg-gradient-to-r from-white via-[#f5faff] to-[#edf6ff]">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

          <div className="mx-auto grid min-h-[235px] max-w-[1320px] items-center gap-3 px-5 py-8 sm:px-8 md:grid-cols-2 lg:min-h-[260px] lg:px-12">
            {/* Hero text */}
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                Legal
              </span>

              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071c4c] sm:text-4xl lg:text-5xl">
                Privacy Policy
              </h1>

              <p className="mt-3 max-w-[480px] text-sm leading-7 text-slate-500 sm:text-base">
                Your privacy matters to us. Learn how Eaglespress collects,
                uses, stores, processes and protects your personal information.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-slate-400">
                <span>
                  Effective Date:{" "}
                  <strong className="font-semibold text-slate-500">
                    December 8, 2026
                  </strong>
                </span>
                <span>
                  Last Updated:{" "}
                  <strong className="font-semibold text-slate-500">
                    December 8, 2026
                  </strong>
                </span>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative mx-auto flex h-[185px] w-full max-w-[440px] items-center justify-center sm:h-[215px] lg:h-[245px]">
              <div className="absolute h-48 w-48 rounded-full border border-blue-100/80 sm:h-56 sm:w-56 lg:h-64 lg:w-64" />
              <div className="absolute h-40 w-40 rounded-full bg-blue-100/40 blur-2xl sm:h-48 sm:w-48" />

              <Image
                src="/privacy-policy-hero-image.png"
                alt="Blue security shield with a padlock representing Eaglespress privacy protection"
                width={600}
                height={500}
                priority
                className="relative z-10 h-full w-full object-contain drop-shadow-xl"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 440px"
              />
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------------- */}
        {/* Main content */}
        {/* ----------------------------------------------------------------- */}

        <div className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[285px_minmax(0,1fr)] lg:gap-5 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-6">
            {/* ------------------------------------------------------------- */}
            {/* Table of contents */}
            {/* ------------------------------------------------------------- */}

            <aside
              aria-label="Privacy policy table of contents"
              className="relative min-w-0 self-start lg:sticky lg:top-6 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto lg:overscroll-contain lg:rounded-xl"
            >
              <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-[#f6faff] to-white p-3 shadow-sm shadow-blue-100/20 sm:p-4 lg:p-3 xl:p-4">
                <div className="mb-3 flex items-center justify-between px-2 pt-1">
                  <h2 className="text-base font-bold text-[#102345]">
                    In this Policy
                  </h2>

                  <FileText
                    size={17}
                    className="text-blue-500"
                    aria-hidden="true"
                  />
                </div>

                <nav aria-label="Policy sections">
                  <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
                    {policyLinks.map((item, index) => (
                      <PolicyLinkItem key={item.id} item={item} />
                    ))}
                  </div>
                </nav>
              </div>
            </aside>

            {/* ------------------------------------------------------------- */}
            {/* Policy document */}
            {/* ------------------------------------------------------------- */}

            <article
              aria-label="Eaglespress Privacy Policy"
              className="min-w-0 rounded-xl border border-blue-100/80 bg-white p-4 shadow-sm shadow-blue-100/10 sm:p-6 lg:p-7 xl:p-8"
            >
              <div className="space-y-9 sm:space-y-11">
                {/* ========================================================= */}
                {/* 1. Introduction */}
                {/* ========================================================= */}

                <PolicySection
                  id="introduction"
                  number="1"
                  title="Introduction"
                >
                  <p>
                    Welcome to Eaglespress (&quot;Eaglespress&quot;,
                    &quot;we&quot;, &quot;us&quot; or &quot;our&quot;).
                  </p>

                  <p>
                    This Privacy Policy explains how Eaglespress collects, uses,
                    stores, processes and shares personal information when you
                    use our mobile application, website and related services
                    (collectively, the &quot;Services&quot;).
                  </p>

                  <p>
                    We are committed to handling personal information
                    responsibly and explaining how our Services use it.
                  </p>

                  <p>
                    This Privacy Policy applies to information processed through
                    Eaglespress, including account registration, authentication,
                    profile management, news browsing, comments, social
                    interactions, sharing, notifications and waiting-list
                    subscriptions.
                  </p>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                    <h3 className="mb-2 font-bold text-[#18345f]">
                      Data Controller / Service Operator
                    </h3>

                    <p className="font-medium text-slate-600">
                      Oputa Chinedu Lawrence (individual operating under the
                      name Eaglespress)
                    </p>

                    <p>
                      Number 5, Akpega Street, Off Medical Store Road, Benin
                      City, Edo State, Nigeria
                    </p>

                    <p>
                      Privacy Contact:{" "}
                      <a
                        href="mailto:privacy@eaglespress.com"
                        className="font-medium text-blue-600 hover:underline"
                      >
                        privacy@eaglespress.com
                      </a>
                    </p>
                  </div>
                </PolicySection>

                {/* ========================================================= */}
                {/* 2. Information We Collect */}
                {/* ========================================================= */}

                <PolicySection
                  id="information-we-collect"
                  number="2"
                  title="Information We Collect"
                >
                  <p>
                    We collect and process the following categories of
                    information through our Services.
                  </p>

                  <PolicySubsection
                    id="account-and-profile-information"
                    number="2.1"
                    title="Account and Profile Information"
                  >
                    <p>
                      When you create an Eaglespress account, we process
                      information including:
                    </p>

                    <PolicyList
                      items={[
                        "Your name.",
                        "Your email address.",
                        "Your account identifier.",
                        "Email verification status.",
                        "Profile image URL and associated image file identifier.",
                        "Account creation and update timestamps.",
                      ]}
                    />

                    <p>
                      If you register or authenticate using Google or Facebook,
                      we also process the account information and authentication
                      data made available through the relevant provider.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="authentication-and-security-information"
                    number="2.2"
                    title="Authentication and Security Information"
                  >
                    <p>
                      To authenticate users and maintain account security, we
                      process:
                    </p>

                    <PolicyList
                      items={[
                        "Authentication credentials.",
                        "Account and authentication provider identifiers.",
                        "Authentication session tokens.",
                        "Session creation and expiration timestamps.",
                        "Password-reset and email-verification information.",
                        "OAuth access tokens, refresh tokens, ID tokens and associated scopes, where supplied by the authentication provider.",
                      ]}
                    />

                    <p>
                      We also process IP addresses and user-agent information
                      associated with authentication sessions.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="user-generated-content"
                    number="2.3"
                    title="User-Generated Content"
                  >
                    <p>
                      When you interact with Eaglespress, you may provide
                      information such as:
                    </p>

                    <PolicyList
                      items={[
                        "Comments and replies.",
                        "Other content submitted through supported interaction features.",
                        "Content reports and explanations submitted to moderators.",
                        "Information relating to blocking other users or hiding comments.",
                      ]}
                    />

                    <p>
                      Comments and reports may contain personal information if
                      you choose to include it.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="social-and-application-activity"
                    number="2.4"
                    title="Social and Application Activity"
                  >
                    <p>
                      We process information about your interactions with the
                      application, including:
                    </p>

                    <PolicyList
                      items={[
                        "Articles you like.",
                        "Articles you bookmark.",
                        "Articles you share.",
                        "Categories you follow.",
                        "Comments you like.",
                        "Users you block.",
                        "Comments you choose to hide.",
                        "Relevant interaction timestamps.",
                      ]}
                    />

                    <p>
                      This information supports the operation of social
                      features, application functionality and content engagement
                      measurement.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="device-and-push-notification-information"
                    number="2.5"
                    title="Device and Push Notification Information"
                  >
                    <p>
                      If you register a device for push notifications, we may
                      collect and store:
                    </p>

                    <PolicyList
                      items={[
                        "Your push notification registration token.",
                        "The associated user account.",
                        "Device platform information, such as iOS, Android or web.",
                        "Registration and last-seen timestamps.",
                      ]}
                    />

                    <p>
                      We may use this information to deliver notifications
                      through Firebase Cloud Messaging.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="ip-addresses-and-technical-information"
                    number="2.6"
                    title="IP Addresses and Technical Information"
                  >
                    <p>
                      Certain application operations process technical
                      information, including:
                    </p>

                    <PolicyList
                      items={[
                        "IP addresses.",
                        "User-agent information.",
                        "Session information.",
                        "Share-link access information.",
                        "Request and operational error information.",
                      ]}
                    />

                    <p>
                      For tracked share links, we generate a keyed cryptographic
                      hash of the visitor&apos;s IP address rather than storing
                      the original IP address in the share-click record.
                    </p>

                    <p>
                      We may also process IP addresses when performing security
                      verification and rate limiting.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="waiting-list-information"
                    number="2.7"
                    title="Waiting-List Information"
                  >
                    <p>
                      If you subscribe to the Eaglespress waiting list, we
                      collect:
                    </p>

                    <PolicyList
                      items={[
                        "Your email address.",
                        "Subscription status.",
                        "Subscription source, where provided.",
                        "Consent timestamp.",
                        "Email verification timestamps.",
                        "Subscription confirmation and unsubscribe timestamps.",
                        "Hashed verification and unsubscribe tokens.",
                      ]}
                    />

                    <p>
                      We use this information to manage your subscription and
                      deliver relevant waiting-list communications.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="profile-images"
                    number="2.8"
                    title="Profile Images"
                  >
                    <p>
                      If you upload or select a profile image, we process the
                      associated image file and store its verified URL and file
                      identifier.
                    </p>

                    <p>Profile images are hosted using ImageKit.</p>
                  </PolicySubsection>
                </PolicySection>

                {/* ========================================================= */}
                {/* 3. How We Use Your Information */}
                {/* ========================================================= */}

                <PolicySection
                  id="how-we-use-your-information"
                  number="3"
                  title="How We Use Your Information"
                >
                  <p>
                    We use the information described above for the following
                    purposes.
                  </p>

                  <PolicySubsection
                    id="account-management-and-authentication"
                    number="3.1"
                    title="Account Management and Authentication"
                  >
                    <p>We use account and authentication information to:</p>

                    <PolicyList
                      items={[
                        "Create and manage user accounts.",
                        "Authenticate users.",
                        "Verify email addresses.",
                        "Maintain authentication sessions.",
                        "Process password resets.",
                        "Support Google and Facebook sign-in.",
                        "Process account-deletion requests.",
                      ]}
                    />
                  </PolicySubsection>

                  <PolicySubsection
                    id="providing-application-features"
                    number="3.2"
                    title="Providing Application Features"
                  >
                    <p>We process information to enable:</p>

                    <PolicyList
                      items={[
                        "News browsing.",
                        "Article bookmarking.",
                        "Article likes and sharing.",
                        "Comment creation and replies.",
                        "Comment likes.",
                        "Category following.",
                        "User blocking.",
                        "Comment hiding.",
                        "User reporting and moderation.",
                      ]}
                    />
                  </PolicySubsection>

                  <PolicySubsection
                    id="application-security-and-abuse-prevention"
                    number="3.3"
                    title="Application Security and Abuse Prevention"
                  >
                    <p>We use relevant information to:</p>

                    <PolicyList
                      items={[
                        "Protect accounts.",
                        "Limit excessive requests.",
                        "Detect automated or suspicious share-link activity.",
                        "Verify waiting-list submissions.",
                        "Prevent abuse of reporting and commenting features.",
                        "Investigate technical errors and service failures.",
                      ]}
                    />
                  </PolicySubsection>

                  <PolicySubsection
                    id="share-link-measurement"
                    number="3.4"
                    title="Share-Link Measurement"
                  >
                    <p>
                      We record certain share-link interactions to measure
                      sharing activity and prevent duplicate click counting.
                    </p>

                    <p>
                      This includes processing an IP-derived hash, user-agent
                      information and timestamps.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="push-notifications"
                    number="3.5"
                    title="Push Notifications"
                  >
                    <p>
                      We may use registered device tokens to send push
                      notifications relating to application activity.
                    </p>

                    <p>
                      Firebase Cloud Messaging is used to deliver these
                      notifications when they are sent.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="waiting-list-communications"
                    number="3.6"
                    title="Waiting-List Communications"
                  >
                    <p>We use waiting-list information to:</p>

                    <PolicyList
                      items={[
                        "Send email verification messages.",
                        "Confirm subscriptions.",
                        "Send relevant waiting-list announcements.",
                        "Process unsubscribe requests.",
                      ]}
                    />
                  </PolicySubsection>

                  <PolicySubsection
                    id="ai-assisted-news-summarisation"
                    number="3.7"
                    title="AI-Assisted News Summarisation"
                  >
                    <p>
                      Eaglespress uses OpenAI to generate summaries of news
                      articles.
                    </p>

                    <p>
                      Our backend retrieves publicly available news articles,
                      extracts relevant article text and submits that content to
                      OpenAI for summarisation.
                    </p>

                    <p>
                      The backend&apos;s summarisation pipeline sends article
                      content rather than account profiles or user-generated
                      comments.
                    </p>

                    <InfoCallout icon={Info}>
                      We configure these OpenAI requests with the{" "}
                      <strong>store: false</strong> setting.
                    </InfoCallout>

                    <p>
                      The resulting summaries are processed and stored as part
                      of the Eaglespress news content.
                    </p>
                  </PolicySubsection>
                </PolicySection>

                {/* ========================================================= */}
                {/* 4. How We Share Your Information */}
                {/* ========================================================= */}

                <PolicySection
                  id="how-we-share-your-information"
                  number="4"
                  title="How We Share Your Information"
                >
                  <p>
                    We share or transmit information to third-party service
                    providers when necessary to operate Eaglespress.
                  </p>

                  <p>
                    These providers process information for the specific
                    services they provide.
                  </p>

                  <PolicySubsection
                    id="authentication-providers"
                    number="4.1"
                    title="Authentication Providers"
                  >
                    <p>
                      <strong className="text-[#18345f]">
                        Google and Facebook
                      </strong>
                    </p>

                    <p>
                      We integrate Google and Facebook authentication to allow
                      users to sign in through their respective accounts.
                    </p>

                    <p>
                      Information exchanged during authentication is subject to
                      the relevant provider&apos;s privacy policies and
                      practices.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="email-delivery-provider"
                    number="4.2"
                    title="Email Delivery Provider"
                  >
                    <p>
                      <strong className="text-[#18345f]">Resend</strong>
                    </p>

                    <p>We use Resend to deliver:</p>

                    <PolicyList
                      items={[
                        "Email verification messages.",
                        "Password-reset messages.",
                        "Account-deletion verification messages.",
                        "Waiting-list verification emails.",
                        "Waiting-list subscription communications.",
                      ]}
                    />

                    <p>
                      Relevant email addresses and message information are
                      processed for delivery.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="image-hosting-provider"
                    number="4.3"
                    title="Image Hosting Provider"
                  >
                    <p>
                      <strong className="text-[#18345f]">ImageKit</strong>
                    </p>

                    <p>
                      We use ImageKit to host, retrieve and manage user profile
                      images.
                    </p>

                    <p>
                      Image files and associated file identifiers are processed
                      through this service.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="push-notification-provider"
                    number="4.4"
                    title="Push Notification Provider"
                  >
                    <p>
                      <strong className="text-[#18345f]">
                        Firebase Cloud Messaging
                      </strong>
                    </p>

                    <p>
                      We may use Firebase Cloud Messaging to deliver push
                      notifications.
                    </p>

                    <p>
                      Device registration tokens and notification payload
                      information may be transmitted to Firebase for this
                      purpose.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="ai-processing-provider"
                    number="4.5"
                    title="AI Processing Provider"
                  >
                    <p>
                      <strong className="text-[#18345f]">OpenAI</strong>
                    </p>

                    <p>
                      We transmit scraped news-article text to OpenAI to
                      generate article summaries.
                    </p>

                    <p>This processing is part of our news-content pipeline.</p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="security-verification-provider"
                    number="4.6"
                    title="Security Verification Provider"
                  >
                    <p>
                      <strong className="text-[#18345f]">
                        Cloudflare Turnstile
                      </strong>
                    </p>

                    <p>
                      We use Cloudflare Turnstile to verify waiting-list
                      submissions and reduce automated abuse.
                    </p>

                    <p>
                      The verification process may involve transmitting a
                      visitor&apos;s IP address and security-verification token
                      to Cloudflare.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="background-processing-and-storage"
                    number="4.7"
                    title="Background Processing and Storage"
                  >
                    <p>
                      <strong className="text-[#18345f]">Inngest</strong>
                    </p>

                    <p>
                      We use Inngest to execute background workflows, including
                      email delivery, notification processing and
                      account-deletion operations.
                    </p>

                    <p>
                      <strong className="text-[#18345f]">Cloudflare R2</strong>
                    </p>

                    <p>
                      We use Cloudflare R2 to store external account-deletion
                      records containing a deletion identifier, user identifier
                      and deletion timestamp.
                    </p>
                  </PolicySubsection>

                  <PolicySubsection
                    id="infrastructure-providers"
                    number="4.8"
                    title="Infrastructure Providers"
                  >
                    <p>
                      Eaglespress uses PostgreSQL and Redis for database and
                      application storage.
                    </p>

                    <InfoCallout icon={Database}>
                      <strong>Provider and location disclosure:</strong>

                      <p className="mt-1">
                        [INSERT CONFIRMED DATABASE, REDIS AND APPLICATION
                        HOSTING PROVIDERS AND LOCATIONS]
                      </p>
                    </InfoCallout>
                  </PolicySubsection>

                  <PolicySubsection
                    id="other-disclosures"
                    number="4.9"
                    title="Other Disclosures"
                  >
                    <p>
                      We may disclose information where necessary to comply with
                      applicable legal obligations, respond to lawful requests
                      from competent authorities, protect the security of our
                      Services or establish, exercise or defend legal claims.
                    </p>

                    <p>
                      We do not identify additional advertising or third-party
                      analytics integrations in the backend implementation
                      reviewed for this policy.
                    </p>
                  </PolicySubsection>
                </PolicySection>

                {/* ========================================================= */}
                {/* 5. Data Storage and Security */}
                {/* ========================================================= */}

                <PolicySection
                  id="data-storage-and-security"
                  number="5"
                  title="Data Storage and Security"
                >
                  <p>
                    We use different storage systems depending on the
                    information being processed.
                  </p>

                  <p>These include:</p>

                  <PolicyList
                    items={[
                      "PostgreSQL for account information, application records and user interactions.",
                      "Redis for authentication secondary storage, caching and temporary application operations.",
                      "ImageKit for profile image hosting.",
                      "Cloudflare R2 for external account-deletion records.",
                    ]}
                  />

                  <p>
                    We implement technical and organisational measures intended
                    to protect personal information against unauthorised access,
                    disclosure, alteration and destruction.
                  </p>

                  <p>These measures include:</p>

                  <PolicyList
                    items={[
                      "Authentication and access-control mechanisms.",
                      "Authentication and request rate limiting.",
                      "Secure token generation and token hashing.",
                      "Cryptographic hashing of IP addresses used in share-click measurement.",
                      "AES-256-GCM encryption of waiting-list email outbox payloads.",
                      "Server-side validation of uploaded profile-image ownership.",
                      "Verification of account-deletion requests.",
                      "Background processing and verification of account-deletion operations.",
                    ]}
                  />

                  <p>
                    We limit access to application functionality through
                    authentication and server-side validation where required.
                  </p>

                  <InfoCallout icon={ShieldCheck}>
                    However, no method of electronic storage or transmission is
                    completely secure. We cannot guarantee absolute security.
                  </InfoCallout>
                </PolicySection>

                {/* ========================================================= */}
                {/* 6. Data Retention */}
                {/* ========================================================= */}

                <PolicySection
                  id="data-retention"
                  number="6"
                  title="Data Retention"
                >
                  <p>
                    We retain personal information for as long as necessary to
                    provide our Services, fulfil the purposes described in this
                    Privacy Policy and comply with applicable legal obligations.
                  </p>

                  <p>
                    Certain retention periods are configured within the
                    application.
                  </p>

                  <PolicyList
                    items={[
                      "Authentication sessions: configured to expire after seven days.",
                      "Waiting-list verification tokens: expire after 24 hours.",
                      "Inactive push notification tokens: scheduled for removal after 30 days without activity.",
                    ]}
                  />

                  <p>
                    Other information, including account records, comments,
                    reports, notifications, share-click records and operational
                    logs, does not have a comprehensive retention schedule
                    established in the reviewed backend implementation.
                  </p>

                  <p>
                    We will establish and apply appropriate retention periods
                    based on the purpose of the information, applicable legal
                    requirements and operational needs.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 7. Account Deletion */}
                {/* ========================================================= */}

                <PolicySection
                  id="account-deletion"
                  number="7"
                  title="Account Deletion"
                >
                  <p>
                    You can request deletion of your Eaglespress account through
                    the account-deletion functionality supported by our
                    authentication system.
                  </p>

                  <p>The deletion process requires email verification.</p>

                  <p>
                    Once deletion is completed, associated account information
                    and records configured for deletion through the database
                    relationships are removed.
                  </p>

                  <p>
                    However, certain information may remain where necessary for
                    moderation, security, legal compliance or deletion-record
                    integrity.
                  </p>

                  <p>For example:</p>

                  <PolicyList
                    items={[
                      "Previously submitted comments may remain with their author association removed.",
                      "Moderation reports may remain with the reporting account identifier removed.",
                      "Certain moderation records and associated content snapshots may remain.",
                      "A deletion record containing the relevant user identifier and deletion timestamp may be retained in Cloudflare R2.",
                    ]}
                  />

                  <p>
                    Associated profile images are also scheduled for cleanup
                    through ImageKit.
                  </p>

                  <InfoCallout icon={LockKeyhole}>
                    Account deletion therefore does not necessarily result in
                    the immediate or complete removal of every historical record
                    associated with your previous activity.
                  </InfoCallout>
                </PolicySection>

                {/* ========================================================= */}
                {/* 8. Waiting-List Unsubscription */}
                {/* ========================================================= */}

                <PolicySection
                  id="waiting-list-unsubscription"
                  number="8"
                  title="Waiting-List Unsubscription"
                >
                  <p>
                    If you subscribe to the Eaglespress waiting list, you can
                    unsubscribe using the unsubscribe functionality provided in
                    the waiting-list communications.
                  </p>

                  <p>When you unsubscribe:</p>

                  <PolicyList
                    items={[
                      "Your subscription status is changed to unsubscribed.",
                      "Your unsubscribe timestamp is recorded.",
                      "Your active unsubscribe and verification tokens are cleared.",
                    ]}
                  />

                  <p>
                    Unsubscribing does not automatically erase the underlying
                    waiting-list record or email address from the database.
                  </p>

                  <p>
                    If you have additional questions about your waiting-list
                    information, you can contact us using the privacy contact
                    details provided below.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 9. Cookies and Similar Technologies */}
                {/* ========================================================= */}

                <PolicySection
                  id="cookies-and-similar-technologies"
                  number="9"
                  title="Cookies and Similar Technologies"
                >
                  <p>
                    Eaglespress uses Better Auth for authentication and session
                    management.
                  </p>

                  <p>
                    The backend supports credentialed authentication requests
                    and cookie parsing for web-based requests.
                  </p>

                  <p>
                    Authentication may involve cookies or other session
                    credentials depending on the platform and authentication
                    client.
                  </p>

                  <p>
                    The backend implementation reviewed does not contain a
                    general cookie-consent management or cookie-preference
                    system.
                  </p>

                  <p>
                    The share-link redirect implementation also explicitly
                    indicates that its attribution cookie is not implemented.
                  </p>

                  <p>
                    We do not describe any additional analytics or advertising
                    cookies as being implemented by the reviewed backend.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 10. International Data Transfers */}
                {/* ========================================================= */}

                <PolicySection
                  id="international-data-transfers"
                  number="10"
                  title="International Data Transfers"
                >
                  <p>
                    Our third-party service providers may process information in
                    countries other than the country in which you reside.
                  </p>

                  <p>
                    The specific processing and storage locations depend on the
                    infrastructure and service arrangements of the relevant
                    providers.
                  </p>

                  <InfoCallout icon={Globe}>
                    [INSERT CONFIRMED PROVIDER LOCATIONS AND APPLICABLE TRANSFER
                    SAFEGUARDS]
                  </InfoCallout>
                </PolicySection>

                {/* ========================================================= */}
                {/* 11. Your Privacy Rights */}
                {/* ========================================================= */}

                <PolicySection
                  id="your-privacy-rights"
                  number="11"
                  title="Your Privacy Rights"
                >
                  <p>
                    Depending on the data-protection laws applicable to you, you
                    may have rights concerning your personal information.
                  </p>

                  <p>These rights may include:</p>

                  <PolicyList
                    items={[
                      "Requesting access to personal information we hold about you.",
                      "Requesting correction of inaccurate or incomplete information.",
                      "Requesting deletion of personal information.",
                      "Requesting restriction of certain processing activities.",
                      "Objecting to certain processing activities.",
                      "Requesting a copy of eligible personal information in a portable format.",
                      "Withdrawing consent where processing is based on consent.",
                      "Lodging a complaint with the relevant data-protection authority.",
                    ]}
                  />

                  <p>To exercise these rights, contact us using:</p>

                  <InfoCallout icon={UserRound}>
                    <strong>Privacy Contact</strong>

                    <a
                      href="mailto:privacy@eaglespress.com"
                      className="mt-1 inline-block font-semibold text-blue-700 hover:underline"
                    >
                      privacy@eaglespress.com
                    </a>
                  </InfoCallout>

                  <p>
                    We may request information necessary to verify your identity
                    before processing a request.
                  </p>

                  <p>
                    Certain information may be retained where required or
                    permitted by applicable law, including information needed
                    for legal compliance, security and moderation.
                  </p>

                  <p>
                    The availability of an in-app export or privacy-management
                    interface should not be inferred from this policy.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 12. Children's Privacy */}
                {/* ========================================================= */}

                <PolicySection
                  id="childrens-privacy"
                  number="12"
                  title="Children's Privacy"
                >
                  <p>
                    Eaglespress is intended for users who are at least eighteen
                    (18) years old or the minimum age required by applicable
                    law.
                  </p>

                  <p>
                    We do not knowingly intend to collect personal information
                    from children below the applicable minimum age.
                  </p>

                  <p>
                    If we become aware that personal information has been
                    collected from a child in circumstances where collection is
                    not permitted, we will take appropriate steps in accordance
                    with applicable law.
                  </p>

                  <p>
                    If you believe that a child has provided personal
                    information to Eaglespress improperly, contact us at{" "}
                    <a
                      href="mailto:privacy@eaglespress.com"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      privacy@eaglespress.com
                    </a>
                    .
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 13. Third-Party Websites and Services */}
                {/* ========================================================= */}

                <PolicySection
                  id="third-party-websites-and-services"
                  number="13"
                  title="Third-Party Websites and Services"
                >
                  <p>
                    Eaglespress may display links to external news publishers,
                    websites and other third-party services.
                  </p>

                  <p>
                    When you follow an external link, you may be subject to the
                    privacy practices and policies of that third party.
                  </p>

                  <p>
                    We do not control the privacy practices of external websites
                    and encourage you to review their privacy policies before
                    providing personal information.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 14. Changes to This Privacy Policy */}
                {/* ========================================================= */}

                <PolicySection
                  id="changes-to-this-privacy-policy"
                  number="14"
                  title="Changes to This Privacy Policy"
                >
                  <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes in:
                  </p>

                  <PolicyList
                    items={[
                      "Our application functionality.",
                      "Our data-processing activities.",
                      "Third-party service providers.",
                      "Applicable legal requirements.",
                      "Our privacy and security practices.",
                    ]}
                  />

                  <p>
                    When we make material changes, we will update the effective
                    date and may provide additional notice.
                  </p>

                  <p>
                    We encourage you to review this Privacy Policy periodically.
                  </p>
                </PolicySection>

                {/* ========================================================= */}
                {/* 15. Contact Us */}
                {/* ========================================================= */}

                <PolicySection id="contact-us" number="15" title="Contact Us">
                  <p>
                    If you have questions, concerns or requests relating to this
                    Privacy Policy or the handling of your personal information,
                    contact us:
                  </p>

                  <InfoCallout icon={Mail}>
                    <div className="space-y-2">
                      <p className="font-bold text-[#18345f]">Eaglespress</p>

                      <p>
                        <strong>Operator:</strong> Oputa Chinedu Lawrence
                      </p>

                      <p>
                        <strong>Privacy Email:</strong>{" "}
                        <a
                          href="mailto:privacy@eaglespress.com"
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          privacy@eaglespress.com
                        </a>
                      </p>

                      <p>
                        <strong>Business Address:</strong> Number 5, Akpega
                        Street, Off Medical Store Road, Benin City, Edo State,
                        Nigeria
                      </p>

                      <p>
                        <strong>Website:</strong>{" "}
                        <a
                          href="https://eaglespress.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                        >
                          https://eaglespress.com
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      </p>
                    </div>
                  </InfoCallout>
                </PolicySection>
              </div>

              {/* End of policy */}
              <div className="mt-10 border-t border-blue-100 pt-6">
                <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      size={17}
                      className="text-blue-500"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-medium text-slate-500">
                      Your privacy matters to Eaglespress.
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Last updated: December 8, 2026
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
