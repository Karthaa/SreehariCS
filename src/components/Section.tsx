import type { ReactNode } from "react";

export function Section({ id, children, className = "", tone = "rice" }: { id?: string; children: ReactNode; className?: string; tone?: "rice" | "deep" | "white" | "green" }) {
  const tones = { rice: "bg-rice", deep: "bg-rice-deep", white: "bg-white", green: "bg-green-deep text-rice" }[tone];
  return (
    <section id={id} className={`${tones} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, ml, lead, align = "left", light = false }: { eyebrow?: string; title: string; ml?: string; lead?: ReactNode; align?: "left" | "center"; light?: boolean }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-brass-light" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-display text-4xl leading-[1.08] font-semibold sm:text-5xl ${light ? "text-rice" : "text-green-deep"}`}>{title}</h2>
      {ml && <p lang="ml" className={`mt-2 text-lg ${light ? "text-brass-light" : "text-brass"}`}>{ml}</p>}
      {lead && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-rice/80" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, ml, lead, children }: { eyebrow: string; title: string; ml?: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-green-deep text-rice">
      <LeafPattern />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
        <p className="eyebrow !text-brass-light rise">{eyebrow}</p>
        <h1 className="rise rise-2 mt-4 max-w-3xl font-display text-5xl leading-[1.04] font-semibold sm:text-6xl">{title}</h1>
        {ml && <p lang="ml" className="rise rise-3 mt-3 text-xl text-brass-light">{ml}</p>}
        {lead && <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-rice/80">{lead}</p>}
        {children && <div className="rise rise-4 mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="kasavu" />
    </section>
  );
}

export function LeafPattern() {
  return (
    <svg className="pointer-events-none absolute -right-24 -top-10 h-[130%] w-auto opacity-[0.08]" viewBox="0 0 400 600" aria-hidden="true">
      <path d="M200 10 C60 160 40 420 200 590 C360 420 340 160 200 10Z" fill="none" stroke="#e3cf98" strokeWidth="2" />
      <path d="M200 10 V590" stroke="#e3cf98" strokeWidth="2" />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <path d={`M200 ${60 + i * 36} C 160 ${40 + i * 36} 120 ${50 + i * 36} 90 ${80 + i * 36}`} stroke="#e3cf98" fill="none" />
          <path d={`M200 ${60 + i * 36} C 240 ${40 + i * 36} 280 ${50 + i * 36} 310 ${80 + i * 36}`} stroke="#e3cf98" fill="none" />
        </g>
      ))}
    </svg>
  );
}
