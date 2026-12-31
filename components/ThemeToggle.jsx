"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./Icons";

// Reads and writes the same `data-theme` attribute the bootstrap script in
// app/layout.js sets before first paint, and remembers the choice.
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable — the change still applies to this visit */
    }
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      className={`icon-btn ${className}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
    >
      {/* Render both icons and fade between them so there is no hydration mismatch */}
      <span className="relative block h-[18px] w-[18px]">
        <span
          className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-out-expo ${
            isDark ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"
          }`}
        >
          <SunIcon />
        </span>
        <span
          className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-out-expo ${
            isDark ? "rotate-45 opacity-0" : "rotate-0 opacity-100"
          }`}
        >
          <MoonIcon />
        </span>
      </span>
    </button>
  );
}
