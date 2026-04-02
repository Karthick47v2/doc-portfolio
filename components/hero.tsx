import Image from "next/image";
import { HeroActions } from "@/components/hero-actions";

export function Hero() {
  return (
    <section className="relative grid min-h-screen grid-cols-1 overflow-hidden pt-hero-offset lg:grid-cols-[minmax(0,55%)_minmax(0,45%)]">
      <div className="relative z-[1] flex flex-col justify-center px-8 py-12 md:px-12 lg:px-14 lg:pb-20 lg:pt-20">
        <h1 className="mb-6 font-serif text-hero font-normal text-plum">
          Expert care,
          <br />
          <span className="text-purple">for every</span>
          <br />
          <span className="relative inline-block">
            <em className="text-purple">woman&apos;s</em>
            <span
              className="absolute bottom-[-4px] left-0 right-0 h-0.5 bg-gradient-to-r from-gold to-transparent"
              aria-hidden
            />
          </span>{" "}
          journey
        </h1>

        <p className="mb-10 max-w-prose-tight text-lead font-light text-body">
          Dr Ganeshananthan (Dr Ganesh) is a specialist gynaecologist with over
          30 years of experience. He provides compassionate, evidence-based care
          so you feel genuinely heard — not just treated.
        </p>

        <HeroActions />

        <div className="flex flex-wrap gap-8 border-t border-border pt-8 md:gap-12">
          <div>
            <div className="font-serif text-figure font-medium text-plum">
              30+
            </div>
            <div className="mt-1 text-meta tracking-[0.05em] text-muted">
              Years experience
            </div>
          </div>
          <div>
            <div className="font-serif text-figure font-medium text-plum">
              FRANZCOG
            </div>
            <div className="mt-1 text-meta tracking-[0.05em] text-muted">
              RANZCOG Fellow
            </div>
          </div>
          <div>
            <div className="font-serif text-figure font-medium text-plum">
              Logan
            </div>
            <div className="mt-1 text-meta tracking-[0.05em] text-muted">
              Hospital Specialist
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 pb-16 pt-8 md:px-8 lg:py-20 lg:pr-8 lg:pl-4">
        <div className="relative w-full max-w-prose-tight">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[40px] rounded-br-[120px] bg-gradient-to-br from-lilac to-lavender shadow-portrait">
            <Image
              src="/images/dr-ganesh-profile.png"
              alt="Dr Ganesh, specialist gynaecologist"
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
