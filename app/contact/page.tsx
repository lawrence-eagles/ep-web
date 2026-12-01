import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Eaglespress",
  description:
    "Get in touch with Eaglespress. Contact our team for questions, feedback, technical support, or partnership enquiries.",
  alternates: {
    canonical: "https://eaglespress.com/contact",
  },
  openGraph: {
    title: "Contact Us | Eaglespress",
    description:
      "We'd love to hear from you. Contact the Eaglespress team for questions, feedback, and support.",
    url: "https://eaglespress.com/contact",
    siteName: "Eaglespress",
    type: "website",
  },
};

// The contact page contains mostly static content.
// Revalidate periodically rather than requiring dynamic rendering.
export const revalidate = 3600;

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactPageClient />
      </main>
      <Footer />
    </>
  );
}
