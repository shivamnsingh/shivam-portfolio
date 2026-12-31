import { moreWork, projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { ArrowUpRight } from "./Icons";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const prominent = featured.slice(0, 2);
  const compact = featured.slice(2);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" aria-labelledby="work-title" className="section relative">
      {/* legacy anchor kept so old links to #projects-section still land here */}
      <span id="projects-section" className="absolute -top-px" aria-hidden="true" />

      <div className="container-site">
        <header className="grid gap-8 border-b border-line pb-10 md:grid-cols-12 md:items-end md:pb-14">
          <div className="md:col-span-7" data-reveal>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="h2 mt-5">
              Projects, from notebook <span className="accent-serif">to working tool.</span>
            </h2>
          </div>
          <p className="lead md:col-span-5 md:pb-1" data-reveal style={{ "--d": "100ms" }}>
            Machine learning, analytics and LLM projects. Every card links to the code, and to
            a live demo where one exists.
          </p>
        </header>

        <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {prominent.map((p, i) => (
            <li key={p.id} id={p.id} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <ProjectCard project={p} index={i} size="large" />
            </li>
          ))}
        </ul>

        {compact.length > 0 && (
          <ul className="mt-5 grid gap-5 md:mt-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {compact.map((p, i) => (
              <li
                key={p.id}
                id={p.id}
                data-reveal
                style={{ "--d": `${i * 90}ms` }}
              >
                <ProjectCard project={p} index={prominent.length + i} />
              </li>
            ))}
          </ul>
        )}

        {rest.length > 0 && (
          <ul className="mt-5 grid gap-5 md:mt-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {rest.map((p, i) => (
              <li key={p.id} id={p.id} data-reveal style={{ "--d": `${(featured.length + i) * 90}ms` }}>
                <ProjectCard project={p} index={featured.length + i} />
              </li>
            ))}
          </ul>
        )}

        {/* More work (previously "Business & Ventures") */}
        <div id="ventures" className="mt-20 md:mt-28">
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5" data-reveal>
            <h3 className="text-[1.375rem] font-medium tracking-[-0.025em]">
              More on <span className="accent-serif">GitHub</span>
            </h3>
            <p className="hidden text-sm text-muted sm:block">Repositories &amp; case studies</p>
          </div>
          <ul>
            {moreWork.map((item, i) => (
              <li key={item.name} className="border-b border-line" data-reveal style={{ "--d": `${i * 60}ms` }}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 transition-colors duration-200 hover:text-accent md:grid-cols-[3.5rem_1fr_14rem_auto] md:py-6"
                >
                  <span className="text-[0.8rem] tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[1.15rem] font-medium tracking-[-0.02em] md:text-[1.35rem]">
                      {item.name}
                    </span>
                    {item.note && (
                      <span className="mt-1.5 block max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">
                        {item.note}
                      </span>
                    )}
                    <span className="mt-1 block text-sm text-muted md:hidden">{item.role}</span>
                  </span>
                  <span className="hidden text-sm text-muted md:block">{item.role}</span>
                  <ArrowUpRight
                    size={18}
                    className="self-center transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
