import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book an Appointment — Dr Ganesh",
  description:
    "Book an appointment with Dr Ganesh online. You will be redirected to our secure booking portal.",
};

export default function BookingPage() {
  return (
    <article className="flex min-h-[calc(100vh-var(--height-nav))] flex-col items-center justify-center bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <div className="section-page mx-auto w-full max-w-2xl text-center">

          <h1 className="mb-5 font-serif text-section font-normal text-plum">
            Ready to book?
          </h1>

          {/* Subtext */}
          <p className="mb-10 text-lead font-light leading-relaxed text-body">
            You&apos;ll be taken to our secure booking portal to choose a time
            that works for you. A valid GP referral is required.
          </p>

          {/* Primary CTA */}
          <a
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full border-none bg-plum px-9 py-4 text-ui font-semibold text-white no-underline shadow-button-sm transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-card-sm"
          >
            Go to contact options
          </a>

        </div>
    </article>
  );
}
