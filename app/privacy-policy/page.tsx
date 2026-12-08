import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Mail } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TableOfContents from "@/components/privacy/TableOfContents";
import PolicySectionContent from "@/components/privacy/PolicySectionContent";

import { policySections } from "@/utils/home/data";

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

const effectiveDate = "December 8, 2026";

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
