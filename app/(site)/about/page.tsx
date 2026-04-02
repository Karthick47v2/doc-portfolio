import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { AboutStoryPlaceholder } from "@/components/about-page-story-placeholder";

export const metadata: Metadata = {
  title: "About Us — Dr Ganesh",
  description:
    "30+ years in specialist gynaecology care. RANZCOG training supervisor; evidence-based, patient-centred care.",
};

const STORY_BLOCKS = [
  {
    variant: 1 as const,
    label: "Experience & compassionate care",
    body: (
      <>
        <p>
          With over 30 years of experience in women&apos;s health, Dr Ganesh
          brings exceptional depth of knowledge and a commitment to
          compassionate, patient-centred care. He is currently working as
          Clinical Director and Senior Staff Specialist in Obstetrics &amp;
          Gynaecology at Hervey Bay &amp; Maryborough Hospitals, Fraser Coast,
          Wide Bay Hospitals and Health Service.
        </p>
      </>
    ),
  },
  {
    variant: 2 as const,
    label: "Teaching & professional standards",
    body: (
      <>
        <p>
          Dr Ganesh is a training supervisor and examiner of the Royal Australian
          and New Zealand College of Obstetricians and Gynaecologists
          (RANZCOG). He holds senior academic appointments as a senior lecturer
          at the Rural Clinical School, University of Queensland, and as a
          senior lecturer at the School of Medicine, Griffith University, Gold
          Coast Campus.
        </p>
      </>
    ),
  },
  {
    variant: 3 as const,
    label: "Research & evidence-based practice",
    body: (
      <>
        <p>
          His research contributions include clinical audits, retrospective
          analyses, peer-reviewed publications, and invited guest lectures —
          reflecting a sustained commitment to advancing women&apos;s health
          through evidence-based practice.
        </p>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        {/* Intro */}
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">About Us</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Dr Sabaratnam Ganeshananthan
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            Specialist Gynaecologist — care that listens, explains, and respects
            your choices.
          </p>
        </header>

        {/* Alternating story blocks */}
        <div className="mt-6 flex flex-col gap-20 md:gap-24 lg:gap-28">
          {STORY_BLOCKS.map((block, i) => {
            const imageOnLeft = i % 2 === 0;
            return (
              <section
                key={block.variant}
                aria-labelledby={`about-block-${i}-heading`}
                className="section-page"
              >
                <div
                  className={`mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 ${
                    imageOnLeft ? "" : ""
                  }`}
                >
                  <div
                    className={
                      imageOnLeft
                        ? "lg:col-start-1 lg:row-start-1"
                        : "lg:col-start-2 lg:row-start-1"
                    }
                  >
                    <AboutStoryPlaceholder variant={block.variant} label={block.label} />
                  </div>
                  <div
                    className={
                      imageOnLeft
                        ? "lg:col-start-2"
                        : "lg:col-start-1 lg:row-start-1"
                    }
                  >
                    <h2
                      id={`about-block-${i}-heading`}
                      className="sr-only"
                    >
                      {block.label}
                    </h2>
                    <div className="space-y-4 text-copy font-light leading-relaxed text-body">
                      {block.body}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="section-page mt-10 md:mt-14" aria-labelledby="about-care-heading">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white/70 p-8 shadow-card-md backdrop-blur md:p-12">
            <h2
              id="about-care-heading"
              className="mb-4 font-serif text-accent font-normal text-plum"
            >
              Calm, thorough, and genuinely patient-centred
            </h2>
            <div className="space-y-4 text-copy font-light leading-relaxed text-body">
              <p>
                Many gynaecological problems are sensitive and can impact daily
                life in ways that are hard to explain. Dr Ganesh&apos;s approach is
                built around creating a respectful, judgement-free space where
                you can talk openly and feel heard.
              </p>
              <p>
                Many women feel too embarrassed to talk to their doctor about
                gynaecological concerns — or they simply don&apos;t realise that
                effective treatments are readily available. You deserve care that
                is practical, respectful, and focused on helping you feel better.
              </p>
              <p>
                Care is always based on careful assessment and clear
                explanations. When there are options, you&apos;ll understand the
                benefits, risks, and likely outcomes — so decisions feel
                informed, not rushed.
              </p>
            </div>
          </div>
        </section>

        {/* Featured surgical approach — full emphasis */}
        <section className="section-page mt-8 md:mt-12" aria-labelledby="about-surgery-heading">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 overflow-hidden rounded-[32px] border border-border-soft bg-gradient-to-br from-plum/[0.04] via-lilac/50 to-blush shadow-card-md lg:grid-cols-[1fr_minmax(0,1.1fr)] lg:gap-0">
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <div className="type-eyebrow mb-3 text-gold">Clinical approach</div>
              <h2
                id="about-surgery-heading"
                className="mb-4 font-serif text-accent font-normal text-plum"
              >
                Minimally invasive care, when surgery is needed
              </h2>
              <p className="text-copy font-light leading-relaxed text-body">
                Where surgical treatment is indicated, Dr Ganesh has a strong
                preference for minimally invasive (keyhole) approaches. He holds
                advanced laparoscopic surgical accreditation at{" "}
                <strong className="font-medium text-plum">AGES Level 5</strong>{" "}
                — one of the highest levels of laparoscopic surgical training.
              </p>
            </div>
            <div className="relative flex items-stretch border-t border-border-soft bg-gradient-to-br from-lilac/90 to-lavender/40 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <AboutStoryPlaceholder
                variant={4}
                label="Advanced laparoscopic surgery"
                className="max-w-none flex min-h-0 w-full items-center"
                frameClassName="aspect-auto min-h-[260px] max-h-[min(420px,50vh)] shadow-card-sm"
              />
            </div>
          </div>
        </section>

      </article>
    </Reveal>
  );
}
