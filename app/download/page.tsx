import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Bookmark,
  Share2,
  Star,
  Bell,
  Globe,
  CloudDownload,
  ArrowRight,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/home/StoreButtons";

// ─────────────────────────────────────────────────────────────
// FEATURE DATA
// ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    title: "AI Summaries",
    description: "Get the key points instantly.",
    icon: Zap,
    color: "blue",
  },
  {
    title: "Save for Later",
    description: "Read anytime, anywhere.",
    icon: Bookmark,
    color: "blue",
  },
  {
    title: "Share & Engage",
    description: "Join the conversation.",
    icon: Share2,
    color: "orange",
  },
  {
    title: "Personalized Feeds",
    description: "Your interests, our priority.",
    icon: Star,
    color: "amber",
  },
  {
    title: "Smart Notifications",
    description: "Never miss important updates.",
    icon: Bell,
    color: "blue",
  },
  {
    title: "Trusted Sources",
    description: "Quality news you can trust.",
    icon: Globe,
    color: "blue",
  },
];

// ─────────────────────────────────────────────────────────────
// SECTION LABEL
// ─────────────────────────────────────────────────────────────

const SectionLabel = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-blue-600 sm:text-sm">
      <span>{children}</span>
      <span className="h-px w-9 bg-blue-300" aria-hidden="true" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// FEATURE CARD
// ─────────────────────────────────────────────────────────────

