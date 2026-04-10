"use client";

import { Reveal } from "@/components/reveal";
import { LoopCarouselCards } from "@/components/content-cards";
import { servicesBody } from "@/lib/content/services-body";

export function ConditionsSection() {
  return (
    <Reveal>
      <LoopCarouselCards
        id="conditions"
        items={servicesBody}
        hrefBase="/services"
        title={
          <>
            Find your <em className="text-purple">condition</em>
          </>
        }
        description="From hormonal health to surgical conditions, Dr Ganesh provides expert care across the full spectrum of gynaecological conditions."
      />
    </Reveal>
  );
}
