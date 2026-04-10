import type { ReactNode } from "react";
import type { ContentBlock } from "@/lib/content/services-body";

export function renderContentBlock(block: ContentBlock): ReactNode {
  switch (block.type) {
    case "heading": {
      if (block.level === 3) {
        return (
          <h2 className="mt-8 mb-3 border-l-[3px] border-gold pl-4 font-serif text-accent font-normal text-plum">
            {block.text}
          </h2>
        );
      }
      return (
        <h3 className="mt-5 mb-2 text-lead font-semibold text-plum">
          {block.text}
        </h3>
      );
    }
    case "paragraph":
      return (
        <p className="text-copy font-light leading-relaxed text-body">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="m-0 list-none space-y-2 p-0 text-copy font-light leading-relaxed text-body">
          {block.items.map((x) => (
            <li key={x} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      );
    case "hr":
      return <hr className="my-10 border-0 border-t border-border-soft" />;
  }
}
