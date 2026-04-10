import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact — Dr Ganesh",
  description:
    "Contact Dr Ganesh. Find the practice location, phone details, and booking information.",
};

export default function ContactPage() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Get in touch
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            Book your appointment online. A valid GP referral is required for all specialist appointments.
          </p>
        </header>

        <section className="section-page pt-0" aria-label="Contact details">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">

            {/* Left — contact details */}
            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-6 text-gold">Contact Information</div>
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lilac text-purple">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">Address</div>
                    <div className="mt-1.5 text-ui leading-relaxed text-charcoal">
                      {siteConfig.address}<br />{siteConfig.city}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lilac text-purple">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">Phone</div>
                    <a
                      href={phoneHref}
                      className="mt-1.5 block text-ui text-purple no-underline hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lilac text-purple">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">Hours</div>
                    <div className="mt-1.5 flex justify-between gap-6 text-ui text-charcoal">
                      <span className="font-medium">Friday</span>
                      <span>9:00 am – 5:00 pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — booking CTA */}
            <div className="flex flex-col rounded-[32px] bg-gradient-to-br from-plum to-plum-deep p-8 shadow-card-md md:p-10">
              <div>
                <div className="type-eyebrow mb-4 text-gold">Appointments</div>
                <h2 className="mb-4 font-serif text-accent font-normal text-white">
                  Ready to book?
                </h2>
              </div>
              <div className="my-auto space-y-3">
                <Link
                  href="/booking"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-ui font-semibold text-plum no-underline transition-all hover:-translate-y-0.5 hover:shadow-button-sm"
                >
                  Book an appointment
                </Link>
                <Link
                  href="/patient-information/referrals-medicare"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-ui font-medium text-white no-underline backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Referrals &amp; Medicare info
                  <ExternalLink size={14} strokeWidth={2} />
                </Link>
              </div>
            </div>

          </div>
        </section>

        <section className="mt-10 h-[640px] md:mt-14" aria-label="Map">
          <iframe
            title="Map — St Stephen's Hospital, Hervey Bay"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.128304639349!2d152.82128477703895!3d-25.299892977645015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6beb7e27cd6a4a0b%3A0xc9be66a447f2a278!2sSt%20Stephen&#39;s%20Hospital!5e0!3m2!1sen!2sau!4v1775737507567!5m2!1sen!2sau"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </section>
      </article>
    </Reveal>
  );
}
