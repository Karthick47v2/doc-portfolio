import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { getServiceBody, type ContentBlock } from "@/lib/content/services-body";

type Props = {
  params: Promise<{ slug: string }>;
};

function renderBlock(block: ContentBlock) {
  switch (block.type) {
    case "heading": {
      const Tag = block.level === 3 ? "h2" : "h3";
      return (
        <Tag className="mt-6 mb-2.5 font-serif text-accent font-normal text-plum">
          {block.text}
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p className="text-copy font-light leading-relaxed text-body">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="m-0 list-none space-y-2 p-0 text-copy font-light leading-relaxed text-body">
          {block.items.map((x) => (
            <li key={x} className="flex gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden
              />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      );
    case "hr":
      return (
        <hr className="my-10 border-0 border-t border-border-soft" />
      );
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getServiceBody(slug);
  if (!c) return { title: "Service — Dr Ganesh" };
  return {
    title: `${c.title} — Dr Ganesh`,
    description: c.excerpt,
  };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const c = getServiceBody(slug);
  if (!c) notFound();

  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-prose-wide text-center">
          <div className="type-eyebrow mb-3 text-gold">Condition</div>
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            {c.title}
          </h1>
          <p className="mx-auto max-w-prose-mid text-lead font-light leading-relaxed text-body">
            {c.excerpt}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Book an appointment →
            </Link>
            <Link
              href="/services"
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              Back to services →
            </Link>
          </div>
        </header>

        <section className="section-page mt-8 md:mt-10" aria-label="Details">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-7 shadow-card-md md:p-8">
            <div className="space-y-3">
              {c.body.map((b, idx) => (
                <div key={`${c.id}:${idx}`}>{renderBlock(b)}</div>
              ))}
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}

