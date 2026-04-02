"use client";

import { useEffect } from "react";

/** After client nav to `/#section`, scroll target into view once the home page mounts. */
export function HomeHashScroll() {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      });
    };
    const t = window.setTimeout(run, 0);
    return () => window.clearTimeout(t);
  }, []);

  return null;
}
