import { HomeHashScroll } from "@/components/home-hash-scroll";
import { Hero } from "@/components/hero";
import { LifeStages } from "@/components/life-stages";
import { ConditionsSection } from "@/components/conditions-section";
import { About } from "@/components/about";
import { Procedures } from "@/components/procedures";

export default function Home() {
  return (
    <>
      <HomeHashScroll />
      <Hero />
      <LifeStages />
      <ConditionsSection />
      <About />
      <Procedures />
    </>
  );
}
