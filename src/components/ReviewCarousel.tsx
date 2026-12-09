"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { highlights, type Highlight } from "@/content/reviews";

const ADVANCE_MS = 7000; // long enough to read a card comfortably

/**
 * "The Sreehari Experience" carousel (business-written cards only).
 * Follows the W3C WAI carousel tutorial:
 * - native horizontal scroll with snap points: smooth on touch, no duplicated slides;
 * - Pause motion / Resume motion button, previous / next and dot controls;
 * - motion pauses on hover, keyboard focus and any interaction (swipe, arrows, dots);
 * - no automatic motion when the visitor prefers reduced motion;
 * - slide changes are announced only while motion is paused.
 *
 * The status ("Paused while you read.") is a separate element, never part of the
 * button's name, so the button always reads simply "Pause motion" or "Resume motion".
 */
export default function ReviewCarousel({ cardHeading = "h3" }: { cardHeading?: "h2" | "h3" }) {
  const slides = highlights;
  const n = slides.length;
  const trackRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [visible, setVisible] = useState(1);
  const [playing, setPlaying] = useState(true); // default; set from the motion preference on mount
  const [mounted, setMounted] = useState(false);
  const [hold, setHold] = useState({ hover: false, focus: false });
  const [reduced, setReduced] = useState(false);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setPlaying(!mq.matches);
    setMounted(true);
    const on = () => { setReduced(mq.matches); if (mq.matches) setPlaying(false); };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setArmed(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const measure = useCallback(() => {
    const t = trackRef.current;
    if (!t || !t.children.length) return;
    const items = [...t.children] as HTMLElement[];
    const left = t.scrollLeft;
    const first = items[0];
    const gap = items[1] ? items[1].offsetLeft - first.offsetLeft - first.offsetWidth : 0;
    const v = Math.max(1, Math.round((t.clientWidth + gap) / (first.offsetWidth + gap)));
    let best = 0, dist = Infinity;
    items.forEach((it, i) => { const d = Math.abs(it.offsetLeft - first.offsetLeft - left); if (d < dist) { dist = d; best = i; } });
    const end = left + t.clientWidth >= t.scrollWidth - 2;
    setVisible(v);
    setIndex(end ? Math.max(0, items.length - v) : best);
    setAtStart(left <= 2);
    setAtEnd(end);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    t.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();
    return () => { t.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [measure]);

  const goTo = useCallback((i: number) => {
    const t = trackRef.current;
    if (!t) return;
    const items = [...t.children] as HTMLElement[];
    const item = items[Math.max(0, Math.min(n - 1, i))];
    if (!item) return;
    t.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: reduced ? "auto" : "smooth" });
  }, [n, reduced]);

  // Any deliberate interaction stops the motion; the visitor can resume it.
  const interact = (fn: () => void) => () => { setPlaying(false); fn(); };

  const paused = !mounted || !playing || hold.hover || hold.focus;
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const t = trackRef.current;
      if (!t) return;
      const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2;
      goTo(end ? 0 : index + 1);
    }, ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, index, goTo]);

  const status = !mounted ? "" : !playing ? (reduced ? "Motion off: reduced-motion setting." : "Motion paused.") : hold.hover || hold.focus ? "Paused while you read." : "";
  const iconBtn = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-green-deep/30 bg-white text-green-deep transition-colors hover:bg-green-deep hover:text-rice disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-green-deep";
  const positions = Math.max(1, n - visible + 1);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="The Sreehari Experience"
      onMouseEnter={() => setHold((h) => ({ ...h, hover: true }))}
      onMouseLeave={() => setHold((h) => ({ ...h, hover: false }))}
      onFocusCapture={() => setHold((h) => ({ ...h, focus: true }))}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold((h) => ({ ...h, focus: false })); }}
    >
      {/* Controls come first, so keyboard users reach "Pause motion" before the moving content. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-green-deep/30 bg-white px-4 py-2 text-sm font-semibold text-green-deep transition-colors hover:bg-green-deep hover:text-rice"
          >
            {playing ? (
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
            )}
            <span>{playing ? "Pause motion" : "Resume motion"}</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <p className="min-w-[4.5rem] text-center text-sm tabular-nums text-ink-soft" aria-hidden="true">{visible > 1 ? `${index + 1}–${Math.min(n, index + visible)}` : index + 1} of {n}</p>
          <button type="button" className={iconBtn} onClick={interact(() => goTo(index - 1))} disabled={atStart} aria-label="Previous card">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className={iconBtn} onClick={interact(() => goTo(index + 1))} disabled={atEnd} aria-label="Next card">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      {/* Status on its own fixed-height line: never part of the button name, never shifts the layout. */}
      <p className="mt-3 h-5 text-sm leading-5 text-ink-soft" role="status">{status}</p>

      <ul
        ref={trackRef}
        aria-live={paused ? "polite" : "off"}
        aria-label="Cards. Use the left and right arrow keys to scroll."
        tabIndex={0}
        onPointerDown={() => setPlaying(false)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") setPlaying(false); }}
        className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pt-1 pb-4 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {slides.map((h, i) => (
          <li
            key={h.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${h.title}`}
            className={`${armed ? "review-card" : ""} ${shown ? "is-shown" : ""} flex shrink-0 basis-[86%] snap-start sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.834rem)]`}
            style={{ transitionDelay: shown ? `${Math.min(i, 3) * 90}ms` : undefined }}
          >
            <HighlightCard h={h} as={cardHeading} />
          </li>
        ))}
      </ul>

      <div className="mt-3 flex justify-center gap-1" role="group" aria-label="Choose cards">
        {Array.from({ length: positions }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={interact(() => goTo(i))}
            aria-label={visible > 1 ? `Show cards ${i + 1} to ${Math.min(n, i + visible)} of ${n}` : `Show card ${i + 1} of ${n}`}
            aria-current={i === index ? "true" : undefined}
            className="group flex h-11 w-9 items-center justify-center"
          >
            <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i === index ? "w-6 bg-brass" : "w-1.5 bg-green-deep/25 group-hover:bg-green-deep/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function HighlightCard({ h, as: Tag }: { h: Highlight; as: "h2" | "h3" }) {
  return (
    <article className="kasavu-panel flex w-full flex-col p-7 sm:p-8">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass/40 text-brass"><Icon name={h.icon} /></span>
      <Tag className="mt-6 font-display text-[1.75rem] leading-tight font-semibold text-balance text-green-deep">{h.title}</Tag>
      <p className="mt-3 flex-1 text-[1.02rem] leading-relaxed text-ink-soft">{h.text}</p>
    </article>
  );
}

function Icon({ name }: { name: Highlight["icon"] }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {name === "leaf" && <><path {...p} d="M3 15c3-7 9-10 18-10-1 8-5 14-13 14-2 0-4-1-5-4Z" /><path {...p} d="M6 17C10 13 13 10 18 8" /></>}
      {name === "family" && <><circle {...p} cx="8" cy="8" r="2.5" /><circle {...p} cx="16" cy="8" r="2.5" /><path {...p} d="M3.5 19c.5-3.5 2.4-5.5 4.5-5.5s4 2 4.5 5.5M11.5 19c.5-3.5 2.4-5.5 4.5-5.5s4 2 4.5 5.5" /></>}
      {name === "serve" && <><path {...p} d="M3 16h18M5 16a7 7 0 0 1 14 0" /><path {...p} d="M12 6v3M4 19h16" /></>}
      {name === "payasam" && <><path {...p} d="M4 11h16a8 8 0 0 1-16 0Z" /><path {...p} d="M9 7c0-1.5 1-2 1-3.5M14 7c0-1.5 1-2 1-3.5" /></>}
      {name === "pin" && <><path {...p} d="M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12Z" /><circle {...p} cx="12" cy="9" r="2.5" /></>}
    </svg>
  );
}
