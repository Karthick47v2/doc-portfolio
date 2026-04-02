import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Patient Information — Dr Ganesh",
  description:
    "Practical guidance for your first visit, referrals and Medicare, and patient forms.",
};

export default function PatientInformationLandingPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Patient Information</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Practical guidance, before you arrive
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Clear next steps for referrals and Medicare, what to bring to your
            first appointment, and patient forms to help you feel prepared.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Book an appointment →
            </Link>
            <Link
              href="/services"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Explore services →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Patient information sections">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/patient-information/first-visit"
              className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[12px] bg-lilac text-accent">
                <span aria-hidden>🗓️</span>
              </div>
              <div className="mb-2 text-ui font-semibold text-plum">Your first visit</div>
              <p className="text-copy font-light leading-relaxed text-body">
                What to bring, what to expect, and how to feel prepared.
              </p>
              <span className="mt-5 inline-block text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                Read more →
              </span>
            </Link>

            <Link
              href="/patient-information/referrals-medicare"
              className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[12px] bg-lilac text-accent">
                <span aria-hidden>💳</span>
              </div>
              <div className="mb-2 text-ui font-semibold text-plum">Referrals &amp; Medicare</div>
              <p className="text-copy font-light leading-relaxed text-body">
                How referrals work, typical validity periods, and rebates.
              </p>
              <span className="mt-5 inline-block text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                Read more →
              </span>
            </Link>

            <Link
              href="/patient-information/forms"
              className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[12px] bg-lilac text-accent">
                <span aria-hidden>🧾</span>
              </div>
              <div className="mb-2 text-ui font-semibold text-plum">Patient forms</div>
              <p className="text-copy font-light leading-relaxed text-body">
                Download or review forms before your appointment.
              </p>
              <span className="mt-5 inline-block text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                View forms →
              </span>
            </Link>
          </div>
        </section>

        <section className="section-page pt-0" aria-label="RANZCOG resources">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
            <div className="type-eyebrow mb-2.5 text-gold">Resources</div>
            <h2 className="mb-3 font-serif text-accent font-normal text-plum">
              RANZCOG patient information
            </h2>
            <p className="mb-6 max-w-prose text-copy font-light leading-relaxed text-body">
              Trusted fact sheets on gynaecological conditions and procedures
              from Australia&apos;s specialist college.
            </p>
            <a
              href="https://ranzcog.edu.au/womens-health/patient-information-guides/patient-information-pamphlets"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              View RANZCOG resources →
            </a>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

