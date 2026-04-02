"use client";

import Link from "next/link";
import { scrollToSection } from "@/lib/scroll";

export function HeroActions() {
  return (
    <div className="mb-14 flex flex-wrap gap-4">
      <Link
        href="/booking"
        className="rounded-full border-none bg-plum px-8 py-3.5 font-sans text-ui font-medium tracking-[0.02em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button"
      >
        Book an Appointment
      </Link>
      <button
        type="button"
        className="rounded-full border-hairline border-lavender bg-transparent px-8 py-3.5 font-sans text-ui font-medium text-plum transition-all hover:border-purple hover:bg-lilac"
        onClick={() => scrollToSection("about")}
      >
        About Dr Ganesh
      </button>
    </div>
  );
}
