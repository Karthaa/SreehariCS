"use client";

import { useEffect, useRef, useState } from "react";
import { photos } from "@/content/photos";

/**
 * Hero visual: an AI-generated Sadya film (Gemini), poster first.
 *
 * - The poster is a plain <img> in the server HTML, so it can be the page's LCP and
 *   the headline never waits for media.
 * - On desktop (1024px+), the muted film loads only after the page has finished
 *   loading, and only if the visitor has not asked for reduced motion or Save-Data.
 * - Elsewhere the poster stays until the visitor presses "Play film".
 * - A Pause / Play control is always available while the film is shown.
 * - The frame keeps the asset's own 16:9 shape, so nothing is cropped: the Gemini
 *   sparkle watermark (bottom-right) stays visible and uncovered. Controls and the
 *   "AI illustration" label sit on the left.
 */
export default function HeroMedia() {
  // A genuine Sreehari photograph, once supplied, replaces the AI film entirely.
  const real = photos.hero;
  if (real) {
    return (
      <figure className="relative">
        <div className="relative aspect-video overflow-hidden bg-green-deep shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:rounded-sm sm:outline sm:outline-1 sm:outline-offset-[6px] sm:outline-brass-light/35">
          <img src={real.src} srcSet={real.small ? `${real.small} 960w, ${real.src} ${real.width}w` : undefined} sizes="(min-width: 1024px) 55vw, 100vw" alt={real.alt} width={real.width} height={real.height} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        {real.caption && <figcaption className="mt-2 px-5 text-sm text-rice/75 sm:px-0">{real.caption}</figcaption>}
      </figure>
    );
  }
  return <AiFilm />;
}

function AiFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || !desktop || saveData) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") { const id = window.setTimeout(start, 300); return () => window.clearTimeout(id); }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!load || !v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [load]);

  function toggle() {
    if (!load) { setLoad(true); return; } // first press on phones: load and play
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else { v.pause(); setPlaying(false); }
  }

  return (
    <figure className="relative">
      <div className="relative aspect-video overflow-hidden bg-green-deep shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:rounded-sm sm:outline sm:outline-1 sm:outline-offset-[6px] sm:outline-brass-light/35">
        <img
          src="/hero/sadya-hero-poster-1280.webp"
          srcSet="/hero/sadya-hero-poster-854.webp 854w, /hero/sadya-hero-poster-1280.webp 1280w"
          sizes="(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 100vw"
          width={1280}
          height={720}
          alt="AI illustration of a traditional Kerala Sadya served on a banana leaf, with rice, parippu, curries, pickles, banana, pappadam and payasam"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain"
        />
        {load && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onCanPlay={() => setReady(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src="/hero/sadya-hero-1280.webm" type="video/webm" />
            <source src="/hero/sadya-hero-1280.mp4" type="video/mp4" />
          </video>
        )}
        <span className="absolute top-3 left-3 rounded-sm bg-green-deep px-2.5 py-1 text-xs font-semibold tracking-wide text-rice">AI illustration</span>
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-green-deep/90 px-4 text-sm font-semibold text-rice backdrop-blur-sm transition-colors hover:bg-green-deep"
        >
          {playing ? (
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          )}
          {playing ? "Pause film" : "Play film"}
        </button>
      </div>
      <figcaption className="mt-3 hidden px-5 text-xs text-rice/75 sm:block sm:px-0">AI-generated illustration of a Sadya, not a photograph of Sreehari&apos;s food.</figcaption>
    </figure>
  );
}
