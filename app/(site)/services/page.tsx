import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContentGridCards } from "@/components/content-cards";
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
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Conditions we treat
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            Expert diagnosis and management across the full spectrum of gynaecological conditions —<br />
            from hormonal health to complex surgical needs.
          </p>
        </header>

        <section className="section-page pt-0" aria-label="Conditions list">
          <ContentGridCards items={servicesBody} hrefBase="/services" />
        </section>
      </article>
    </Reveal>
  );
}
