import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { hasPublicImage } from "@/lib/public-images";

export const metadata: Metadata = {
  title: "Patient Information — Dr Ganesh",
  description:
    "Practical guidance for your first visit, referrals and Medicare, and patient forms.",
};

export default function PatientInformationLandingPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Practical guidance, before you arrive
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            Clear next steps for referrals and Medicare, what to bring to your
            first appointment, and patient forms to help you feel prepared.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Book an appointment
            </Link>
            <Link
              href="/services"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Explore services
            </Link>
          </div>
        </header>

        <section className="section-page pt-0" aria-label="Patient information sections">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: "/patient-information/first-visit",
                image: "/images/conditions/first-visit.jpg",
                title: "Your first visit",
                excerpt: "What to bring, what to expect, and how to feel prepared.",
              },
              {
                href: "/patient-information/referrals-medicare",
                image: "/images/conditions/medicare.jpg",
                title: "Referrals & Medicare",
                excerpt: "How referrals work, typical validity periods, and rebates.",
              },
              {
                href: "/patient-information/forms",
                image: "/images/conditions/patient-forms.jpg",
                title: "Patient forms",
                excerpt: "Download or review forms before your appointment.",
              },
            ].map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
              >
                {hasPublicImage(card.image) && (
                  <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      {...(i === 0 ? { priority: true } : {})}
                    />
                  </div>
                )}
                <div className="mb-2 font-serif text-accent font-medium text-plum">
                  {card.title}
                </div>
                <p className="mb-4 text-copy font-light leading-relaxed text-body">{card.excerpt}</p>
                <div className="inline-flex items-center gap-1.5 text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                  Learn more <ArrowRight size={14} strokeWidth={2.5} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section-page-band" aria-label="RANZCOG resources">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-8 overflow-hidden rounded-[24px] border border-border-soft bg-white shadow-card-sm sm:flex-row sm:items-stretch sm:gap-0">

              {/* Left — logo panel */}
              <div className="flex shrink-0 items-center justify-center bg-gradient-to-br from-lilac/60 to-blush px-10 py-8 sm:w-64 sm:py-10">
                <Image
                  src="/images/ranzcog-shield.svg"
                  alt="RANZCOG — Excellence in Women's Health"
                  width={120}
                  height={120}
                  className="h-auto w-[84px] object-contain"
                />
              </div>

              {/* Divider */}
              <div className="hidden w-px self-stretch bg-border-soft sm:block" aria-hidden />

              {/* Right — description + CTA */}
              <div className="flex flex-1 flex-col justify-center gap-4 px-8 py-8 sm:py-10">
                <div>
                  <div className="type-eyebrow mb-1.5 text-gold">Trusted patient resources</div>
                  <p className="text-copy font-light leading-relaxed text-body">
                    Free, evidence-based fact sheets on gynaecological conditions and
                    procedures — published by Australia&apos;s specialist college for
                    obstetrics and gynaecology.
                  </p>
                </div>
                <a
                  href="https://ranzcog.edu.au/womens-health/patient-information-guides/patient-information-pamphlets"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border-none bg-plum px-6 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
                >
                  Browse fact sheets <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </div>

            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

