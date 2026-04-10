import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContentGridCards } from "@/components/content-cards";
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
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            What to expect
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            From in-clinic diagnostics to minimally invasive surgery —<br />
            every procedure is explained clearly and performed with precision and care.
          </p>
        </header>

        <section className="section-page pt-0" aria-label="Procedures list">
          <ContentGridCards items={proceduresBody} hrefBase="/procedures" showIndexForText />
        </section>
      </article>
    </Reveal>
  );
}

