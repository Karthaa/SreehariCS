"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { highlights, type Highlight } from "@/content/reviews";
import { testimonials } from "@/content/occasions";
import { business } from "@/content/business";

type Slide =
  | { kind: "testimonial"; key: string; quote: string; name: string; occasion?: string; source: "google" | "direct" }
  | ({ kind: "highlight"; key: string } & Highlight);

const ADVANCE_MS = 7000; // long enough to read a card comfortably

/**
 * Accessible carousel, following the W3C WAI carousel tutorial:
 * - native horizontal scroll with snap points (smooth on touch, no duplicated slides);
 * - previous / next / pause controls and slide picker;
 * - auto-advance pauses on hover or keyboard focus, and is off by default when the
 *   visitor prefers reduced motion;
 * - live region announces slide changes only while auto-advance is paused.
 */
export default function ReviewCarousel({ cardHeading = "h3" }: { cardHeading?: "h2" | "h3" }) {
  const slides: Slide[] = [
    ...testimonials.map((t, i) => ({ kind: "testimonial" as const, key: `t${i}`, quote: t.quote, name: t.name, occasion: t.occasion, source: t.source })),
    ...highlights.map((h) => ({ kind: "highlight" as const, key: h.id, ...h })),
  ];
  const n = slides.length;
  const trackRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [visible, setVisible] = useState(1); // cards in view at once (1 on phones, up to 3 on desktop)
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState({ hover: false, focus: false });
  const [reduced, setReduced] = useState(false);
  const [shown, setShown] = useState(false);
  const [armed, setArmed] = useState(false); // entrance effect only once JS runs, so cards never stay hidden

  // Reduced motion: start paused and jump rather than glide.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setPlaying(!mq.matches);
    const on = () => { setReduced(mq.matches); if (mq.matches) setPlaying(false); };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Subtle entrance once the section scrolls into view.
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
    if (!t) return;
    const items = [...t.children] as HTMLElement[];
    const left = t.scrollLeft;
    let best = 0, dist = Infinity;
    items.forEach((it, i) => { const d = Math.abs(it.offsetLeft - t.offsetLeft - left); if (d < dist) { dist = d; best = i; } });
    const first = items[0];
    const gap = items[1] ? items[1].offsetLeft - first.offsetLeft - first.offsetWidth : 0;
    const v = first ? Math.max(1, Math.round((t.clientWidth + gap) / (first.offsetWidth + gap))) : 1;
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
    const item = t.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
    if (!item) return;
    t.scrollTo({ left: item.offsetLeft - t.offsetLeft, behavior: reduced ? "auto" : "smooth" });
  }, [n, reduced]);

  // Auto-advance one card at a time; at the end, glide back to the first card.
  const paused = !playing || hold.hover || hold.focus;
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

  const btn = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-green-deep/30 text-green-deep transition-colors hover:bg-green-deep hover:text-rice disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-green-deep";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Kind words and experiences"
      onMouseEnter={() => setHold((h) => ({ ...h, hover: true }))}
      onMouseLeave={() => setHold((h) => ({ ...h, hover: false }))}
      onFocusCapture={() => setHold((h) => ({ ...h, focus: true }))}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold((h) => ({ ...h, focus: false })); }}
    >
      {/* Controls first, so keyboard users reach pause before the moving content. */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-green-deep/30 px-4 py-2 text-sm font-semibold text-green-deep transition-colors hover:bg-green-deep hover:text-rice"
        >
          {playing ? (
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          )}
          {playing ? "Pause" : "Play"}
          <span className="sr-only"> automatic scrolling</span>
          {playing && (hold.hover || hold.focus) && <span className="text-xs font-normal text-ink-soft">(paused while you read)</span>}
        </button>
        <div className="flex items-center gap-3">
          <p className="min-w-[4.5rem] text-center text-sm tabular-nums text-ink-soft" aria-hidden="true">{visible > 1 ? `${index + 1}–${Math.min(n, index + visible)}` : index + 1} of {n}</p>
          <button type="button" className={btn} onClick={() => goTo(index - 1)} disabled={atStart} aria-label="Previous card">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className={btn} onClick={() => goTo(index + 1)} disabled={atEnd} aria-label="Next card">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        aria-live={paused ? "polite" : "off"}
        aria-label="Cards. Use the left and right arrow keys to scroll."
        tabIndex={0}
        className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {slides.map((s, i) => (
          <li
            key={s.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            className={`${armed ? "review-card" : ""} flex shrink-0 basis-[86%] snap-start sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.834rem)] ${shown ? "is-shown" : ""}`}
            style={{ transitionDelay: shown ? `${Math.min(i, 3) * 90}ms` : undefined }}
          >
            {s.kind === "testimonial" ? <TestimonialCard s={s} /> : <HighlightCard h={s} as={cardHeading} />}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-1" role="group" aria-label="Choose a card">
        {slides.slice(0, Math.max(1, n - visible + 1)).map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => goTo(i)}
            aria-label={visible > 1 ? `Show cards ${i + 1} to ${Math.min(n, i + visible)} of ${n}` : `Show card ${i + 1} of ${n}`}
            aria-current={i === index ? "true" : undefined}
            className="group flex h-11 w-8 items-center justify-center"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-brass" : "w-1.5 bg-green-deep/25 group-hover:bg-green-deep/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({ s }: { s: Extract<Slide, { kind: "testimonial" }> }) {
  return (
    <figure className="kasavu-panel flex w-full flex-col p-7 sm:p-8">
      <p className="font-display text-6xl leading-none text-brass" aria-hidden="true">“</p>
      <blockquote className="mt-2 flex-1 font-display text-2xl leading-snug text-green-deep">{s.quote}</blockquote>
      <figcaption className="mt-6 border-t border-brass/25 pt-4 text-sm text-ink-soft">
        <span className="font-semibold text-green-deep">{s.name}</span>
        {s.occasion ? `, ${s.occasion}` : ""}
        {s.source === "google" && (
          <> · <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="link">Google review</a></>
        )}
      </figcaption>
    </figure>
  );
}

function HighlightCard({ h, as: Tag }: { h: Highlight; as: "h2" | "h3" }) {
  return (
    <article className="kasavu-panel flex w-full flex-col p-7 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass/40 text-brass"><Icon name={h.icon} /></span>
        <p className="text-xs font-semibold tracking-[0.18em] text-brass uppercase">{h.eyebrow}</p>
      </div>
      <Tag className="mt-6 font-display text-[1.85rem] leading-tight font-semibold text-green-deep">{h.title}</Tag>
      {h.ml && <p lang="ml" className="mt-1 text-brass">{h.ml}</p>}
      <p className="mt-3 flex-1 text-[1.02rem] leading-relaxed text-ink-soft">{h.text}</p>
      <p className="mt-6 border-t border-brass/25 pt-4 text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">From Sreehari</p>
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
