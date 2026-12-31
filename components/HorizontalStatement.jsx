"use client";

import { useEffect, useRef } from "react";

const LEAD = "i don't just train models.";
const EMPHASIS = "i validate them.";

// Deterministic pseudo-random so server and client render identical markup.
const rand = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x); // 0..1
};

const easeOutBack = (t) => {
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/**
 * Pinned horizontal statement (rebuilt without GSAP/ScrollTrigger).
 * The section is tall; an inner `position: sticky` panel stays on screen
 * while the sentence slides from right to left with scroll. Each letter
 * starts scattered (random offset + rotation) and settles as it crosses
 * the viewport. One passive scroll listener, active only while the section
 * is on screen; per-letter positions are cached on resize, so each frame
 * only writes transforms. Reduced motion → a static, wrapped statement.
 */
export default function HorizontalStatement() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = [...text.querySelectorAll(".hs-char")].map((el) => ({
      el,
      left: 0,
      y: (parseFloat(el.dataset.ry) * 2 - 1) * 200, // % of its own height
      r: (parseFloat(el.dataset.rr) * 2 - 1) * 20, // degrees
    }));
    let vw = 0;
    let travel = 0;
    let raf = 0;

    const measure = () => {
      vw = window.innerWidth;
      text.style.transform = "none";
      const width = text.scrollWidth;
      chars.forEach((c) => (c.left = c.el.offsetLeft));
      travel = vw + width; // enter from the right edge, exit past the left
      section.style.height = `${travel + window.innerHeight}px`;
      update();
    };

    const update = () => {
      raf = 0;
      const top = section.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / travel));
      const tx = vw - p * travel;
      text.style.transform = `translate3d(${tx.toFixed(1)}px,0,0)`;
      for (const c of chars) {
        const x = tx + c.left;
        // settles between 100% and 30% of the viewport width (as before)
        const t = Math.min(1, Math.max(0, (vw - x) / (vw * 0.7)));
        const k = 1 - easeOutBack(t);
        c.el.style.transform =
          k === 0 ? "" : `translate3d(0,${(c.y * k).toFixed(1)}%,0) rotate(${(c.r * k).toFixed(2)}deg)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    });

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 150);
    };

    // Fonts change the text width — measure once they're ready.
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      measure();
      io.observe(section);
      window.addEventListener("resize", onResize);
    });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      section.style.height = "";
    };
  }, []);

  let n = 0;
  const renderWords = (sentence, offset) =>
    sentence.split(" ").map((word, wi, arr) => (
      <span key={`${offset}-${wi}`} className="inline-block whitespace-nowrap">
        {word.split("").map((ch) => {
          const i = n++;
          return (
            <span
              key={i}
              className="hs-char inline-block"
              data-ry={rand(i + 1).toFixed(3)}
              data-rr={rand(i + 101).toFixed(3)}
            >
              {ch}
            </span>
          );
        })}
        {wi < arr.length - 1 && <span className="hs-char inline-block">&nbsp;</span>}
      </span>
    ));

  return (
    <section ref={sectionRef} className="hs relative" aria-label="Approach">
      <div className="hs-sticky">
        <p className="sr-only">
          {LEAD} {EMPHASIS}
        </p>
        <p ref={textRef} className="hs-text display" aria-hidden="true">
          {renderWords(LEAD, "l")}
          <span className="hs-char inline-block">&nbsp;</span>
          <span className="accent-serif">{renderWords(EMPHASIS, "e")}</span>
        </p>
      </div>
    </section>
  );
}
