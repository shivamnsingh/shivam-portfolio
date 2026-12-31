"use client";

import { useEffect } from "react";

/**
 * One IntersectionObserver for the whole page. Any element with a
 * `data-reveal` attribute fades/slides in once when it enters the viewport.
 * Optional per-element delay: style={{ "--d": "120ms" }}.
 * Server components only need the attribute; no per-component JS.
 */
export default function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
