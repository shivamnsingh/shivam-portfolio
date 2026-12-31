"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth wheel scrolling with Lenis. Touch devices keep native scrolling,
 * and users who prefer reduced motion get the browser default (no Lenis).
 * In-page anchor links (#work, #about…) are animated by Lenis itself.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: 0 },
      autoRaf: true,
    });
    window.__lenis = lenis;

    return () => {
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  return null;
}

/** Scroll helper shared by the navbar: uses Lenis when present. */
export function scrollToHash(hash) {
  const el = hash === "#top" ? 0 : document.querySelector(hash);
  if (el === null) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: 0 });
  } else if (el === 0) {
    window.scrollTo({ top: 0 });
  } else {
    el.scrollIntoView();
  }
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
}
