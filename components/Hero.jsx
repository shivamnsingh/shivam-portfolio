import Image from "next/image";
import { site } from "@/data/site";
import portrait from "@/public/shivam-cartoon.png";
import ParticleField from "./ParticleField";
import HeroMotion from "./HeroMotion";

const NAME = "SHIVAM";

/**
 * Signature hero: giant wordmark with a letter-by-letter reveal, the portrait
 * and two brush strokes on parallax layers (data-depth), particles behind,
 * and a rule at the bottom that fades in as you start scrolling.
 * All motion lives in HeroMotion + CSS; this component is server-rendered.
 */
export default function Hero() {
  return (
    <section
      id="top"
      aria-label={`${site.name} — ${site.role}`}
      className="hero relative isolate h-[100svh] min-h-[30rem] overflow-hidden"
    >
      <ParticleField />

      {/* Back stroke — sits behind the wordmark */}
      <div className="hero-layer" data-depth="0.2" style={{ zIndex: 4 }}>
        <span className="hero-stroke hero-stroke--back" aria-hidden="true" />
      </div>

      {/* Wordmark — moves least */}
      <div className="hero-layer" data-depth="0.1" style={{ zIndex: 5 }}>
        <p className="hero-wordmark" aria-hidden="true">
          {NAME.split("").map((c, i) => (
            <span key={i} className="hero-char" style={{ "--i": i }}>
              {c}
            </span>
          ))}
        </p>
      </div>

      {/* Portrait — foreground, moves most */}
      <div className="hero-layer" data-depth="0.5" style={{ zIndex: 10 }}>
        <div className="hero-portrait hero-portrait--cartoon">
          <Image
            src={portrait}
            alt="Silhouette portrait of Shivam"
            priority
            sizes="(min-width: 1024px) 416px, 62vw"
            quality={90}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Front stroke — above the wordmark */}
      <div className="hero-layer" data-depth="0.3" style={{ zIndex: 11 }}>
        <span className="hero-stroke hero-stroke--front" aria-hidden="true" />
      </div>

      {/* Bottom caption */}
      <div className="hero-caption container-site absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 pb-7 md:pb-9">
        <p className="max-w-[22rem] text-[0.8125rem] leading-snug text-muted sm:text-[0.875rem]">
          <span className="text-fg">{site.role}.</span> {site.disciplines.join(" · ")}.
        </p>
        <a
          href="#intro"
          className="hidden min-h-11 items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg sm:inline-flex"
        >
          Scroll
          <span className="hero-scroll-cue" aria-hidden="true" />
        </a>
      </div>

      <div className="hero-end-line" aria-hidden="true" />
      <HeroMotion />
    </section>
  );
}
