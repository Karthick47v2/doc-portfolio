"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/procedures", label: "Procedures" },
  { href: "/patient-information", label: "Patient Info" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const btnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    }
  }, [open]);

  const handleBookAppointment = () => {
    closeMenu();
    router.push("/booking");
  };

  const linkClass = (href: string, mobile?: boolean) =>
    cn(
      mobile ? "text-accent block text-body" : "text-ui font-normal tracking-[0.02em] transition-colors",
      pathname === href
        ? "text-plum font-medium"
        : "text-body hover:text-plum-mid",
    );

  return (
    <>
      <nav
        id="nav"
        className={cn(
          "fixed left-0 right-0 top-0 z-[200] flex items-center justify-between gap-6 border-b border-border bg-blush/88 px-10 py-8 backdrop-blur-xl transition-all duration-[400ms] md:px-20 lg:gap-8 lg:px-28",
          scrolled && "shadow-nav-scrolled",
        )}
      >
        <Link
          href="/"
          className="flex min-w-0 items-center gap-nav-link no-underline"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <LogoMark />
          <div className="min-w-0">
            <div className="font-serif text-accent font-medium tracking-[0.01em] text-plum">
              Dr Ganesh
            </div>
            <div className="mt-1 hidden text-meta uppercase leading-tight tracking-[0.13em] text-muted sm:block sm:text-copy">
              Specialist Gynaecologist
            </div>
          </div>
        </Link>

        <ul className="hidden list-none items-center gap-18 lg:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass(href)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            className="hidden rounded-full border-none bg-plum px-10 py-5 font-sans text-ui font-medium tracking-[0.03em] text-white transition-all hover:bg-plum-mid hover:shadow-button-sm sm:inline-block"
            onClick={handleBookAppointment}
          >
            Book Appointment
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            ref={btnRef}
            className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-border lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <span
              className={cn(
                "absolute h-1 w-10 bg-plum transition-transform duration-200",
                open ? "translate-y-0 rotate-45" : "-translate-y-3",
              )}
            />
            <span
              className={cn(
                "absolute h-1 w-10 bg-plum transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute h-1 w-10 bg-plum transition-transform duration-200",
                open ? "translate-y-0 -rotate-45" : "translate-y-3",
              )}
            />
          </button>
        </div>
      </nav>

      <div
        id={menuId}
        className="fixed inset-x-0 top-site-header z-[199] border-b border-border bg-blush/95 px-10 py-10 backdrop-blur-xl lg:hidden"
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <ul className="flex flex-col gap-8">
          {NAV_LINKS.map(({ href, label }, i) => (
            <li key={href}>
              <Link
                ref={i === 0 ? firstLinkRef : undefined}
                href={href}
                className={linkClass(href, true)}
                onClick={closeMenu}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <button
              type="button"
              className="w-full rounded-full bg-plum py-6 text-accent font-medium text-white"
              onClick={handleBookAppointment}
            >
              Book Appointment
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}
