"use client";

import { useEffect, useRef } from "react";

/**
 * A quiet particle field for the hero.
 *
 * Performance rules:
 *  - Low density (area-based, capped; fewer on mobile) and DPR capped at 1.5.
 *  - Renders only while the canvas is on screen AND the tab is visible.
 *  - Mobile runs at ~30fps; desktop at display rate.
 *  - prefers-reduced-motion → one static frame, no animation loop.
 *  - pointer-events: none (set in CSS), so it never blocks interaction.
 */
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LINK_DIST = 132;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rgb = "18 18 18";
    let raf = 0;
    let running = false;
    let onScreen = true;
    let lastFrame = 0;
    let isMobile = false;

    const readColor = () => {
      rgb = getComputedStyle(document.documentElement).getPropertyValue("--particle").trim() || rgb;
    };

    const seed = () => {
      const area = width * height;
      const count = isMobile
        ? Math.min(22, Math.round(area / 26000))
        : Math.min(56, Math.round(area / 24000));
      particles = Array.from({ length: count }, () => {
        const speed = 0.05 + Math.random() * 0.1;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 0.6 + Math.random() * 1.1,
          a: 0.3 + Math.random() * 0.4,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const n = particles.length;
      // connecting lines (n is small, so O(n²) is cheap)
      ctx.lineWidth = 0.6;
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        for (let j = i + 1; j < n; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.14;
            ctx.strokeStyle = `rgb(${rgb} / ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgb(${rgb} / ${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (dt) => {
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;
      }
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      const minGap = isMobile ? 32 : 0; // ~30fps on mobile
      const elapsed = t - lastFrame;
      if (elapsed < minGap) return;
      const dt = Math.min(elapsed / 16.67, 3); // normalise to 60fps units
      lastFrame = t;
      step(dt);
      draw();
    };

    const start = () => {
      if (running || reduceMotion || !onScreen || document.hidden) return;
      running = true;
      lastFrame = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Defer the first draw until the browser is idle after load, so the
    // particles never compete with the hero's first paint or hydration.
    let booted = false;
    const boot = () => {
      if (booted) return;
      booted = true;
      readColor();
      resize();
      canvas.classList.add("is-ready");
      start();
    };
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
    let idleId;
    const scheduleBoot = () => (idleId = idle(boot, { timeout: 1500 }));
    if (document.readyState === "complete") scheduleBoot();
    else window.addEventListener("load", scheduleBoot, { once: true });

    let resizeTimer;
    const ro = new ResizeObserver(() => {
      if (!booted) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!booted) return;
      onScreen ? start() : stop();
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (!booted) return;
      document.hidden ? stop() : start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onTheme = () => {
      if (!booted) return;
      readColor();
      if (!running) draw();
    };
    window.addEventListener("themechange", onTheme);

    return () => {
      stop();
      window.removeEventListener("load", scheduleBoot);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
