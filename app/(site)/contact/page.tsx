import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact — Dr Ganesh",
  description:
    "Contact Dr Ganesh. Find the practice location, phone details, and booking information.",
};

export default function ContactPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Contact</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Get in touch
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Call the practice to book an appointment. A valid GP referral is required for a specialist appointment.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Booking →
            </Link>
            <Link
              href="/patient-information/referrals-medicare"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Referrals &amp; Medicare →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Contact details">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-3 text-gold">Contact details</div>
              <div className="space-y-6">
                <div>
                  <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                    Phone
                  </div>
                  <div className="mt-2 text-ui text-charcoal">(07) 3802 0899</div>
                </div>

                <div>
                  <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                    Hours
                  </div>
                  <div className="mt-2 text-ui text-charcoal">By appointment</div>
                </div>

                <div>
                  <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                    Address
                  </div>
                  <div className="mt-2 text-ui leading-relaxed text-charcoal">
                    Park Ridge Shopping Centre
                    <br />
                    Park Ridge QLD 4125
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Park%20Ridge%20Shopping%20Centre%2C%20Park%20Ridge%20QLD%204125"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-meta font-semibold text-purple underline-offset-2 hover:underline"
                  >
                    View on Google Maps →
                  </a>
                </div>

                <div className="rounded-2xl border border-border-soft bg-blush p-6">
                  <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                    Email &amp; fax
                  </div>
                  <p className="mt-2 text-copy font-light leading-relaxed text-body">
                    These details will be added here shortly. In the meantime,
                    please phone the practice.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-border-soft bg-gradient-to-br from-plum/[0.04] via-lilac/40 to-blush p-6">
                <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                  Emergency note
                </div>
                <p className="mt-2 text-copy font-light leading-relaxed text-body">
                  This website does not provide medical advice. For urgent
                  medical concerns, please contact your GP, call 000, or attend
                  your nearest emergency department.
                </p>
              </div>
            </div>

            <div>
              <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
                <div className="type-eyebrow mb-3 text-gold">Booking</div>
                <h2 className="mb-3 font-serif text-accent font-normal text-plum">
                  Online booking coming soon
                </h2>
                <p className="text-copy font-light leading-relaxed text-body">
                  We&apos;ll add a direct online booking link here shortly. For
                  now, please call the practice to arrange an appointment.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/booking"
                    className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
                  >
                    Go to booking →
                  </Link>
                  <a
                    href="tel:0738020899"
                    className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
                  >
                    Call (07) 3802 0899 →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-page mt-10 md:mt-14" aria-label="Map">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-border-soft bg-white shadow-card-md">
            <div className="px-8 pt-8 md:px-10 md:pt-10">
              <div className="type-eyebrow mb-2.5 text-gold">Location</div>
              <h2 className="mb-2 font-serif text-accent font-normal text-plum">
                Park Ridge Shopping Centre
              </h2>
              <p className="mb-6 max-w-prose text-copy font-light leading-relaxed text-body">
                For directions, open the map in Google Maps.
              </p>
            </div>
            <div className="aspect-[16/9] w-full bg-blush">
              <iframe
                title="Map — Park Ridge Shopping Centre"
                src="https://www.google.com/maps?q=Park%20Ridge%20Shopping%20Centre%20QLD%204125&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}
