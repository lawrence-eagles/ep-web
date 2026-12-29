import Link from "next/link";

import { ArrowLeft, Mail } from "lucide-react";

// ============================================================
// NOT FOUND STATE
// ============================================================

export default function SubscriberNotFound() {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#e6eaf3] bg-white px-6 py-12 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#edf3ff]">
        <Mail size={30} className="text-[#0866e8]" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-[#10164d]">
        Subscriber not found
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#64708d]">
        This subscriber may have been deleted or the subscriber ID may be
        invalid.
      </p>

      <Link
        href="/waitlist/subscribers"
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0866e8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0757c7]"
      >
        <ArrowLeft size={17} />
        Back to Subscribers
      </Link>
    </div>
  );
}
