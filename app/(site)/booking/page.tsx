import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Book an Appointment — Dr Ganesh",
  description: "Online booking is coming soon.",
};

export default function BookingPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Appointments</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Online booking coming soon
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            We&apos;ll add a direct online booking link here shortly. In the
            meantime, please call the practice to arrange an appointment.
          </p>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Booking options">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-3 text-gold">Phone</div>
              <div className="font-serif text-accent font-medium text-plum">
                (07) 3802 0899
              </div>
              <p className="mt-3 text-copy font-light leading-relaxed text-body">
                A valid GP referral is required for a specialist appointment.
              </p>
            </div>
            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-3 text-gold">Patient information</div>
              <p className="text-copy font-light leading-relaxed text-body">
                Not sure what you need for your first visit? We&apos;ve outlined
                what to bring and how referrals work.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/patient-information/first-visit"
                  className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
                >
                  Your first visit →
                </Link>
                <Link
                  href="/patient-information/referrals-medicare"
                  className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
                >
                  Referrals &amp; Medicare →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

