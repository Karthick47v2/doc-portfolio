import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { servicesBody } from "@/lib/content/services-body";

export const metadata: Metadata = {
  title: "Services — Dr Ganesh",
  description:
    "Explore conditions treated by Dr Ganesh, specialist gynaecologist — from endometriosis and fibroids to menopause care and colposcopy.",
};

export default function ServicesPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Services</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Conditions we treat
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Patient-friendly guidance on common gynaecological conditions — what
            they mean, what can help, and when it&apos;s worth seeking specialist
            care.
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
              Patient information →
            </Link>
          </div>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Conditions list">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesBody.map((c) => (
              <Link
                key={c.id}
                href={`/services/${c.id}`}
                className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
              >
                <div className="mb-2 font-serif text-accent font-medium text-plum">
                  {c.title}
                </div>
                <p className="mb-4 text-copy font-light leading-relaxed text-body">
                  {c.excerpt}
                </p>
                <span className="text-meta font-semibold text-purple transition-colors group-hover:text-plum">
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
