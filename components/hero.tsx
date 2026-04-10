import Image from "next/image";
import { HeroActions } from "@/components/hero-actions";
import { doctorProfile } from "@/lib/content/doctor-profile";
import { hasPublicImage } from "@/lib/public-images";

export function Hero() {
  return (
    <section className="relative grid min-h-screen grid-cols-1 overflow-hidden pt-hero-offset lg:grid-cols-[minmax(0,55%)_minmax(0,45%)]">
      <div className="relative z-[1] flex flex-col justify-center px-8 py-12 md:px-12 lg:px-14 lg:pb-20 lg:pt-20">
        <h1 className="mb-6 font-serif text-hero font-normal text-plum">
          Care for every
          <br />
          <span className="relative inline-block">
            <em className="text-purple">chapter</em>
            <span
              className="absolute bottom-[-4px] left-0 right-0 h-0.5 bg-gradient-to-r from-gold to-transparent"
              aria-hidden
            />
          </span>{" "}
          of your life
        </h1>

        <p className="mb-10 max-w-3xl text-lead font-light text-body">
          {doctorProfile.shortBio}
        </p>

        <HeroActions />

        <div className="mb-8">
          <div className="type-eyebrow mb-3 tracking-[0.08em] text-muted">
            Affiliations & Professional Memberships
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {doctorProfile.heroAffiliations.map((label) => (
              <div
                key={label}
                className="flex h-14 min-w-40 items-center justify-center rounded-xl border border-border-soft bg-white px-4 text-meta font-medium tracking-[0.03em] text-muted"
                aria-label={label}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-8 border-t border-border pt-8 md:gap-12">
          {doctorProfile.heroStats.map((stat) => (
            <div key={stat.value}>
              <div className="font-serif text-figure font-medium text-plum">
                {stat.value}
              </div>
              <div className="mt-1 text-meta tracking-[0.05em] text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 pb-16 pt-8 md:px-8 lg:py-20 lg:pr-8 lg:pl-4">
        <div className="relative w-full max-w-prose-tight">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[40px] rounded-br-[120px] bg-gradient-to-br from-lilac to-lavender shadow-portrait">
            {hasPublicImage("/images/dr-ganesh-profile.png") ? (
              <Image
                src="/images/dr-ganesh-profile.png"
                alt="Dr Ganesh, specialist gynaecologist"
                fill
                priority
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center font-serif text-accent text-plum/70">
                Specialist women&apos;s health care
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
