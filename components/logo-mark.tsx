import Image from "next/image";
import { cn } from "@/lib/cn";

/** viewBox 1275×1586 — portrait mark */
const ASPECT = 1275 / 1586;

type LogoMarkProps = {
  className?: string;
  /** `nav`: header mark (tall). `footer`: smaller for dark bar. */
  variant?: "nav" | "footer";
};

const NAV_LOGO_HEIGHT_PX = 72;

export function LogoMark({ className, variant = "nav" }: LogoMarkProps) {
  const height = variant === "nav" ? NAV_LOGO_HEIGHT_PX : 28;
  const width = Math.max(1, Math.round(height * ASPECT));

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
    >
      <Image
        src="/images/logo.svg"
        alt=""
        width={width}
        height={height}
        className="object-contain object-left"
        sizes={`${width}px`}
        priority={variant === "nav"}
        aria-hidden
      />
    </span>
  );
}
