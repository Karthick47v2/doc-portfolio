"use client";

import { Reveal } from "@/components/reveal";
import Link from "next/link";
import { servicesBody } from "@/lib/content/services-body";

export function ConditionsSection() {
  return (
    <Reveal>
      <section
        id="conditions"
        className="section-page scroll-mt-hero-offset bg-blush"
      >
        <div className="type-eyebrow mb-2.5 text-gold">Conditions We Treat</div>
        <h2 className="mb-2.5 font-serif text-section font-normal text-plum">
          Find your <em className="text-purple">condition</em>
        </h2>
        <p className="mb-12 max-w-prose text-lead font-light text-body">
          Plain-language guides to the most common gynaecological conditions,
          written for patients — not textbooks.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesBody.map((c) => (
            <Link
              key={c.id}
              href={`/services/${c.id}`}
              className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
            >
              <div className="mb-2 font-serif text-accent font-medium text-plum">
                {c.title}
              </div>
              <p className="mb-4 text-copy font-light leading-relaxed text-body">
                {c.excerpt}
              </p>
              <span className="text-meta font-semibold text-purple transition-colors group-hover:text-plum">
                Learn more →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
          >
            Explore all services →
          </Link>
        </div>
      </section>
    </Reveal>
  );
}
