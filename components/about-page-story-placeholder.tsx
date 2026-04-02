import { cn } from "@/lib/cn";

type Variant = 1 | 2 | 3 | 4;

const variantClass: Record<Variant, string> = {
  1: "from-lilac via-[#f3eefb] to-lavender/35",
  2: "from-blush via-lilac/80 to-[#e5daf5]",
  3: "from-[#f0e8fa] via-blush to-lavender/25",
  4: "from-plum/[0.06] via-lilac to-gold-light/30",
};

/** Soft, on-brand placeholder until real photography is added. */
export function AboutStoryPlaceholder({
  variant,
  label,
  className,
  frameClassName,
}: {
  variant: Variant;
  label: string;
  /** Extra classes on the outer figure (e.g. max height in a split layout). */
  className?: string;
  /** Override inner frame (e.g. embedded in a coloured panel). */
  frameClassName?: string;
}) {
  return (
    <figure
      className={cn("group relative mx-auto w-full max-w-lg lg:max-w-none", className)}
      aria-label={`Placeholder image: ${label}`}
    >
      <div
        className={cn(
          "relative aspect-[5/4] w-full overflow-hidden rounded-[28px] border border-border-soft bg-gradient-to-br shadow-card-sm",
          variantClass[variant],
          frameClassName,
        )}
      >
        {/* Decorative organic shapes — patient-centric, calm */}
        <svg
          className="absolute -right-8 -top-12 h-48 w-48 text-purple/20"
          viewBox="0 0 200 200"
          fill="currentColor"
          aria-hidden
        >
          <circle cx="100" cy="80" r="72" className="opacity-60" />
        </svg>
        <svg
          className="absolute -bottom-6 -left-10 h-40 w-40 text-gold/25"
          viewBox="0 0 200 200"
          fill="currentColor"
          aria-hidden
        >
          <ellipse cx="90" cy="110" rx="88" ry="70" className="opacity-70" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgb(255_255_255/0.5)_0%,transparent_55%)]" />
        <figcaption className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-white/55 px-4 py-3 text-center text-meta leading-snug text-muted shadow-raised backdrop-blur-md">
          <span className="font-medium tracking-[0.02em] text-body/90">{label}</span>
          <span className="mt-1 block text-[0.75rem] uppercase tracking-[0.14em] text-muted/80">
            Photography placeholder
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
