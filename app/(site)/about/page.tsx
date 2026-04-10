import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { GraduationCap, Award, Heart, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { doctorProfile } from "@/lib/content/doctor-profile";
import { hasPublicImage } from "@/lib/public-images";

export const metadata: Metadata = {
  title: "About Us — Dr Ganesh",
  description:
    "30+ years in specialist gynaecology care. RANZCOG training supervisor; evidence-based, patient-centred care.",
};

type Qualification = {
  abbr: string;
  full: string;
  logo?: string;
  Icon?: LucideIcon;
};

const qualifications: Qualification[] = [
  {
    abbr: "MBBS",
    full: "Bachelor of Medicine and Bachelor of Surgery",
    Icon: GraduationCap,
  },
  {
    abbr: "FRANZCOG",
    full: "Fellow of the Royal Australian and New Zealand College of Obstetricians and Gynaecologists",
    logo: "/images/ranzcog-shield.svg",
  },
  {
    abbr: "AGES Level 5",
    full: "Advanced Laparoscopic Surgery",
    Icon: Award,
  },
  {
    abbr: "Clinical Director",
    full: `Obstetrics & Gynaecology — ${doctorProfile.practiceScope}`,
    Icon: Stethoscope,
  },
  {
    abbr: "Training Supervisor & Examiner",
    full: "Royal Australian and New Zealand College of Obstetricians and Gynaecologists (RANZCOG)",
    logo: "/images/ranzcog-shield.svg",
  },
];

const values = [
  {
    icon: Heart,
    title: "Compassionate Listening",
    description:
      "Every appointment begins with listening — really listening. Your experience, concerns, and goals shape everything that follows.",
  },
  {
    icon: Award,
    title: "Clinical Excellence",
    description:
      "More than 30 years of specialist training and practice ensures you receive care grounded in the very latest evidence.",
  },
  {
    icon: GraduationCap,
    title: "Patient Empowerment",
    description:
      "You deserve to understand your body and your options. We take the time to explain everything clearly and honestly.",
  },
];

export default function AboutPage() {
  return (
    <Reveal>
      <article className="scroll-mt-hero-offset bg-gradient-to-b from-blush via-white to-blush/50 pt-hero-offset pb-24">

        {/* Page hero */}
        <header className="section-page mx-auto max-w-4xl text-center">
          <h1 className="mb-4 font-serif text-section font-normal text-plum">
            Meet Dr. Sabaratnam{" "}
            <em className="text-purple">Ganeshananthan</em>
          </h1>
          <p className="text-lead font-light leading-relaxed text-body">
            Specialist Gynaecologist with over 30 years of experience — known
            warmly to his patients as <strong className="font-medium text-charcoal">Dr. Ganesh</strong>.
          </p>
        </header>

        {/* Bio section */}
        <section
          className="section-page pt-0"
          aria-labelledby="about-bio-heading"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-16 lg:grid-cols-2">
            {/* Photo */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div
                className="absolute -left-5 -top-5 h-20 w-20 rounded-full border-[1.5px] border-dashed border-lavender opacity-50 max-sm:hidden"
                aria-hidden
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] rounded-br-[80px] bg-gradient-to-br from-lilac to-lavender shadow-portrait-md">
                {hasPublicImage("/images/dr-ganesh-profile.png") ? (
                  <Image
                    src="/images/dr-ganesh-profile.png"
                    alt="Dr Ganesh in consultation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-6 text-center font-serif text-accent text-plum/70">
                    Dr Ganesh
                  </div>
                )}
              </div>
            </div>

            {/* Text */}
            <div className="pt-4">
              <h2
                id="about-bio-heading"
                className="mb-5 font-serif text-accent font-normal text-plum"
              >
                30+ Years Dedicated to Women&apos;s Health
              </h2>
              <div className="space-y-4 text-copy font-light leading-relaxed text-body">
                {doctorProfile.longBioParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  Gynaecological problems can lead to significant distress, pain, and impact on
                  quality of life and relationships. His practice is built on making every patient
                  feel heard, respected, and confident in their care — offering thorough assessment
                  and comprehensive management of the full range of gynaecological conditions. Where
                  surgical treatment is indicated, he has a strong preference for a{" "}
                  <strong className="font-medium text-charcoal">
                    minimally invasive (keyhole) approach
                  </strong>{" "}
                  where possible.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Qualifications & Credentials strip */}
        <section className="section-page bg-white pt-0" aria-labelledby="about-credentials-heading">
          <div className="mx-auto max-w-7xl">
            <h2
              id="about-credentials-heading"
              className="mb-8 text-center font-serif text-accent font-normal text-plum"
            >
              Qualifications &amp; Credentials
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {qualifications.map(({ abbr, full, logo, Icon }) => (
                <li
                  key={abbr}
                  className="flex flex-col items-center rounded-[20px] border border-border-soft bg-white px-5 py-7 text-center shadow-card-sm"
                >
                  {/* Logo / icon area — fixed height so all cards align */}
                  <div className="mb-5 flex h-20 w-20 items-center justify-center">
                    {logo ? (
                      <Image
                        src={logo}
                        alt=""
                        width={80}
                        height={80}
                        className="object-contain"
                        aria-hidden
                      />
                    ) : Icon ? (
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-lilac">
                        <Icon size={36} className="text-purple" aria-hidden />
                      </div>
                    ) : null}
                  </div>
                  <span className="mb-1.5 font-serif text-[1rem] font-medium leading-snug text-plum">
                    {abbr}
                  </span>
                  <span className="text-meta font-light leading-snug text-muted">{full}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Care Philosophy */}
        <section
          className="section-page bg-blush"
          aria-labelledby="about-philosophy-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-xl text-center">
              <h2
                id="about-philosophy-heading"
                className="font-serif text-section font-normal text-plum"
              >
                Dr. Ganesh&apos;s{" "}
                <em className="text-purple">Care Philosophy</em>
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {values.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-[20px] border border-border-soft bg-white p-7 shadow-card-sm"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-lilac">
                    <Icon size={22} className="text-purple" aria-hidden />
                  </div>
                  <h3 className="mb-2 font-serif text-accent font-normal text-plum">{title}</h3>
                  <p className="text-copy font-light leading-relaxed text-body">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </article>
    </Reveal>
  );
}
