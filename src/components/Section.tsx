import Breadcrumbs from "./Breadcrumbs";
import type { Crumb } from "@/lib/seo";
import { Fragment, type ReactNode } from "react";

export function Section({ id, children, className = "", tone = "rice", tight = false }: { id?: string; children: ReactNode; className?: string; tone?: "rice" | "deep" | "white" | "green"; tight?: boolean }) {
  const tones = { rice: "bg-rice", deep: "bg-rice-deep", white: "bg-white", green: "bg-green-deep text-rice" }[tone];
  return (
    <section id={id} className={`${tones} ${className}`}>
      <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${tight ? "py-12 sm:py-16" : "py-16 sm:py-24"}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, ml, lead, align = "left", light = false, as: Tag = "h2" }: { eyebrow?: string; title: string; ml?: string; lead?: ReactNode; align?: "left" | "center"; light?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-brass-light" : ""} ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>}
      <Tag className={`mt-4 font-display text-[2.5rem] leading-[1.06] font-semibold text-balance sm:text-[3.25rem] ${light ? "text-rice" : "text-green-deep"}`}>{title}</Tag>
      {ml && <p lang="ml" className={`mt-2 text-lg ${light ? "text-brass-light" : "text-brass"}`}>{ml}</p>}
      {lead && <p className={`mt-5 text-lg leading-relaxed sm:text-[1.2rem] ${light ? "text-rice/80" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}

/**
 * Inner-page opening. Ivory, editorial and quiet, framed by a kasavu border,
 * so each page reads as part of one printed piece rather than a stack of
 * dark blocks. (The home page has its own hero, built separately.)
 */
export function PageHero({ eyebrow, title, ml, lead, children, aside, crumbs }: { eyebrow?: string; title: string; ml?: string; lead?: ReactNode; children?: ReactNode; aside?: ReactNode; crumbs?: Crumb[] }) {
  return (
    <section className="relative overflow-hidden border-b border-brass/25 bg-rice">
      <LeafPattern tone="brass" />
      <div className={`relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-20 ${aside ? "lg:grid-cols-[1.2fr_0.8fr] lg:items-end" : ""}`}>
        <div>
          {crumbs && <Breadcrumbs crumbs={crumbs} />}
          {eyebrow && <p className="eyebrow rise mb-5">{eyebrow}</p>}
          <h1 className="max-w-3xl font-display text-[2.9rem] leading-[1.04] font-semibold text-balance text-green-deep sm:text-[4.25rem]" aria-label={title}>
            <MaskWords text={title} />
          </h1>
          {ml && <p lang="ml" className="rise rise-3 mt-3 text-xl text-brass">{ml}</p>}
          {lead && <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{lead}</p>}
          {children && <div className="rise rise-4 mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="rise rise-4">{aside}</div>}
      </div>
      <div className="kasavu" />
    </section>
  );
}

export function LeafPattern({ tone = "light" }: { tone?: "light" | "brass" }) {
  const stroke = tone === "brass" ? "#86661c" : "#e3cf98";
  return (
    <svg className={`pointer-events-none absolute -right-24 -top-10 h-[130%] w-auto ${tone === "brass" ? "opacity-[0.07]" : "opacity-[0.08]"}`} viewBox="0 0 400 600" aria-hidden="true">
      <path d="M200 10 C60 160 40 420 200 590 C360 420 340 160 200 10Z" fill="none" stroke={stroke} strokeWidth="2" />
      <path d="M200 10 V590" stroke={stroke} strokeWidth="2" />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <path d={`M200 ${60 + i * 36} C 160 ${40 + i * 36} 120 ${50 + i * 36} 90 ${80 + i * 36}`} stroke={stroke} fill="none" />
          <path d={`M200 ${60 + i * 36} C 240 ${40 + i * 36} 280 ${50 + i * 36} 310 ${80 + i * 36}`} stroke={stroke} fill="none" />
        </g>
      ))}
    </svg>
  );
}

/** A fine gold rule with a small centred leaf mark, used to separate editorial passages. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-brass ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-brass/35" />
      <svg viewBox="0 0 24 12" className="h-3 w-6"><path d="M2 6 C7 0 17 0 22 6 C17 12 7 12 2 6Z M2 6 H22" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
      <span className="h-px flex-1 bg-brass/35" />
    </div>
  );
}

/** Splits a heading into words that rise out of their own line masks (see .mask-word). */
export function MaskWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="mask-line" aria-hidden="true">
            <span className="mask-word" style={{ ["--i" as string]: i }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
