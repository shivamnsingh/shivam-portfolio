import { site } from "@/data/site";
import { ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
      <span id="contact-section" className="sr-only" aria-hidden="true" />
      <div className="container-site">
        <p className="eyebrow" data-reveal>
          Contact
        </p>
        <h2
          id="contact-title"
          className="display mt-6 max-w-[14ch] text-[clamp(2.75rem,8vw,7.5rem)]"
          data-reveal
          style={{ "--d": "60ms" }}
        >
          Have a project in mind? <span className="accent-serif">Let&apos;s talk.</span>
        </h2>

        <div
          className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:items-end"
          data-reveal
          style={{ "--d": "120ms" }}
        >
          <div className="md:col-span-7">
            <p className="text-sm text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-1 inline-block break-all py-2 text-[clamp(1.25rem,2.6vw,2.25rem)] font-medium tracking-[-0.03em] hover:text-accent"
            >
              {site.email}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:col-span-5 md:justify-end">
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              Say hello
              <ArrowUpRight />
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost">
              WhatsApp
              <ArrowUpRight />
            </a>
            <div className="col-span-2 flex gap-3 sm:col-span-1">
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn h-12 w-12"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon />
              </a>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn h-12 w-12"
                aria-label="GitHub profile"
              >
                <GithubIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
