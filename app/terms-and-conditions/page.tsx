import type { Metadata } from "next";
import Image from "next/image";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TableOfContents from "@/components/terms/TableOfContents";
import TermsSectionContent from "@/components/terms/TermsSectionContent";

import { termsSections } from "@/utils/home/data";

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
            <div className="order-1 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:overscroll-contain">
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
