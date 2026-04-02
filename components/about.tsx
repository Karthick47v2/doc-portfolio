import Image from "next/image";
import { Reveal } from "@/components/reveal";
function CredTick() {
  return (
    <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-lilac">
      <svg viewBox="0 0 11 11" fill="none" className="h-[11px] w-[11px] text-purple" aria-hidden>
        <path
          d="M2 5.5l2.5 2.5 4.5-5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const CREDENTIALS = [
  "FRANZCOG",
  "RANZCOG Examiner & Training Supervisor",
  "Staff Specialist, Logan Hospital",
  "Senior Lecturer (UQ) · Senior Lecturer (Griffith University)",
  "30+ years’ experience",
];

export function About() {
  return (
    <Reveal>
      <section
        id="about"
        className="section-page scroll-mt-hero-offset bg-white"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div
              className="absolute -left-5 -top-5 h-20 w-20 rounded-full border-[1.5px] border-dashed border-lavender opacity-50 max-sm:hidden"
              aria-hidden
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] rounded-br-[80px] bg-gradient-to-br from-lilac to-lavender shadow-portrait-md">
              <Image
                src="/images/dr-ganesh-profile.png"
                alt="Dr Ganesh in consultation"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 z-10 min-w-45 rounded-[18px] bg-plum px-5 py-4 shadow-plum-badge max-sm:right-0">
              <div className="font-serif text-figure font-medium text-gold">
                30+
              </div>
              <div className="mt-1 text-meta tracking-[0.03em] text-white/60">
                Years of specialist experience
              </div>
            </div>
          </div>

          <div>
            <div className="type-eyebrow mb-2.5 text-gold">About Dr Ganesh</div>
            <h2 className="mb-3 font-serif text-section font-normal text-plum">
              Experienced care,
              <br />
              <em className="text-purple">genuine compassion</em>
            </h2>
            <p className="mb-4 text-lead font-light text-body">
              Dr Sabaratnam Ganeshananthan — warmly known as Dr Ganesh — is a
              Specialist Gynaecologist with over 30 years of experience in
              women&apos;s health. He currently serves as a Staff Specialist at
              Logan Hospital, part of the Metro South Health Service Network.
            </p>
            <p className="mb-4 text-copy font-light text-body">
              Dr Ganesh is a Fellow of the Royal Australian and New Zealand
              College of Obstetricians and Gynaecologists (FRANZCOG) and serves
              as both an examiner and a training supervisor.
            </p>
            <p className="mb-6 text-copy font-light text-body">
              Gynaecological problems can lead to significant distress, pain, and
              impact quality of life and relationships. Many women feel too
              embarrassed to talk to their doctor about these concerns — or are
              not aware that effective remedies are readily available. Dr Ganesh
              provides thorough assessment and comprehensive management of common
              gynaecological conditions.
            </p>
            <ul className="mb-8 flex flex-col gap-2.5">
              {CREDENTIALS.map((line) => (
                <li key={line} className="flex items-center gap-2.5 text-copy text-charcoal">
                  <CredTick />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
