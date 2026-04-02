import { FooterYear } from "@/components/footer-year";
import { LogoMark } from "@/components/logo-mark";

export function SiteFooter() {
  return (
    <footer className="section-page-band flex flex-wrap items-center justify-between gap-8 bg-white">
      <div className="flex items-center gap-3">
        <LogoMark className="opacity-90" />
        <div>
          <div className="font-serif text-ui text-plum/80">
            Dr Ganesh
          </div>
          <div className="mt-1 text-meta uppercase tracking-[0.12em] text-muted">
            Specialist Gynaecologist · Brisbane
          </div>
        </div>
      </div>
      <nav className="flex flex-wrap gap-8 max-sm:w-full" aria-label="Footer">
        <a
          href="/privacy"
          className="text-meta text-muted no-underline transition-colors hover:text-plum"
        >
          Privacy Policy
        </a>
        <a
          href="/accessibility"
          className="text-meta text-muted no-underline transition-colors hover:text-plum"
        >
          Accessibility
        </a>
        <a
          href="/contact"
          className="text-meta text-muted no-underline transition-colors hover:text-plum"
        >
          Contact
        </a>
      </nav>
      <p className="w-full basis-full border-t border-border-soft pt-6 text-meta leading-relaxed text-muted">
        © <FooterYear /> Dr Sabaratnam Ganeshananthan. All rights reserved.
      </p>
    </footer>
  );
}
