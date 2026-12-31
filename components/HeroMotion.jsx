"use client";

import { useEffect, useRef } from "react";

const MAX_SHIFT = 60; // px moved by a layer with data-depth = 1
const FRICTION = 0.1; // per-frame easing toward the pointer target

/**
 * Hero behaviours, replacing GSAP + parallax-js:
 *  - Pointer parallax on `.hero-layer[data-depth]` (desktop, fine pointer only).
 *    Transforms only; the loop sleeps once layers settle.
 *  - Bottom rule fades in over the first 300px of scroll.
 *  - Skipped entirely for prefers-reduced-motion.
 */
export default function HeroMotion() {
  const ref = useRef(null);

  useEffect(() => {
    const hero = ref.current?.closest(".hero");
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = hero.querySelector(".hero-end-line");

    // ── end line, tied to scroll ─────────────────────────────────────────
    let lineRaf = 0;
    const updateLine = () => {
      lineRaf = 0;
      if (line) line.style.opacity = Math.min(1, window.scrollY / 300).toFixed(3);
    };
    const onScroll = () => {
      if (!lineRaf) lineRaf = requestAnimationFrame(updateLine);
    };
    updateLine();
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── pointer parallax ────────────────────────────────────────────────
    const canParallax =
      !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const layers = [...hero.querySelectorAll(".hero-layer[data-depth]")].map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth) || 0,
    }));
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      cur.x += (target.x - cur.x) * FRICTION;
      cur.y += (target.y - cur.y) * FRICTION;
      const settled = Math.abs(target.x - cur.x) < 0.001 && Math.abs(target.y - cur.y) < 0.001;
      if (settled) {
        cur.x = target.x;
        cur.y = target.y;
      }
      for (const { el, depth } of layers) {
        const dx = -cur.x * depth * MAX_SHIFT;
        const dy = -cur.y * depth * MAX_SHIFT;
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    let rect = null;
    const onMove = (e) => {
      if (!rect) rect = hero.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    const invalidate = () => (rect = null);

    if (canParallax) {
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      window.addEventListener("resize", invalidate);
      window.addEventListener("scroll", invalidate, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(lineRaf);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("scroll", invalidate);
    };
  }, []);

  return <span ref={ref} hidden />;
}
