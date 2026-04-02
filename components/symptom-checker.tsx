"use client";

import { useState } from "react";
import { symptoms } from "@/lib/content/symptoms";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";
import Link from "next/link";

function ClockIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      className="mx-auto mb-4 block opacity-20"
      aria-hidden
    >
      <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="1.2" />
      <path
        d="M20 12v9l5 5"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SymptomChecker() {
  const [selected, setSelected] = useState<number | null>(null);

  const s = selected !== null ? symptoms[selected] : null;

  return (
    <Reveal>
      <section
        id="symptoms"
        className="section-page scroll-mt-hero-offset relative overflow-hidden bg-gradient-to-br from-plum to-plum-deep"
      >
        <div
          className="pointer-events-none absolute -right-[150px] -top-[200px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(157,110,196,0.15)_0%,transparent_65%)]"
          aria-hidden
        />

        <div className="relative z-[1]">
          <div className="type-eyebrow mb-2.5 text-lavender">
            Not sure where to start?
          </div>
          <h2 className="mb-2.5 font-serif text-section font-normal text-white">
            What are you experiencing?
          </h2>
          <p className="mb-12 max-w-prose-mid text-lead font-light text-white/55">
            Select what you&apos;re feeling. We&apos;ll explain what it might
            mean and what Dr Ganesh can do to help.
          </p>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-2.5" role="listbox" aria-label="Symptoms">
              {symptoms.map((sym, i) => (
                <button
                  key={sym.label}
                  type="button"
                  role="option"
                  aria-selected={selected === i}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3.5 text-left text-ui text-white/80 transition-all hover:translate-x-1.5 hover:border-lavender hover:bg-white/[0.13] hover:text-white",
                    selected === i &&
                      "translate-x-1.5 border-gold bg-white/[0.13] text-white",
                  )}
                  onClick={() => setSelected(i)}
                >
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full bg-lavender transition-colors",
                      selected === i && "bg-gold",
                    )}
                    aria-hidden
                  />
                  {sym.label}
                </button>
              ))}
            </div>

            <div className="flex min-h-symptom-panel flex-col justify-center rounded-3xl border border-white/10 bg-white/[0.06] px-8 py-8 md:px-10">
              {s == null ? (
                <div className="text-center text-copy text-white/25">
                  <ClockIcon />
                  <p>
                    <span className="hidden md:inline">
                      Select a symptom on the left
                      <br />
                      to see what it might mean.
                    </span>
                    <span className="md:hidden">
                      Select a symptom above to see what it might mean.
                    </span>
                  </p>
                </div>
              ) : (
                <div className="animate-fade-up">
                  <span className="type-eyebrow mb-4 inline-block rounded-full bg-gold/20 px-3.5 py-1.5 tracking-[0.12em] text-gold">
                    {s.tag}
                  </span>
                  <h3 className="mb-3 font-serif text-accent font-normal text-white">
                    {s.title}
                  </h3>
                  <p className="mb-5 text-copy text-white/65">
                    {s.body}
                  </p>
                  <Link
                    href="/booking"
                    className="inline-block rounded-full border-none bg-white px-6 py-2.5 font-sans text-ui font-semibold text-plum no-underline transition-colors hover:bg-gold-light"
                  >
                    Book an appointment →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
