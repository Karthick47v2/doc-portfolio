import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { proceduresBody } from "@/lib/content/procedures-body";

export const metadata: Metadata = {
  title: "Procedures — Dr Ganesh",
  description:
    "Explore procedures performed by Dr Ganesh, including laparoscopic surgery, hysteroscopy, colposcopy, hysterectomy, endometrial ablation, and pelvic floor surgery.",
};

export default function ProceduresPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Procedures</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            What to expect
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Clear, patient-friendly information about common procedures — why
            they&apos;re done, what happens on the day, recovery, and the questions
            worth asking.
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
              Explore conditions →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Procedures list">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {proceduresBody.map((p, idx) => (
              <Link
                key={p.id}
                href={`/procedures/${p.id}`}
                className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
              >
                <div className="mb-3 font-serif text-figure font-normal text-lilac">
                  {(idx + 1).toString().padStart(2, "0")}
                </div>
                <div className="mb-2 text-ui font-semibold text-plum">
                  {p.title}
                </div>
                <p className="text-copy font-light leading-relaxed text-body">
                  {p.excerpt}
                </p>
                <span className="mt-5 inline-block text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </Reveal>
  );
}

