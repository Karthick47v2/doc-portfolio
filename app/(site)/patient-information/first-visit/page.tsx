import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Your First Visit — Patient Information — Dr Ganesh",
  description: "What to bring, what to expect, and how to prepare for your first appointment.",
};

const BRING = [
  "A valid GP referral letter (required for Medicare rebate)",
  "Medicare card",
  "Private health insurance details (if applicable)",
  "A list of current medications (including doses)",
  "Any relevant imaging or test results",
  "A list of questions or concerns",
];

const EXPECT = [
  "A thorough discussion of your medical history and symptoms",
  "A physical examination only if needed — always with your consent and at your comfort level",
  "A clear explanation of possible causes and what investigations may help",
  "Discussion of treatment options and next steps",
];

export default function FirstVisitPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Patient information</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Your first visit
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            A first appointment is usually a little longer, so you have time to
            explain what&apos;s been happening and ask questions. The goal is
            clarity — not rushed decisions.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Book an appointment →
            </Link>
            <Link
              href="/patient-information"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Back to patient info →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="First visit content">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-3 text-gold">What to bring</div>
              <ul className="m-0 list-none space-y-2 p-0 text-copy font-light leading-relaxed text-body">
                {BRING.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
              <div className="type-eyebrow mb-3 text-gold">What to expect</div>
              <ul className="m-0 list-none space-y-2 p-0 text-copy font-light leading-relaxed text-body">
                {EXPECT.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-border-soft bg-blush p-6">
                <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">
                  Helpful to know
                </div>
                <div className="mt-2 space-y-3 text-copy font-light leading-relaxed text-body">
                  <p>First appointments are typically longer (allow ~30–45 minutes).</p>
                  <p>You are welcome to bring a support person.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

