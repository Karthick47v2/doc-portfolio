import { Reveal } from "@/components/reveal";

const STAGES = [
  {
    icon: "🌱",
    name: "Adolescence",
    age: "Ages 12 – 18",
    desc: "Period problems, puberty concerns, and early gynaecological care in a safe, sensitive environment.",
  },
  {
    icon: "🌸",
    name: "Reproductive Years",
    age: "Ages 18 – 40",
    desc: "Contraception, PCOS, endometriosis, fibroids, fertility investigations, and menstrual health.",
  },
  {
    icon: "🍂",
    name: "Perimenopause",
    age: "Ages 40 – 52",
    desc: "Hormonal changes, irregular periods, pelvic floor health, and preparing for the next transition.",
  },
  {
    icon: "🌿",
    name: "Menopause & Beyond",
    age: "Ages 52 +",
    desc: "Menopause management, HRT, osteoporosis, ongoing cancer screening, and long-term wellbeing.",
  },
];

export function LifeStages() {
  return (
    <Reveal>
      <section
        id="stages"
        className="section-page scroll-mt-hero-offset bg-white"
      >
        <div className="type-eyebrow mb-2.5 text-gold">Your Journey</div>
        <h2 className="mb-2.5 font-serif text-section font-normal text-plum">
          Care for every <em className="text-purple">chapter</em> of
          life
        </h2>
        <p className="mb-12 max-w-prose text-lead font-light text-body">
          Women&apos;s health needs evolve throughout life. Dr Ganesh provides
          expert, individualised care at every stage — from adolescence through
          to menopause and beyond.
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s) => (
            <div
              key={s.name}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border-soft bg-blush p-8 pb-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-life-card"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-plum to-purple opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-[1]">
                <div className="mb-5 flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-lilac text-accent transition-colors duration-300 group-hover:bg-white/15">
                  <span aria-hidden>{s.icon}</span>
                </div>
                <div className="font-serif text-accent font-medium text-plum transition-colors duration-300 group-hover:text-white">
                  {s.name}
                </div>
                <div className="my-1.5 text-meta font-semibold uppercase tracking-[0.06em] text-gold transition-colors duration-300 group-hover:text-white/60">
                  {s.age}
                </div>
                <p className="text-copy text-body transition-colors duration-300 group-hover:text-white">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
