import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Accessibility — Dr Ganesh",
  description: "Accessibility statement for this website.",
};

export default function AccessibilityPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Accessibility</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Our commitment to accessibility
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            We want this website to be usable and understandable for as many
            people as possible.
          </p>
        </header>

        <section className="section-page mt-10 md:mt-14" aria-label="Accessibility statement">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-8 shadow-card-md md:p-10">
            <div className="space-y-8 text-copy font-light leading-relaxed text-body">
              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Accessibility features</div>
                <ul className="m-0 list-none space-y-2 p-0">
                  <li>Responsive layout for mobile, tablet, and desktop</li>
                  <li>Semantic headings and labelled form inputs</li>
                  <li>Keyboard-accessible navigation and interactive components</li>
                  <li>Clear typography and consistent spacing</li>
                </ul>
              </div>

              <div>
                <div className="type-eyebrow mb-2.5 text-gold">Known limitations</div>
                <p>
                  We are continually improving. If you experience any difficulty using the site, please let us know and we will do our best to
                  help.
                </p>
              </div>

              <div className="rounded-2xl border border-border-soft bg-blush p-6">
                <div className="text-meta font-semibold uppercase tracking-[0.08em] text-muted">Need assistance?</div>
                <p className="mt-2">
                  If you need information in a different format or you notice an accessibility issue, please contact us via the{" "}
                  <a href="/contact" className="text-purple underline-offset-2 hover:underline">
                    contact page
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

