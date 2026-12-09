"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Runs the one-time entrance for `.reveal` and `.reveal-img` elements.
 *
 * Elements are hidden only while <html> carries the `js` class, which the
 * inline script in the layout adds before first paint. That script removes
 * the class again after a few seconds unless this component has started, so
 * the page is never left blank if JavaScript fails or runs late.
 */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    (window as Window & { __revealReady?: boolean }).__revealReady = true;
    const els = [...document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .reveal-img:not(.is-in)")];
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/** Inline, before first paint: mark the page as scripted, with a safety net. */
export const revealBootScript =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},2500);";
