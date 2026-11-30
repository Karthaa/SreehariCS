"use client";

import { useEffect, useRef, useState } from "react";
import SadyaLeaf from "./SadyaLeaf";

const steps = [
  { stage: 1, title: "A fresh banana leaf", ml: "തൂശനില", text: "Every Sadya begins with a clean leaf, laid with its tip to the guest's left." },
  { stage: 2, title: "Rice and parippu", ml: "ചോറും പരിപ്പും", text: "Steamed rice fills the lower half of the leaf, with neyy parippu and ghee poured over it." },
  { stage: 3, title: "Curries in their places", ml: "കറികൾ", text: "Kichadi, pachadi, thoran, avial, olan, kaalan and koottukari line the upper edge. Sambar follows on the rice." },
  { stage: 4, title: "Pickles, upperi and pappadam", ml: "അച്ചാറും ഉപ്പേരിയും", text: "At the tip: puli inji, mango and lemon pickle, kaaya and sharkara upperi, pazham and pappadam." },
  { stage: 5, title: "Payasam to finish", ml: "പ്രഥമൻ", text: "Pradhaman, with rasam, moru and chukku vellam to close the meal. The leaf is complete." },
];

/** Scroll-linked serving story. The page scrolls normally; each caption sets the leaf's stage. */
export default function ServingSequence() {
  const [stage, setStage] = useState(1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.stage));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="sticky top-[72px] z-10 -mx-5 self-start border-b border-brass/20 bg-rice-deep px-5 py-3 sm:mx-0 sm:border-0 sm:px-0 lg:top-28 lg:bg-transparent lg:py-0">
        <SadyaLeaf stage={stage} className="mx-auto w-full max-w-[720px] drop-shadow-[0_30px_40px_rgba(8,61,39,.18)]" title="Illustration of the Sadya serving sequence" />
        <p className="mt-2 text-center text-xs text-ink-soft lg:mt-4">Illustration of the serving order. On the day, the leaf is served in the traditional rounds.</p>
      </div>
      <ol className="relative border-t border-brass/35 pb-4 lg:border-t-0 lg:pt-6">
        {steps.map((s, i) => (
          <li
            key={s.stage}
            ref={(el) => { refs.current[i] = el; }}
            data-stage={s.stage}
            className={`border-b border-brass/25 py-6 pl-5 transition-colors duration-500 lg:flex lg:min-h-[30vh] lg:flex-col lg:justify-center lg:border-b-0 lg:border-l lg:py-0 lg:pl-8 ${stage === s.stage ? "border-l-2 border-l-brass lg:border-l-brass" : "border-l-2 border-l-transparent lg:border-l-brass/25"}`}
          >
            <p className="text-sm font-semibold tracking-[0.18em] text-brass">{String(s.stage).padStart(2, "0")}</p>
            <h3 className={`mt-2 font-display text-3xl font-semibold transition-colors lg:text-4xl ${stage >= s.stage ? "text-green-deep" : "text-green-deep/60"}`}>{s.title}</h3>
            <p lang="ml" className="mt-1 text-brass">{s.ml}</p>
            <p className="mt-3 max-w-md leading-relaxed text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
