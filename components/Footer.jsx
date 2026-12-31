import { navItems, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";

const linkCls =
  "link-underline inline-flex min-h-11 items-center py-1 text-[0.9375rem] text-fg/90 hover:text-fg";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="main-footer" className="border-t border-line">
      <div className="container-site grid gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="text-[2rem] font-semibold tracking-[-0.04em]">{site.name}</p>
          <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
            Data science, analytics, machine learning and LLM applications. Built carefully,
            validated properly.
          </p>
          <div className="mt-6 flex gap-2">
            <a href={site.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-4 grid gap-0.5 md:mt-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkCls}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#ventures" className={linkCls}>
                More on GitHub
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-4 grid gap-0.5 md:mt-5">
            <li>
              <a href={`mailto:${site.email}`} className={`${linkCls} break-all`}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className={linkCls}>
                WhatsApp: {site.phone}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className={linkCls}>
                Phone: {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site">
        <div className="flex flex-col gap-2 border-t border-line py-6 text-[0.8125rem] text-muted sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Created by {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
