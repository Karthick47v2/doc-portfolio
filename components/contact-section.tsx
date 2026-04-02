import { Reveal } from "@/components/reveal";
import Link from "next/link";

const INFO: Array<{ icon: string; label: string; value: React.ReactNode }> = [
  { icon: "📞", label: "Phone", value: "(07) 3802 0899" },
  { icon: "🕒", label: "Hours", value: "XX–XX" },
];

export function ContactSection() {
  return (
    <Reveal>
      <section
        id="contact"
        className="section-page scroll-mt-hero-offset grid grid-cols-1 items-start gap-12 bg-blush lg:grid-cols-2 lg:gap-20"
      >
        <div>
          <div className="type-eyebrow mb-2.5 text-gold">Get In Touch</div>
          <h2 className="mb-4 font-serif text-section font-normal text-plum">
            Ready to take
            <br />
            the <em className="text-purple">first step?</em>
          </h2>
          <p className="mb-10 max-w-prose text-lead font-light text-body">
            Call the practice to book an appointment. A valid GP referral is
            required for a specialist appointment.
          </p>
          <div className="flex flex-col gap-2.5">
            <div className="overflow-hidden rounded-2xl border border-border-soft bg-white">
              <div className="flex items-start gap-3 p-4">
                <div
                  className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-lilac text-ui"
                  aria-hidden
                >
                  📍
                </div>
                <div className="min-w-0">
                  <div className="type-eyebrow mb-0.5 tracking-[0.08em] text-muted">
                    Location
                  </div>
                  <div className="text-ui text-charcoal">
                    Park Ridge Shopping Centre, Brisbane QLD
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4">
                <div className="overflow-hidden rounded-xl border border-border-soft bg-blush">
                  <div className="h-[34rem] w-full md:h-[48rem]">
                    <iframe
                      title="Map — Park Ridge Shopping Centre"
                      src="https://www.google.com/maps?q=Park%20Ridge%20Shopping%20Centre%20QLD%204125&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              </div>
            </div>
            {INFO.map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-3 rounded-2xl border border-border-soft bg-white p-4"
              >
                <div
                  className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-lilac text-ui"
                  aria-hidden
                >
                  {row.icon}
                </div>
                <div>
                  <div className="type-eyebrow mb-0.5 tracking-[0.08em] text-muted">
                    {row.label}
                  </div>
                  <div className="text-ui text-charcoal">{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card-xl border border-border-soft bg-white px-7 py-10 shadow-card-lg md:px-10">
          <h3 className="mb-5 font-serif text-accent font-normal text-plum">
            Book an appointment
          </h3>
          <p className="mb-7 text-copy font-light leading-relaxed text-body">
            Online booking will be added soon. For now, please call the practice
            or visit the booking page for updates.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/booking"
              className="w-full rounded-full border-none bg-plum py-4 text-center font-sans text-ui font-semibold tracking-[0.02em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button"
            >
              Go to booking →
            </Link>
            <Link
              href="/contact"
              className="w-full rounded-full border-hairline border-lavender bg-transparent py-4 text-center font-sans text-ui font-semibold text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              View contact details →
            </Link>
          </div>
          <p className="mt-6 text-center text-meta text-muted">
            For urgent medical concerns, please contact your GP or call 000 in an
            emergency.
          </p>
        </div>
      </section>
    </Reveal>
  );
}
