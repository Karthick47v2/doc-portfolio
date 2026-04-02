import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Referrals & Medicare — Patient Information — Dr Ganesh",
  description: "How referrals work, typical validity periods, and Medicare rebates.",
};

const POINTS = [
  "A valid GP referral is required to see a specialist and receive a Medicare rebate.",
  "GP referrals are typically valid for 12 months. Referrals from another specialist are often valid for 3 months.",
  "If your referral has expired, please ask your GP for a new referral before your appointment.",
  "Medicare rebates may apply to consultations when you have a valid referral.",
  "Private health insurance may contribute to hospital or surgical costs — check with your fund.",
];

export default function ReferralsMedicarePage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Patient information</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Referrals &amp; Medicare
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Simple guidance on what you need for a specialist appointment and
            how Medicare rebates typically apply.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/patient-information/first-visit"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Prepare for your visit →
            </Link>
            <Link
              href="/patient-information"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Back to patient info →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Referrals and Medicare details">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
            <div className="type-eyebrow mb-3 text-gold">Key points</div>
            <ul className="m-0 list-none space-y-3 p-0 text-copy font-light leading-relaxed text-body">
              {POINTS.map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  <span>{x}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-border-soft bg-blush p-6">
              <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                Important note
              </div>
              <p className="mt-2 text-copy font-light leading-relaxed text-body">
                This page provides general information only. Medicare and private
                health insurance arrangements can vary. If you&apos;re unsure, we
                can guide you on what to ask your GP or health fund.
              </p>
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

