"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, GithubIcon } from "./Icons";

const MAX_TILT = 5; // degrees — kept small on purpose
const PARALLAX = 10; // px the cover image drifts against the tilt
const EASE = 0.14; // per-frame lerp factor for the smooth follow/return

/**
 * Reusable project tile with a pointer-driven CSS 3D tilt.
 * - Pointer position is read once per frame and eased with a lerp, so it
 *   follows smoothly and settles back to flat on leave.
 * - Only transform/opacity change (via CSS variables) — no layout work.
 * - Tilt is enabled only for fine pointers with hover and when reduced
 *   motion is not requested. Touch and keyboard get a gentle lift instead.
 */
export default function ProjectCard({ project, index, size = "default" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const canTilt =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !canTilt) return;

    let rect = null;
    let raf = 0;
    const target = { rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50, lift: 0 };
    const cur = { ...target };

    const apply = () => {
      const s = el.style;
      s.setProperty("--rx", `${cur.rx.toFixed(3)}deg`);
      s.setProperty("--ry", `${cur.ry.toFixed(3)}deg`);
      s.setProperty("--px", `${cur.px.toFixed(2)}px`);
      s.setProperty("--py", `${cur.py.toFixed(2)}px`);
      s.setProperty("--gx", `${cur.gx.toFixed(1)}%`);
      s.setProperty("--gy", `${cur.gy.toFixed(1)}%`);
      s.setProperty("--lift", cur.lift.toFixed(3));
    };

    const tick = () => {
      let moving = false;
      for (const k in target) {
        const diff = target[k] - cur[k];
        if (Math.abs(diff) > 0.002) {
          cur[k] += diff * EASE;
          moving = true;
        } else {
          cur[k] = target[k];
        }
      }
      apply();
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onEnter = () => {
      rect = el.getBoundingClientRect();
      target.lift = 1;
      el.style.willChange = "transform";
      kick();
    };
    const onMove = (e) => {
      if (!rect) rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0..1
      const y = (e.clientY - rect.top) / rect.height;
      target.ry = (x - 0.5) * 2 * MAX_TILT;
      target.rx = (0.5 - y) * 2 * MAX_TILT;
      target.px = (0.5 - x) * PARALLAX;
      target.py = (0.5 - y) * PARALLAX;
      target.gx = x * 100;
      target.gy = y * 100;
      kick();
    };
    const onLeave = () => {
      rect = null;
      Object.assign(target, { rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50, lift: 0 });
      el.style.willChange = "";
      kick();
    };
    const invalidate = () => (rect = null);

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", invalidate, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", invalidate);
    };
  }, []);

  const primaryUrl = project.liveUrl || project.githubUrl;
  const large = size === "large";
  const sizes = large
    ? "(min-width: 1280px) 600px, (min-width: 768px) 46vw, 92vw"
    : "(min-width: 1280px) 390px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw";

  return (
    <article ref={ref} className="pcard group h-full" aria-labelledby={`${project.id}-title`}>
      <div className="pcard__inner flex flex-col p-2.5">
        {/* Cover — duplicate of the primary link for pointer users; hidden from
            keyboard/screen readers so the card has a single tab stop per action. */}
        <a
          href={primaryUrl || undefined}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="pcard__media block aspect-[16/10]"
        >
          <div className="pcard__media-layer">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAlt || ""}
                fill
                sizes={sizes}
                priority={large && index === 0}
                quality={85}
                className="object-cover"
                style={{ objectPosition: project.imagePosition || "top" }}
              />
            ) : (
              <CoverPlaceholder project={project} large={large} />
            )}
          </div>
          <span className="pcard__glare" />
        </a>

        <div className="pcard__body flex flex-1 flex-col px-3 pb-3 pt-5 md:px-4 md:pb-4">
          <div className="flex items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-muted">
            <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-5 bg-line-strong" aria-hidden="true" />
            <span>{project.category}</span>
          </div>

          <h3
            id={`${project.id}-title`}
            className={`mt-3 font-medium tracking-[-0.03em] ${
              large ? "text-[clamp(1.6rem,2.4vw,2.1rem)]" : "text-[1.45rem]"
            } leading-[1.1]`}
          >
            {project.title}
            {project.tagline && (
              <span className="accent-serif text-muted"> — {project.tagline}</span>
            )}
          </h3>

          <p className={`mt-3 text-muted ${large ? "text-[1rem]" : "text-[0.9375rem]"} leading-relaxed`}>
            {project.description}
          </p>

          {project.highlight && (
            <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-fg/80">
              <span className="font-medium">Highlight: </span>
              {project.highlight}
            </p>
          )}

          {project.technologies?.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.technologies.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary h-10 px-4 text-[0.875rem]"
                aria-label={`Live demo of ${project.title} (opens in a new tab)`}
              >
                Live demo
                <ArrowUpRight size={14} className="pcard__arrow" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost h-10 px-4 text-[0.875rem]"
                aria-label={`${project.title} on GitHub (opens in a new tab)`}
              >
                <GithubIcon size={15} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Neutral cover used when a project has no screenshot yet. */
function CoverPlaceholder({ project, large }) {
  return (
    <div className="cover-placeholder absolute inset-[3%] flex flex-col justify-between p-5 md:p-6">
      <span className="text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted">
        {project.category}
      </span>
      <span
        className={`accent-serif self-start text-fg/80 ${
          large ? "text-[clamp(2.1rem,4.4vw,3.75rem)]" : "text-[clamp(1.75rem,7vw,2.25rem)] md:text-[clamp(1.6rem,2.6vw,2.1rem)]"
        } max-w-full break-words leading-none`}
      >
        {project.title}
      </span>
    </div>
  );
}
