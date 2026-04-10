"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useCallback } from "react";
import { hasPublicImage } from "@/lib/public-images";

type CardItem = {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
};

type CardOptions = {
  hrefBase: string;
  index?: number;
  showIndexForText?: boolean;
};

function ContentCard({ item, hrefBase, index, showIndexForText }: { item: CardItem } & CardOptions) {
  if (hasPublicImage(item.image)) {
    return (
      <Link
        href={`${hrefBase}/${item.id}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-card no-underline shadow-card-sm transition-shadow duration-300 hover:shadow-card"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          {...(index === 0 ? { priority: true, loading: "eager" as const } : {})}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/88 via-plum/22 to-plum/0 transition-all duration-400 group-hover:from-plum/96 group-hover:via-plum/40" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="mb-3 translate-y-3 line-clamp-3 text-copy font-light leading-relaxed text-white/80 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            {item.excerpt}
          </p>
          <div className="font-serif text-accent font-normal leading-snug text-white">
            {item.title}
          </div>
          <div className="mt-3 flex translate-y-2 items-center gap-1.5 text-ui font-semibold text-gold opacity-0 transition-all delay-75 duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            Learn more <ArrowRight size={15} strokeWidth={2.5} />
          </div>
        </div>
        <div className="absolute inset-0 rounded-card ring-1 ring-inset ring-white/0 transition-all duration-300 group-hover:ring-white/15" />
      </Link>
    );
  }

  return (
    <Link
      href={`${hrefBase}/${item.id}`}
      className="group rounded-card border border-border-soft bg-white p-7 no-underline transition-all hover:-translate-y-1 hover:border-lavender hover:shadow-card-md"
    >
      {showIndexForText && typeof index === "number" && (
        <div className="mb-3 font-serif text-figure font-normal text-lilac">
          {(index + 1).toString().padStart(2, "0")}
        </div>
      )}
      <div className="mb-2 font-serif text-accent font-medium text-plum">{item.title}</div>
      <p className="mb-4 text-copy font-light leading-relaxed text-body">{item.excerpt}</p>
      <span className="text-meta font-semibold text-purple transition-colors group-hover:text-plum">
        Learn more
      </span>
    </Link>
  );
}

export function ContentGridCards({
  items,
  hrefBase,
  showIndexForText = false,
}: {
  items: CardItem[];
  hrefBase: string;
  showIndexForText?: boolean;
}) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => (
        <ContentCard
          key={item.id}
          item={item}
          hrefBase={hrefBase}
          index={idx}
          showIndexForText={showIndexForText}
        />
      ))}
    </div>
  );
}

export function LoopCarouselCards({
  items,
  hrefBase,
  id,
  title,
  description,
  showIndexForText = false,
}: {
  items: CardItem[];
  hrefBase: string;
  id?: string;
  title: React.ReactNode;
  description: string;
  showIndexForText?: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const looped = [...items, ...items, ...items];
  const n = items.length;

  const cardWidth = () => {
    const el = scrollRef.current;
    if (!el) return 320;
    const card = el.children[0] as HTMLElement | null;
    return card ? card.offsetWidth + 20 : 320;
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollLeft = cardWidth() * n;
    });
  }, [n]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const section = cardWidth() * n;
    if (el.scrollLeft >= section * 2) el.scrollLeft -= section;
    else if (el.scrollLeft < section) el.scrollLeft += section;
  }, [n]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cw = cardWidth();
    el.scrollBy({ left: dir === "right" ? cw : -cw, behavior: "smooth" });
  };

  return (
    <section id={id} className="section-page scroll-mt-hero-offset bg-blush">
      <div className="mb-12 flex items-end justify-between gap-4">
        <div>
          <h2 className="mb-2.5 font-serif text-section font-normal text-plum">{title}</h2>
          <p className="max-w-2xl text-lead font-light text-body">{description}</p>
        </div>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button onClick={() => scroll("left")} aria-label="Scroll left" className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-plum shadow-card-sm transition-colors hover:border-lavender hover:bg-lilac"><ChevronLeft size={20} /></button>
          <button onClick={() => scroll("right")} aria-label="Scroll right" className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-plum shadow-card-sm transition-colors hover:border-lavender hover:bg-lilac"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {looped.map((item, i) => (
          <div key={`${item.id}-${i}`} className="w-[72vw] flex-none snap-start sm:w-[42%] lg:w-[28%]">
            <ContentCard
              item={item}
              hrefBase={hrefBase}
              index={showIndexForText ? i % n : undefined}
              showIndexForText={showIndexForText}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
