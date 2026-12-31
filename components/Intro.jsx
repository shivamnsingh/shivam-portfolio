import { site } from "@/data/site";
import { ArrowDown, ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";

export default function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="hero-title"
      className="relative"
    >
      <div className="container-site relative pb-14 pt-[clamp(5rem,10vw,8rem)] md:pb-20">
        <p className="eyebrow" data-reveal>
          {site.name} · {site.role}
        </p>

        <h1
          id="hero-title"
          data-reveal
          style={{ "--d": "60ms" }}
          className="display mt-6 max-w-[17ch] text-[clamp(2.5rem,5.6vw,5.4rem)] text-balance"
        >
          I turn messy data into models, dashboards and LLM tools that{" "}
          <span className="accent-serif">hold up under scrutiny.</span>
        </h1>

        <p
          className="lead mt-7 max-w-[38rem]"
          data-reveal
          style={{ "--d": "140ms" }}
        >
          Final-year B.Sc. Data Science student (CGPA 9.0), working from raw data to shipped
          tools: Python and SQL analysis, scikit-learn and XGBoost models, and Gemini-powered
          applications with retrieval and text-to-SQL.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" data-reveal style={{ "--d": "200ms" }}>
          <a href="#work" className="btn btn-primary w-full justify-between sm:w-auto sm:justify-center">
            View selected work
            <ArrowDown size={16} />
          </a>
          <a href={`mailto:${site.email}`} className="btn btn-ghost w-full justify-between sm:w-auto sm:justify-center">
            Get in touch
            <ArrowUpRight size={16} />
          </a>
          <div className="flex items-center gap-3">
            <span className="mx-1 hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn h-12 w-12"
              aria-label="GitHub profile"
            >
              <GithubIcon />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn h-12 w-12"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Disciplines strip */}
      <div className="relative border-y border-line" data-reveal>
        <ul
          className="container-site flex flex-wrap gap-x-6 gap-y-3 py-6 text-[0.875rem] sm:grid sm:grid-cols-3 lg:grid-cols-5"
          aria-label="Areas of work"
        >
          {site.disciplines.map((d, i) => (
            <li key={d} className="flex items-baseline gap-2.5 whitespace-nowrap text-fg">
              <span className="font-mono text-[0.75rem] text-muted tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
