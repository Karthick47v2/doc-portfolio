import { HomeHashScroll } from "@/components/home-hash-scroll";
import { Hero } from "@/components/hero";
import { LifeStages } from "@/components/life-stages";
import { SymptomChecker } from "@/components/symptom-checker";
import { ConditionsSection } from "@/components/conditions-section";
import { About } from "@/components/about";
import { Procedures } from "@/components/procedures";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <HomeHashScroll />
      <Hero />
      <LifeStages />
      <SymptomChecker />
      <ConditionsSection />
      <About />
      <Procedures />
      <ContactSection />
    </>
  );
}
