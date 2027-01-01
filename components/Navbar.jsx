"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";
import { scrollToHash } from "./SmoothScroll";
import { ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const sheetRef = useRef(null);
  const menuBtnRef = useRef(null);

  // Scrolled / hide-on-scroll-down state, batched to one update per frame.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = ["#top", ...navItems.map((item) => item.href)]
      .map((href) => document.querySelector(href))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? null : `#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) menuBtnRef.current?.focus();
  }, []);

  // Mobile sheet: lock scroll, trap Escape, manage focus and `inert`.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    if (open) {
      sheet.removeAttribute("inert");
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      sheet.querySelector("a")?.focus();
      const onKey = (e) => e.key === "Escape" && close();
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.__lenis?.start();
        document.documentElement.style.overflow = "";
      };
    }
    sheet.setAttribute("inert", "");
  }, [open, close]);

  // Close the sheet if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    if (open) {
      close(false);
      // let the sheet start fading before scrolling
      requestAnimationFrame(() => scrollToHash(href));
    } else {
      scrollToHash(href);
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className="site-nav fixed inset-x-0 top-0 z-50 border-b border-transparent"
        data-scrolled={scrolled || open}
        data-hidden={hidden && !open}
      >
        <nav
          className="container-site flex h-[var(--nav-h)] items-center justify-between"
          aria-label="Primary"
        >
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="group -ml-2 flex min-h-11 items-center gap-2 px-2 text-[1.125rem] font-semibold tracking-[-0.03em]"
            aria-label={`${site.name} — back to top`}
          >
            <Image
              src="/logo-icon.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-110"
            />
            {site.name}
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                aria-current={active === item.href ? "true" : undefined}
                className="nav-link relative rounded-full px-3 py-3 text-[0.9375rem] text-muted transition-colors duration-200 hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={`mailto:${site.email}`}
              className="btn btn-primary hidden h-11 px-5 text-[0.875rem] md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight size={15} />
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              className="icon-btn md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-[18px]" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300 ease-out-expo ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300 ease-out-expo ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={sheetRef}
        className={`mobile-sheet fixed inset-0 z-40 bg-bg md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="container-site flex h-full flex-col pb-8 pt-[calc(var(--nav-h)+1.5rem)]">
          <nav aria-label="Mobile">
            <ul className="border-t border-line">
              {navItems.map((item, i) => (
                <li key={item.href} className="sheet-item border-b border-line" style={{ "--i": i }}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex items-baseline justify-between py-5 text-[2.25rem] font-medium tracking-[-0.035em]"
                  >
                    {item.label}
                    <span className="text-sm text-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sheet-item mt-auto flex flex-col gap-3" style={{ "--i": navItems.length }}>
            <p className="eyebrow">Get in touch</p>
            <a href={`mailto:${site.email}`} className="btn btn-primary w-full justify-between">
              Email
              <ArrowUpRight />
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost w-full justify-between"
            >
              WhatsApp
              <ArrowUpRight />
            </a>
            <div className="mt-2 flex gap-2">
              <a href={site.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <GithubIcon />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
