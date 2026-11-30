"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SubmitEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CloudDownload,
  Loader2,
  LockKeyhole,
  Mail,
  Newspaper,
  Users,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SUBSCRIBE_ENDPOINT = "/api/v1/waitlist/subscribe";
const TURNSTILE_SCRIPT_ID = "cloudflare-turnstile-script";
const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove?: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type SubscribeResponse = {
  status?: string;
  message?: string;
  error?: string;
};

type Feedback = {
  type: "success" | "error";
  message: string;
};

const benefits = [
  {
    icon: Newspaper,
    title: "Be the first to know",
    description: "about the release",
  },
  {
    icon: CloudDownload,
    title: "Get exclusive updates",
    description: "and early access",
  },
  {
    icon: Users,
    title: "Join our growing",
    description: "community",
  },
];

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTurnstileReady, setIsTurnstileReady] = useState(false);

  // Submission feedback is kept separate from Turnstile feedback.
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [verificationFeedback, setVerificationFeedback] =
    useState<Feedback | null>(null);

  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const resetTurnstile = useCallback(() => {
    setTurnstileToken("");

    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }, []);

  // Load and render Cloudflare Turnstile.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) {
      setVerificationFeedback({
        type: "error",
        message:
          "Security verification is not configured. Please try again later.",
      });
      return;
    }

    let isMounted = true;
    let widgetId: string | null = null;

    const renderWidget = () => {
      if (
        !isMounted ||
        !turnstileContainerRef.current ||
        !window.turnstile ||
        widgetId
      ) {
        return;
      }

      try {
        widgetId = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action: "waitlist",
          theme: "light",

          callback: (token: string) => {
            if (!isMounted) return;

            setTurnstileToken(token);

            // Clear only verification feedback.
            // Preserve any submission success or error message.
            setVerificationFeedback(null);
          },

          "expired-callback": () => {
            if (!isMounted) return;

            setTurnstileToken("");
          },

          "error-callback": () => {
            if (!isMounted) return;

            setTurnstileToken("");
            setVerificationFeedback({
              type: "error",
              message:
                "Security verification failed. Please refresh the verification and try again.",
            });
          },
        });

        turnstileWidgetIdRef.current = widgetId;
        setIsTurnstileReady(true);
      } catch {
        if (!isMounted) return;

        setIsTurnstileReady(false);
        setVerificationFeedback({
          type: "error",
          message:
            "Unable to load security verification. Please refresh the page and try again.",
        });
      }
    };

    let scriptElement: HTMLScriptElement | null = null;

    const handleScriptLoad = () => {
      if (!isMounted) return;

      if (scriptElement) {
        scriptElement.dataset.loaded = "true";
        delete scriptElement.dataset.loadFailed;
      }

      renderWidget();
    };

    const handleScriptError = () => {
      if (!isMounted) return;

      if (scriptElement) {
        scriptElement.dataset.loadFailed = "true";
        delete scriptElement.dataset.loaded;
      }

      setIsTurnstileReady(false);
      setVerificationFeedback({
        type: "error",
        message:
          "Unable to load security verification. Please check your connection and refresh the page.",
      });
    };

    // Reuse an existing script when possible. Replace a script that
    // previously failed so a subsequent visit can retry the download.
    const existingScript = document.getElementById(
      TURNSTILE_SCRIPT_ID,
    ) as HTMLScriptElement | null;

    if (window.turnstile) {
      renderWidget();
    } else if (existingScript?.dataset.loadFailed === "true") {
      existingScript.remove();

      scriptElement = document.createElement("script");
      scriptElement.id = TURNSTILE_SCRIPT_ID;
      scriptElement.src = TURNSTILE_SCRIPT_URL;
      scriptElement.async = true;
      scriptElement.defer = true;

      scriptElement.addEventListener("load", handleScriptLoad, {
        once: true,
      });
      scriptElement.addEventListener("error", handleScriptError, {
        once: true,
      });

      document.head.appendChild(scriptElement);
    } else if (existingScript) {
      scriptElement = existingScript;

      scriptElement.addEventListener("load", handleScriptLoad);
      scriptElement.addEventListener("error", handleScriptError);

      // The existing script may already have finished loading.
      if (scriptElement.dataset.loaded === "true") {
        renderWidget();
      }
    } else {
      scriptElement = document.createElement("script");

      scriptElement.id = TURNSTILE_SCRIPT_ID;
      scriptElement.src = TURNSTILE_SCRIPT_URL;
      scriptElement.async = true;
      scriptElement.defer = true;

      scriptElement.addEventListener("load", handleScriptLoad, {
        once: true,
      });
      scriptElement.addEventListener("error", handleScriptError, {
        once: true,
      });

      document.head.appendChild(scriptElement);
    }

    return () => {
      isMounted = false;

      if (scriptElement) {
        scriptElement.removeEventListener("load", handleScriptLoad);
        scriptElement.removeEventListener("error", handleScriptError);
      }

      if (widgetId && window.turnstile?.remove) {
        window.turnstile.remove(widgetId);
      }

      if (turnstileWidgetIdRef.current === widgetId) {
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    // Explicitly validate the email before sending the request.
    const emailInput = event.currentTarget.elements.namedItem("email");

    if (
      !(emailInput instanceof HTMLInputElement) ||
      !emailInput.checkValidity()
    ) {
      if (emailInput instanceof HTMLInputElement) {
        emailInput.reportValidity();
      }

      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!consent) {
      setFeedback({
        type: "error",
        message: "Please confirm that you agree to receive waitlist emails.",
      });
      return;
    }

    if (!turnstileToken) {
      setFeedback({
        type: "error",
        message: "Please complete the security verification.",
      });
      return;
    }

    if (!API_BASE_URL) {
      setFeedback({
        type: "error",
        message:
          "The subscription service is not configured. Please try again later.",
      });
      resetTurnstile();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}${SUBSCRIBE_ENDPOINT}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          consent: true,
          turnstileToken,
          source: "ios_waitlist",
        }),
        cache: "no-store",
        credentials: "omit",
      });

      let result: SubscribeResponse = {};

      try {
        result = (await response.json()) as SubscribeResponse;
      } catch {
        // Handle non-JSON responses without exposing server internals.
      }

      if (!response.ok) {
        setFeedback({
          type: "error",
          message:
            result.error ||
            "We could not process your request. Please try again.",
        });

        resetTurnstile();
        return;
      }

      setFeedback({
        type: "success",
        message:
          result.message ||
          "Thank you for joining the waiting list! If your address can be added, a confirmation email will be sent.",
      });

      setEmail("");
      setConsent(false);
      resetTurnstile();
    } catch {
      setFeedback({
        type: "error",
        message:
          "Unable to connect to the subscription service. Please check your internet connection and try again.",
      });

      resetTurnstile();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#102345]">
      <Header />

      <main>
        {/* Hero section */}
        <section className="relative isolate">
          {/* Soft background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-50/70 blur-3xl" />
            <div className="absolute right-[-180px] top-40 h-[400px] w-[400px] rounded-full bg-sky-100/40 blur-3xl" />
            <div className="absolute bottom-0 left-[-180px] h-[300px] w-[400px] rounded-full bg-blue-50/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-5">
              {/* Hero content and form */}
              <div className="relative z-10 mx-auto w-full max-w-[620px] lg:mx-0">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xs font-bold tracking-[0.09em] text-blue-500 sm:text-sm">
                    IOS APP COMING SOON
                  </span>
                  <span className="h-px w-7 bg-blue-400" />
                </div>

                <h1 className="max-w-[620px] text-[2.5rem] leading-[1.12] font-bold tracking-tight text-[#0b1938] sm:text-5xl lg:text-[clamp(2.8rem,4.2vw,4.25rem)]">
                  iOS App Coming Soon
                </h1>

                <p className="mt-5 max-w-[510px] text-base leading-7 text-[#5577a9] sm:text-lg sm:leading-[1.8]">
                  We're working hard to bring Eaglespress to iOS.
                  <br className="hidden sm:block" />
                  Be the first to know when it's ready!
                </p>

                {/* Signup card */}
                <div className="mt-9 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_50px_rgba(35,105,190,0.06)] backdrop-blur-sm sm:mt-11 sm:p-6 lg:p-7">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100 sm:h-16 sm:w-16">
                      <Mail
                        size={32}
                        strokeWidth={2.2}
                        className="text-blue-600"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 pt-1">
                      <h2 className="text-xl font-bold tracking-tight text-[#102345] sm:text-2xl">
                        Join the Waiting List
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-[#6482ad] sm:text-base">
                        Enter your email address and we'll notify you as soon as
                        the iOS app is available.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-5">
                    <label htmlFor="waitlist-email" className="sr-only">
                      Email address
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-full border border-blue-100 bg-white px-4 shadow-[inset_0_1px_3px_rgba(20,80,150,0.03)] transition-colors focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
                      <Mail
                        size={20}
                        className="shrink-0 text-[#6386b7]"
                        aria-hidden="true"
                      />

                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setFeedback(null);
                        }}
                        placeholder="Enter your email address"
                        disabled={isSubmitting}
                        className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#102345] outline-none placeholder:text-[#7793b9] disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    {/* Required consent */}
                    <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-[#6682a9]">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(event) => setConsent(event.target.checked)}
                        disabled={isSubmitting}
                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
                      />

                      <span>
                        I agree to receive emails about the Eaglespress iOS app
                        launch and related updates. I can unsubscribe at any
                        time. See our{" "}
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-blue-600 underline-offset-2 hover:underline"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    {/* Cloudflare Turnstile */}
                    <div className="mt-4 flex min-h-[65px] justify-center sm:justify-start">
                      <div
                        ref={turnstileContainerRef}
                        aria-label="Cloudflare security verification"
                      />
                    </div>

                    {!isTurnstileReady && (
                      <p className="mt-1 text-center text-xs text-[#7793b9] sm:text-left">
                        Loading security verification...
                      </p>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        !isTurnstileReady ||
                        !turnstileToken ||
                        !consent
                      }
                      className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3999ff] to-[#0874f9] px-6 text-sm font-semibold text-white shadow-[0_7px_18px_rgba(18,120,245,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,120,245,0.28)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:h-[50px] sm:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            size={19}
                            className="animate-spin"
                            aria-hidden="true"
                          />
                          Joining...
                        </>
                      ) : (
                        <>
                          Notify Me
                          <ArrowRight size={19} aria-hidden="true" />
                        </>
                      )}
                    </button>

                    {/* Submission feedback */}
                    {feedback && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-3 text-sm leading-5 ${
                          feedback.type === "success"
                            ? "bg-green-50 text-green-800"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {feedback.type === "success" ? (
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertCircle
                            size={18}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        )}

                        <span>{feedback.message}</span>
                      </div>
                    )}

                    {/* Turnstile verification feedback */}
                    {verificationFeedback && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-3 text-sm leading-5 ${
                          verificationFeedback.type === "success"
                            ? "bg-green-50 text-green-800"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {verificationFeedback.type === "success" ? (
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertCircle
                            size={18}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        )}

                        <span>{verificationFeedback.message}</span>
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#6682a9]">
                      <LockKeyhole
                        size={15}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>We respect your privacy. No spam, ever.</span>
                    </div>
                  </form>
                </div>
              </div>

              {/* Hero image */}
              <div className="relative mx-auto flex w-full max-w-[650px] items-center justify-center lg:-mr-5 lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl"
                />

                <Image
                  src="/waitlist-hero-image.png"
                  alt="Eaglespress iOS app displayed on a smartphone"
                  width={1000}
                  height={1000}
                  preload
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 75vw, 50vw"
                  className="relative z-10 h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-16 grid overflow-hidden rounded-2xl border border-blue-100/80 bg-gradient-to-br from-[#f6fbff] to-[#f1f8ff] sm:mt-20 sm:grid-cols-3 lg:mt-24">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className={`relative flex flex-col items-center justify-center px-5 py-8 text-center sm:py-9 ${
                      index !== benefits.length - 1
                        ? "after:absolute after:bottom-5 after:right-0 after:hidden after:h-[calc(100%-2.5rem)] after:w-px after:bg-blue-100 sm:after:block"
                        : ""
                    } ${
                      index !== benefits.length - 1
                        ? "border-b border-blue-100 sm:border-b-0"
                        : ""
                    }`}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-100 bg-blue-50 shadow-[inset_0_2px_8px_rgba(55,140,235,0.06)]">
                      <Icon
                        size={32}
                        strokeWidth={2.4}
                        className="text-blue-600"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 text-base leading-7 font-semibold text-[#173766] sm:text-lg">
                      {benefit.title}
                      <br />
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Subscribe;
