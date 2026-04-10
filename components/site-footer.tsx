import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { FooterYear } from "@/components/footer-year";
import { siteConfig } from "@/lib/site-config";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Procedures", href: "/procedures" },
  { label: "Contact", href: "/contact" },
];

const patientLinks = [
  { label: "Book an Appointment", href: siteConfig.bookingUrl },
  { label: "Your First Visit", href: "/patient-information/first-visit" },
  { label: "Patient Forms", href: "/patient-information/forms" },
  { label: "Referrals & Medicare", href: "/patient-information/referrals-medicare" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-lavender/70">
      <div className="mx-auto max-w-[1440px] px-section-inline md:px-section-inline-md lg:px-section-inline-lg">

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <LogoMark className="brightness-0 invert opacity-90" />
              <span className="font-serif text-ui font-semibold text-white">
                Dr Ganesh
              </span>
            </div>
            <p className="mb-2 text-sm leading-relaxed text-lavender/60">
              Expert, compassionate gynaecological care for every stage of
              womanhood.
            </p>
            <p className="text-meta uppercase tracking-[0.1em] text-lavender/40">
              Specialist Gynaecologist · Hervey Bay
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-lavender/60 transition-colors duration-200 hover:text-lavender"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient info */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              For Patients
            </h4>
            <ul className="space-y-2.5">
              {patientLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-lavender/60 transition-colors duration-200 hover:text-lavender"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-violet" />
                <span className="text-sm leading-relaxed text-lavender/60">
                  {siteConfig.address}
                  <br />
                  {siteConfig.city}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-violet" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-sm text-lavender/60 transition-colors duration-200 hover:text-lavender"
                >
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-lavender/40">
            © <FooterYear /> Dr Sabaratnam Ganeshananthan. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-lavender/40 transition-colors hover:text-lavender/70"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="text-xs text-lavender/40 transition-colors hover:text-lavender/70"
            >
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
