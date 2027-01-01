"use client";

import { useEffect } from "react";

const NEKO_SCRIPT_ID = "nekojs-script";
const NEKO_SCRIPT_URL = "https://louisabraham.github.io/nekojs/neko.js";

export default function NekoPet() {
  useEffect(() => {
    const desktopPointer = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false;

    const configureNeko = () => {
      const neko = window.neko;
      if (!neko?.element) return;

      neko.element.style.zIndex = "30";
      neko.element.style.pointerEvents = "none";
      neko.element.setAttribute("aria-hidden", "true");
      neko.element.style.display = enabled ? "" : "none";

      if (enabled) {
        neko.start();
      } else {
        neko.stop();
      }
    };

    const onMouseDown = (event) => {
      const neko = window.neko;
      if (!enabled || !neko?.element) return;

      const { left, right, top, bottom } = neko.element.getBoundingClientRect();
      const overNeko =
        event.clientX >= left &&
        event.clientX <= right &&
        event.clientY >= top &&
        event.clientY <= bottom;
      const target = event.target instanceof Element ? event.target : null;
      const overControl = target?.closest(
        'a, area, button, input, textarea, select, option, label, summary, audio, video, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
      );

      if (overNeko && !overControl) {
        event.preventDefault();
        neko.setState(window.NekoState.AWAKE);
        neko.cycleBehavior();
      }
    };

    const ensureScript = () => {
      if (!enabled) return;

      if (window.neko) {
        configureNeko();
        return;
      }

      const existingScript = document.getElementById(NEKO_SCRIPT_ID);
      if (existingScript) {
        existingScript.addEventListener("load", configureNeko, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.id = NEKO_SCRIPT_ID;
      script.src = NEKO_SCRIPT_URL;
      script.async = true;
      script.dataset.autostart = "";
      script.addEventListener("load", configureNeko, { once: true });
      script.addEventListener(
        "error",
        () => {
          script.remove();
          console.warn("Neko.js could not be loaded; the portfolio will continue without it.");
        },
        { once: true }
      );
      document.head.appendChild(script);
    };

    const updateAvailability = () => {
      enabled = desktopPointer.matches && !reducedMotion.matches;
      if (enabled) {
        ensureScript();
      } else {
        configureNeko();
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    desktopPointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    updateAvailability();

    return () => {
      enabled = false;
      document.removeEventListener("mousedown", onMouseDown);
      desktopPointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
      configureNeko();
    };
  }, []);

  return null;
}
