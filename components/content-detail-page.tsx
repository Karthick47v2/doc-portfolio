import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { ContentBlock } from "@/lib/content/services-body";
import { renderContentBlock } from "@/lib/content/render-block";
import { hasPublicImage } from "@/lib/public-images";

type DetailItem = {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  body: ContentBlock[];
};

type ContentDetailPageProps = {
  item: DetailItem;
  backHref: string;
  backLabel: string;
};

export function ContentDetailPage({ item, backHref, backLabel }: ContentDetailPageProps) {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            {item.title}
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            {item.excerpt}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="rounded-full border-none bg-plum px-7 py-3 text-ui font-semibold text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-plum-mid hover:shadow-button-sm"
            >
              Book an appointment
            </Link>
            <Link
              href={backHref}
              className="rounded-full border-hairline border-lavender bg-transparent px-7 py-3 text-ui font-medium text-plum no-underline transition-colors hover:border-purple hover:bg-lilac"
            >
              {backLabel}
            </Link>
          </div>
        </header>

        {hasPublicImage(item.image) && (
          <div className="px-6 md:px-10 lg:px-14">
            <figure className="mx-auto max-w-6xl overflow-hidden rounded-[32px] shadow-card-lg">
              <div className="relative aspect-[21/9]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1152px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/30 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-plum/20 via-transparent to-plum/20" />
              </div>
            </figure>
          </div>
        )}

        <section className="section-page mt-8 md:mt-10" aria-label="Details">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-border-soft bg-white p-7 shadow-card-md md:p-8">
            <div className="space-y-3">
              {item.body.map((b, idx) => (
                <div key={`${item.id}:${idx}`}>{renderContentBlock(b)}</div>
              ))}
            </div>
          </div>
        </section>
      </article>
    </Reveal>
  );
}
