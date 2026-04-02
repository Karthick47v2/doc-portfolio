import { Reveal } from "@/components/reveal";
import Link from "next/link";
import { proceduresBody } from "@/lib/content/procedures-body";

export function Procedures() {
  return (
    <Reveal>
      <section className="section-page bg-blush">
        <div className="type-eyebrow mb-2.5 text-gold">Procedures</div>
        <h2 className="mb-2.5 font-serif text-section font-normal text-plum">
          What Dr Ganesh <em className="text-purple">performs</em>
        </h2>
        <p className="mb-12 max-w-prose text-lead font-light text-body">
          Minimally invasive and surgical procedures, performed with precision
          and care.
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {proceduresBody.map((p, idx) => (
            <Link
              key={p.id}
              href={`/procedures/${p.id}`}
              className="rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
            >
              <div className="mb-3 font-serif text-figure font-normal text-lilac">
                {(idx + 1).toString().padStart(2, "0")}
              </div>
              <div className="mb-2 text-ui font-semibold text-plum">
                {p.title}
              </div>
              <p className="text-copy text-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
