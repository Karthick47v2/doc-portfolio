import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";

export function CtaBanner() {
  return (
    <section className="bg-cta-gradient relative overflow-hidden py-24 px-section-inline md:px-section-inline-md lg:px-section-inline-lg">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 left-10 h-64 w-64 rounded-full bg-lavender/10 blur-3xl" />

      {/* Watermark */}
      <div
        className="pointer-events-none absolute bottom-[-20px] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif font-normal italic text-white/5"
        style={{ fontSize: "clamp(80px, 15vw, 200px)" }}
        aria-hidden="true"
      >
        Dr Ganesh
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="mb-6 font-serif text-hero font-normal leading-[1.1] text-white">
            Ready to Feel in Control of{" "}
            <em className="text-lavender">Your Health?</em>
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lead font-light leading-relaxed text-white/75">
            Join thousands of women who trust Dr Ganesh for expert,
            compassionate gynaecological care. Your journey to better health
            starts with a single appointment.
          </p>
          <Link
            href={siteConfig.bookingUrl}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-sans text-ui font-semibold text-plum transition-all duration-200 hover:bg-lilac hover:shadow-2xl"
          >
            Book an appointment
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
