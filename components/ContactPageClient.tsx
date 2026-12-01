"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  User,
  XCircle,
} from "lucide-react";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Technical Support",
  "Feedback",
  "Bug Report",
  "Partnership",
  "Business Inquiry",
  "Other",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

const ContactPageClient = () => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Remove old messages when the user edits the form.
    setSuccessMessage("");
    setErrorMessage("");
  };

  const validateForm = (): string | null => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject;
    const message = formData.message.trim();

    if (!name) {
      return "Please enter your full name.";
    }

    if (name.length < 2 || name.length > 100) {
      return "Your name must contain between 2 and 100 characters.";
    }

    if (!email) {
      return "Please enter your email address.";
    }

    if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      return "Please enter a valid email address.";
    }

    if (!subject) {
      return "Please select a subject.";
    }

    if (!SUBJECT_OPTIONS.includes(subject)) {
      return "Please select a valid subject.";
    }

    if (!message) {
      return "Please enter your message.";
    }

    if (message.length < 10) {
      return "Your message must contain at least 10 characters.";
    }

    if (message.length > 5000) {
      return "Your message cannot exceed 5,000 characters.";
    }

    if (!captchaToken) {
      return "Please complete the reCAPTCHA verification.";
    }

    return null;
  };

  const resetCaptcha = () => {
    setCaptchaToken(null);
    recaptchaRef.current?.reset();
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions.
    if (isSubmitting) {
      return;
    }

    setSuccessMessage("");
    setErrorMessage("");

    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    // Ensure the required configuration exists.
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setErrorMessage(
        "The contact service is temporarily unavailable. Please try again later.",
      );
      return;
    }

    if (!RECAPTCHA_SITE_KEY) {
      setErrorMessage("The security verification service is not configured.");
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject,
        message: formData.message.trim(),

        // EmailJS uses this property to verify the
        // Google reCAPTCHA v2 response.
        "g-recaptcha-response": captchaToken!,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        },
      );

      setSuccessMessage(
        "Thank you for contacting Eaglespress! Your message has been sent successfully. Our team will get back to you within 24 hours.",
      );

      setFormData(INITIAL_FORM);

      resetCaptcha();
    } catch (error) {
      // Keep the actual error out of the user-facing message.
      console.error("Eaglespress contact form submission failed:", error);

      setErrorMessage(
        "We couldn't send your message. Please check your connection and try again.",
      );

      // A failed submission should require a fresh CAPTCHA.
      resetCaptcha();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="overflow-hidden bg-white text-[#102345]">
      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden border-b border-blue-50 bg-gradient-to-br from-[#f5faff] via-white to-[#eef7ff]">
        <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-10">
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.15em] text-blue-600">
                CONTACT US
              </span>

              <span className="h-px w-12 bg-blue-200" />
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#102345] sm:text-5xl lg:text-[50px]">
              Get in Touch
            </h1>

            <p className="mt-4 max-w-[540px] text-base leading-7 text-[#6686b1] sm:text-lg sm:leading-8">
              We’d love to hear from you. Whether you have a question, feedback
              or need support, our team is here to help.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[510px] lg:max-w-none">
            <Image
              src="/contact-us-hero-image.png"
              alt="Eaglespress contact illustration showing an envelope and message"
              width={700}
              height={480}
              preload
              sizes="(max-width: 1024px) 90vw, 50vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* ================= CONTACT CONTENT ================= */}

      <section className="relative bg-white px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-5">
          {/* CONTACT INFORMATION */}

          <aside className="rounded-2xl border border-blue-100/80 bg-gradient-to-br from-[#f2f9ff] to-[#f9fcff] p-6 shadow-[0_8px_30px_rgba(30,110,200,0.04)] sm:p-8">
            <span className="text-xs font-bold tracking-[0.15em] text-blue-600">
              GET IN TOUCH
            </span>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102345] sm:text-[27px]">
              We’re here to help
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#6686b1] sm:text-base sm:leading-7">
              Reach out to us through any of the channels below, and we’ll get
              back to you as soon as possible.
            </p>

            <div className="mt-8 space-y-7">
              {/* EMAIL */}

              <div className="flex items-start gap-4">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[22px] bg-blue-100/80 text-blue-600">
                  <Mail size={29} fill="currentColor" strokeWidth={1.5} />
                </div>

                <div className="min-w-0 pt-1">
                  <h3 className="font-bold text-[#102345]">Email Us</h3>

                  <a
                    href="mailto:support@eaglespress.com"
                    className="mt-1 block break-all text-sm font-medium text-blue-700 transition-colors hover:text-blue-900"
                  >
                    support@eaglespress.com
                  </a>

                  <p className="mt-1 text-xs leading-5 text-[#6686b1] sm:text-sm">
                    We’ll respond within 24 hours.
                  </p>
                </div>
              </div>

              {/* PHONE */}

              <div className="flex items-start gap-4">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[22px] bg-blue-100/80 text-blue-600">
                  <Phone size={28} fill="currentColor" strokeWidth={1.5} />
                </div>

                <div className="min-w-0 pt-1">
                  <h3 className="font-bold text-[#102345]">Call Us</h3>

                  <a
                    href="tel:+2349136151655"
                    className="mt-1 block text-sm font-medium text-blue-700 transition-colors hover:text-blue-900"
                  >
                    +234 913 615 1655
                  </a>

                  <p className="mt-1 text-xs leading-5 text-[#6686b1] sm:text-sm">
                    Mon – Fri, 9am – 6pm (WAT)
                  </p>
                </div>
              </div>

              {/* LOCATION */}

              <div className="flex items-start gap-4">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[22px] bg-blue-100/80 text-blue-600">
                  <MapPin size={30} fill="currentColor" stroke="white" />
                </div>

                <div className="min-w-0 pt-1">
                  <h3 className="font-bold text-[#102345]">Our Location</h3>

                  <p className="mt-1 text-sm leading-6 text-[#6686b1]">
                    Number 5, Akpega street,
                    <br />
                    off Medical Store Road,
                    <br />
                    Benin city, Nigeria.
                  </p>
                </div>
              </div>
            </div>

            {/* IMMEDIATE HELP */}

            <a
              href="mailto:support@eaglespress.com?subject=Eaglespress%20Support"
              className="mt-8 flex items-center justify-between gap-3 rounded-xl bg-[#e6f3ff] p-4 transition-colors hover:bg-[#d9ecff] sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Headphones size={25} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    Need immediate help?
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#6686b1]">
                    Our support team is available
                    <br className="hidden sm:block" />
                    and ready to assist you.
                  </p>
                </div>
              </div>

              <ArrowRight size={21} className="shrink-0 text-blue-600" />
            </a>
          </aside>

          {/* ================= CONTACT FORM ================= */}

          <div className="rounded-2xl border border-blue-100/80 bg-white p-6 shadow-[0_8px_30px_rgba(30,110,200,0.05)] sm:p-8">
            <span className="text-xs font-bold tracking-[0.15em] text-blue-600">
              SEND US A MESSAGE
            </span>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102345] sm:text-[27px]">
              We’d love to hear from you
            </h2>

            <p className="mt-2 max-w-[480px] text-sm leading-6 text-[#6686b1] sm:text-base sm:leading-7">
              Fill out the form below and we’ll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              {/* NAME AND EMAIL */}

              <div className="grid gap-4 sm:grid-cols-2">
                {/* NAME */}

                <div className="relative">
                  <label htmlFor="contact-name" className="sr-only">
                    Full Name
                  </label>

                  <User
                    size={20}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6686b1]"
                  />

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full Name *"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="h-12 w-full rounded-xl border border-blue-100 bg-white pl-12 pr-4 text-sm text-[#102345] outline-none transition-all placeholder:text-[#7292bc] hover:border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 sm:h-12"
                  />
                </div>

                {/* EMAIL */}

                <div className="relative">
                  <label htmlFor="contact-email" className="sr-only">
                    Email Address
                  </label>

                  <Mail
                    size={20}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6686b1]"
                  />

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email Address *"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="h-12 w-full rounded-xl border border-blue-100 bg-white pl-12 pr-4 text-sm text-[#102345] outline-none transition-all placeholder:text-[#7292bc] hover:border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 sm:h-12"
                  />
                </div>
              </div>

              {/* SUBJECT */}

              <div className="relative">
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>

                <MessageSquare
                  size={19}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6686b1]"
                />

                <select
                  id="contact-subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`h-12 w-full appearance-none rounded-xl border border-blue-100 bg-white pl-12 pr-11 text-sm outline-none transition-all hover:border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                    formData.subject ? "text-[#102345]" : "text-[#7292bc]"
                  }`}
                >
                  <option value="" disabled>
                    Subject *
                  </option>

                  {SUBJECT_OPTIONS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={19}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6686b1]"
                />
              </div>

              {/* MESSAGE */}

              <div className="relative">
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>

                <MessageSquare
                  size={19}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-5 text-[#6686b1]"
                />

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Your Message *"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className="min-h-[150px] w-full resize-y rounded-xl border border-blue-100 bg-white py-4 pl-12 pr-4 text-sm leading-6 text-[#102345] outline-none transition-all placeholder:text-[#7292bc] hover:border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 sm:min-h-[150px]"
                />

                <p className="mt-1 text-right text-[11px] text-slate-400">
                  {formData.message.length}/5000
                </p>
              </div>

              {/* RECAPTCHA */}

              <div className="overflow-x-auto">
                {RECAPTCHA_SITE_KEY ? (
                  <div className="min-h-[78px]">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={RECAPTCHA_SITE_KEY}
                      theme="light"
                      size="normal"
                      onChange={(token) => {
                        setCaptchaToken(token);
                        setErrorMessage("");
                      }}
                      onExpired={() => {
                        setCaptchaToken(null);
                        setErrorMessage(
                          "Your reCAPTCHA verification has expired. Please verify again.",
                        );
                      }}
                      onErrored={() => {
                        setCaptchaToken(null);
                        setErrorMessage(
                          "Unable to load reCAPTCHA. Please check your internet connection and try again.",
                        );
                      }}
                    />
                  </div>
                ) : (
                  <p className="text-sm text-red-600">
                    reCAPTCHA is currently unavailable.
                  </p>
                )}
              </div>

              {/* SUCCESS MESSAGE */}

              {successMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />

                  <p>{successMessage}</p>
                </div>
              )}

              {/* ERROR MESSAGE */}

              {errorMessage && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <XCircle size={20} className="mt-0.5 shrink-0" />

                  <p>{errorMessage}</p>
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={isSubmitting || !captchaToken || !RECAPTCHA_SITE_KEY}
                className="flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#168cff] to-[#0863f7] px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:from-blue-600 hover:to-blue-700 hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= STAY CONNECTED ================= */}

      <section className="relative overflow-hidden bg-gradient-to-b from-[#f6fbff] via-[#eef7ff] to-[#f8fbff] px-5 py-14 text-center sm:px-8 sm:py-16">
        {/* Decorative background elements */}

        <div className="pointer-events-none absolute -left-24 top-8 h-48 w-72 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 bottom-0 h-48 w-72 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[650px]">
          <span className="text-xs font-bold tracking-[0.15em] text-blue-600">
            LET’S STAY CONNECTED
          </span>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102345] sm:text-3xl">
            Stay Connected with Eaglespress
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#6686b1] sm:text-base">
            Have questions or suggestions? We’re always happy to hear from you.
          </p>

          <Link
            href="mailto:support@eaglespress.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <MessageCircle size={18} />
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ContactPageClient;
