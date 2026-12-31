import Image from "next/image";
import { skillGroups } from "@/data/projects";
import portrait from "@/public/Portfolio_Img-4.png";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-site grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Portrait — shown no larger than its source allows (426×585) */}
        <figure className="self-start md:sticky md:top-28 md:col-span-5 lg:col-span-4" data-reveal>
          <div
            className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-card md:mx-0"
            style={{ backgroundColor: "rgb(var(--portrait-bg))" }}
          >
            <Image
              src={portrait}
              alt="Silhouette portrait of Shivam in profile"
              sizes="(min-width: 768px) 320px, 80vw"
              quality={90}
              placeholder="blur"
              className="h-auto w-full"
            />
            <div className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-black/5" />
          </div>
          <figcaption className="mx-auto mt-4 flex max-w-[320px] items-center justify-between text-[0.8125rem] text-muted md:mx-0">
            <span>Shivam</span>
            <span>B.Sc. Data Science, final year</span>
          </figcaption>
        </figure>

        <div className="md:col-span-7 lg:col-span-8">
          <p className="eyebrow" data-reveal>
            About
          </p>
          <h2 id="about-title" className="h2 mt-5 max-w-[16ch]" data-reveal style={{ "--d": "60ms" }}>
            Show me the data. <span className="accent-serif">I&apos;ll show you what to do next.</span>
          </h2>

          <div
            className="mt-8 grid max-w-[46rem] gap-5 text-[1.0625rem] leading-relaxed text-muted"
            data-reveal
            style={{ "--d": "120ms" }}
          >
            <p>
              <span className="text-fg">Final-year B.Sc. Data Science student (CGPA 9.0)</span> with
              hands-on experience building end-to-end machine learning pipelines using Python,
              Scikit-learn and XGBoost across crop recommendation, HR analytics and environmental
              forecasting domains.
            </p>
            <p>
              Skilled in EDA, feature engineering, hyperparameter tuning and SQL-based data analysis
              with Power BI, and increasingly building LLM applications: schema-grounded
              text-to-SQL, query validation and retrieval-augmented chat.
            </p>
          </div>

          <p
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-[0.875rem]"
            data-reveal
            style={{ "--d": "160ms" }}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Looking for entry-level Data Scientist / Data Analyst roles
          </p>

          {/* Skills */}
          <div className="mt-14 md:mt-16">
            <h3 className="eyebrow" data-reveal>
              Skills
            </h3>
            <dl className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {skillGroups.map((g, i) => (
                <div
                  key={g.title}
                  className="border-b border-line py-5"
                  data-reveal
                  style={{ "--d": `${(i % 2) * 70}ms` }}
                >
                  <dt className="text-[1.0625rem] font-medium tracking-[-0.015em]">{g.title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{g.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