const FeatureCard = ({
  title,
  description,
  icon: Icon,
  color,
}: (typeof FEATURES)[number]) => {
  const colorStyles = {
    blue: {
      background: "bg-blue-100/80",
      icon: "text-blue-600",
    },
    orange: {
      background: "bg-orange-100/80",
      icon: "text-orange-600",
    },
    amber: {
      background: "bg-amber-100/80",
      icon: "text-amber-500",
    },
  };

  const styles = colorStyles[color as keyof typeof colorStyles];

  return (
    <div className="flex min-w-0 flex-col items-center px-3 py-5 text-center sm:px-4">
      <div
        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16 ${styles.background}`}
      >
        <Icon
          size={31}
          strokeWidth={2}
          className={styles.icon}
          aria-hidden="true"
        />
      </div>

      <h3 className="text-sm font-bold tracking-tight text-[#10245c] sm:text-base">
        {title}
      </h3>

      <p className="mt-2 max-w-[160px] text-xs leading-[1.8] text-[#5574b8] sm:text-sm">
        {description}
      </p>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// DOWNLOAD PAGE
// ─────────────────────────────────────────────────────────────

const Download = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#10245c]">
      <Header />

      <main>
        {/* ══════════════════════════════════════════════════════
            HERO SECTION
        ══════════════════════════════════════════════════════ */}

        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7faff] to-[#eaf3ff]">
          {/* Background decorations */}
          <div
            className="pointer-events-none absolute -right-32 top-10 h-[450px] w-[450px] rounded-full bg-blue-200/20 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-blue-100/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:grid-cols-2 lg:gap-4 lg:px-12 lg:pb-20 lg:pt-14">
            {/* Hero content */}
            <div className="relative z-10 max-w-[560px]">
              <SectionLabel>DOWNLOAD EAGLESPRESS</SectionLabel>

              <h1 className="text-[36px] leading-[1.13] font-extrabold tracking-[-0.045em] text-[#10245c] sm:text-5xl lg:text-[54px]">
                Get the Eaglespress App Today
              </h1>

              <p className="mt-5 max-w-[480px] text-base leading-[1.7] text-[#5574b8] sm:text-lg">
                Stay informed, anywhere, anytime. Download our app and never
                miss what matters.
              </p>

              <div className="mt-7">
                <StoreButtons />
              </div>
            </div>

            {/* Hero illustration */}
            <div className="relative mx-auto w-full max-w-[620px] lg:-mr-5">
              {/* Decorative circles */}
              <div
                className="pointer-events-none absolute left-[12%] top-[8%] h-52 w-52 rounded-full border border-white/80 bg-blue-200/20 blur-[1px]"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute right-[8%] top-[15%] h-64 w-64 rounded-full bg-blue-300/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Floating download icon */}
              <div
                className="absolute right-[3%] top-[5%] z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-700 text-white shadow-xl shadow-blue-500/30 sm:h-[76px] sm:w-[76px]"
                aria-hidden="true"
              >
                <CloudDownload size={36} strokeWidth={2.3} />
              </div>

              <Image
                src="/eaglespress-download-hero-image.png"
                alt="Eaglespress mobile application displayed on two smartphones"
                width={1200}
                height={1100}
                preload
                quality={90}
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="relative z-[1] h-auto w-full object-contain drop-shadow-[0_20px_25px_rgba(37,99,235,0.12)]"
              />

              {/* Decorative floating bubble */}
              <div
                className="absolute bottom-[40%] left-[1%] h-7 w-7 rounded-full bg-gradient-to-br from-sky-300 to-blue-600 shadow-lg shadow-blue-400/30 sm:h-9 sm:w-9"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            FEATURES SECTION
        ══════════════════════════════════════════════════════ */}

        <section
          id="features"
          className="scroll-mt-24 px-5 py-6 sm:px-8 sm:py-8 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1320px] overflow-hidden rounded-[22px] border border-blue-100 bg-gradient-to-br from-[#f5f9ff] via-white to-[#f5faff] p-6 shadow-[0_5px_25px_rgba(37,99,235,0.04)] sm:p-8 lg:grid-cols-[0.95fr_1.55fr] lg:gap-8 lg:p-10">
            {/* Features introduction */}
            <div className="flex flex-col justify-center border-b border-blue-100 pb-8 lg:border-r lg:border-b-0 lg:pb-0 lg:pr-8">
              <SectionLabel>WHY CHOOSE EAGLESPRESS?</SectionLabel>

              <h2 className="max-w-[420px] text-[30px] leading-[1.2] font-extrabold tracking-[-0.035em] text-[#10245c] sm:text-4xl">
                A Smarter Way to Stay Informed
              </h2>

              <p className="mt-5 max-w-[440px] text-sm leading-[1.8] text-[#5574b8] sm:text-base">
                Get concise AI-powered summaries, personalized recommendations,
                and the latest news from your favourite sources.
              </p>

              <Link
                href="#download"
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Download the App
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            {/* Features grid version one has horizontal line problem */}
            {/* <div className="grid grid-cols-2 pt-5 sm:grid-cols-3 lg:pt-0">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`flex justify-center 
                    ${index % 3 !== 2 ? "sm:border-r sm:border-blue-100" : ""} 
                  ${index < 3 ? "sm:border-b sm:border-blue-100" : ""} ${
                    index % 2 === 0
                      ? "border-r border-blue-100 sm:border-r"
                      : "sm:border-r"
                  } 
                  ${index === 2 || index === 5 ? "border-r-0" : ""} ${
                    index < 4 ? "border-b border-blue-100 sm:border-b" : ""
                  } sm:border-r-0`}
                >
                  <FeatureCard {...feature} />
                </div>
              ))}
            </div> */}

            {/* Features grid version three has no vertical or horizontal borders */}
            <div className="grid grid-cols-2 pt-5 sm:grid-cols-3 lg:pt-0">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className={`flex justify-center sm:border-r-0`}
                >
                  <FeatureCard {...feature} />
                </div>
              ))}
            </div>

            {/* Features grid version two has vertical line problem */}
            {/* <div className="grid grid-cols-2 sm:grid-cols-3">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`flex justify-center
                    ${index % 2 === 0 ? "border-r border-blue-100 sm:border-r-0" : ""}
                    ${index % 3 !== 2 ? "sm:border-r sm:border-blue-100" : ""}
                    ${index < 4 ? "border-b border-blue-100 sm:border-b-0" : ""}
                    ${index < 3 ? "sm:border-b sm:border-blue-100" : ""}
                  `}
                >
                  <FeatureCard {...feature} />
                </div>
              ))}
            </div> */}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            GET STARTED / DOWNLOAD SECTION
        ══════════════════════════════════════════════════════ */}

        <section
          id="download"
          className="scroll-mt-24 px-5 py-6 sm:px-8 sm:py-8 lg:px-12"
        >
          <div className="relative mx-auto grid max-w-[1320px] overflow-hidden rounded-[22px] border border-blue-100 bg-gradient-to-br from-[#f3f8ff] via-white to-[#eaf3ff] px-6 py-8 sm:px-10 sm:py-10 lg:min-h-[300px] lg:grid-cols-2 lg:items-center lg:px-10 lg:py-8">
            {/* Background decorations */}
            <div
              className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl"
              aria-hidden="true"
            />

            {/* CTA content */}
            <div className="relative z-10 max-w-[500px]">
              <SectionLabel>GET STARTED TODAY</SectionLabel>

              <h2 className="max-w-[450px] text-[32px] leading-[1.2] font-extrabold tracking-[-0.04em] text-[#10245c] sm:text-[40px]">
                Download Eaglespress Now
              </h2>

              <p className="mt-3 max-w-[430px] text-sm leading-[1.8] text-[#5574b8] sm:text-base">
                {/* Available on both Android and iOS devices. Join millions of
                informed readers worldwide. */}
                Available on both Android devices. With iOS support comming
                soon. Join our growing community of smart readers.
              </p>

              <div className="mt-6">
                <StoreButtons />
              </div>
            </div>

            {/* Download illustration */}
            <div className="relative mx-auto mt-8 w-full max-w-[530px] lg:mt-0 lg:-mr-2">
              <Image
                src="/eaglespress-getting-started-hero-image.png"
                alt="Cloud download illustration representing the Eaglespress app download"
                width={1100}
                height={750}
                quality={90}
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="relative z-[1] h-auto w-full object-contain drop-shadow-[0_15px_20px_rgba(37,99,235,0.10)]"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Download;
