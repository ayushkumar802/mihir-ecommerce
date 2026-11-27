"use client";

import { useEffect } from "react";

/**
 * Provides progressive-enhancement fallbacks for scroll-driven header shrinking
 * and scroll-entry reveal effects in browsers without CSS animation-timeline.
 */
export function ScrollEffectsClient() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    if (
      !CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)")
    ) {
      const header = document.querySelector(".site-header");
      if (header) {
        const onScroll = () => {
          header.setAttribute(
            "data-scrolled",
            window.scrollY > 40 ? "true" : "false",
          );
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener("scroll", onScroll));
      }
    }

    if (
      !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]"),
      );

      if (targets.length > 0) {
        targets.forEach((el) => {
          el.setAttribute("data-reveal-fallback", "pending");
        });

        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.setAttribute("data-reveal-fallback", "visible");
                observer.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.12 },
        );

        targets.forEach((el) => observer.observe(el));
        cleanups.push(() => observer.disconnect());
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
