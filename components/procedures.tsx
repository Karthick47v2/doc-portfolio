"use client";

import { Reveal } from "@/components/reveal";
import { LoopCarouselCards } from "@/components/content-cards";
import { proceduresBody } from "@/lib/content/procedures-body";

export function Procedures() {
  return (
    <Reveal>
      <LoopCarouselCards
        items={proceduresBody}
        hrefBase="/procedures"
        showIndexForText
        title={
          <>
            What Dr Ganesh <em className="text-purple">performs</em>
          </>
        }
        description="When intervention is the right path forward, the details matter. Every procedure is chosen for its proven outcomes and planned around your anatomy, your recovery, and your life."
      />
    </Reveal>
  );
}
