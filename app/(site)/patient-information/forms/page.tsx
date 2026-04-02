import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Patient Forms — Patient Information — Dr Ganesh",
  description: "Patient forms and downloads to help you prepare for your appointment.",
};

type FormCard = {
  title: string;
  desc: string;
  href?: string;
};

const FORMS: FormCard[] = [
  {
    title: "New patient registration form",
    desc: "Basic details to help us prepare for your first appointment.",
  },
  {
    title: "Patient consent form",
    desc: "Consent and privacy acknowledgement relating to your care and correspondence.",
  },
];

export default function PatientFormsPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Patient information</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Patient forms
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Forms will be available here shortly. If you prefer, you can also
            arrive a little earlier and complete paperwork at reception.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/patient-information/first-visit"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              See what to bring →
            </Link>
            <Link
              href="/patient-information"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Back to patient info →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Forms list">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2">
            {FORMS.map((f) => (
              <div
                key={f.title}
                className="rounded-card border border-border-soft bg-white p-7 shadow-card-sm"
              >
                <div className="mb-2 text-ui font-semibold text-plum">
                  {f.title}
                </div>
                <p className="text-copy font-light leading-relaxed text-body">
                  {f.desc}
                </p>
                {f.href ? (
                  <a
                    href={f.href}
                    className="mt-5 inline-block text-meta font-semibold text-purple underline-offset-2 hover:underline"
                  >
                    Download →
                  </a>
                ) : (
                  <div className="mt-5 text-meta font-medium text-muted">
                    Download coming soon
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </article>
    </Reveal>
  );
}

