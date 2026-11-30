"use client";

import { useState } from "react";
import SadyaLeaf from "./SadyaLeaf";
import { dishes, dishById, categoryLabels, categoryNotes, type DishCategory } from "@/content/menu";

const order: DishCategory[] = ["rice", "curry", "side", "pickle", "crisp", "fruit", "payasam", "drink"];

export default function MenuExplorer() {
  const [sel, setSel] = useState<string | null>("avial");
  const d = sel ? dishById[sel] : null;
  return (
    <div>
      <div className="relative mx-auto max-w-5xl">
        <SadyaLeaf stage={5} interactive selected={sel} onSelect={setSel} className="w-full" title="Interactive illustration of a Sadya leaf. Select a dish to read about it." />
        <p className="mt-3 text-center text-xs text-ink-soft">Illustration of where dishes are traditionally placed. Select a dish on the leaf or in the list.</p>
      </div>
      <div aria-live="polite" className="mx-auto mt-8 min-h-[5.5rem] max-w-xl">
        {d && (
          <div className="kasavu-panel px-7 py-5 text-center">
            <p className="font-display text-2xl font-semibold text-green-deep">
              {d.en} <span lang="ml" className="ml-2 text-lg font-normal text-brass">{d.ml}</span>
            </p>
            <p className="mt-1 text-ink-soft">{d.description}</p>
          </div>
        )}
      </div>

      <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {order.map((cat) => {
          const list = dishes.filter((x) => x.category === cat);
          if (!list.length) return null;
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <div className="flex flex-col gap-1 border-b border-brass/40 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 id={`cat-${cat}`} className="font-display text-3xl font-semibold text-green-deep">{categoryLabels[cat]}</h2>
                <p className="text-sm text-ink-soft sm:text-right">{categoryNotes[cat]}</p>
              </div>
              <ul className="divide-y divide-green/10">
                {list.map((x) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => setSel(x.id)}
                      aria-pressed={sel === x.id}
                      className={`group grid w-full gap-x-4 py-4 sm:grid-cols-[1fr_auto] text-left transition-colors ${sel === x.id ? "bg-white/70" : "hover:bg-white/40"} px-2 -mx-2`}
                    >
                      <span>
                        <span className={`block text-[1.05rem] font-semibold ${sel === x.id ? "text-green" : "text-green-deep"}`}>{x.en}</span>
                        <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink-soft">{x.description}</span>
                      </span>
                      <span lang="ml" className="mt-1 text-[0.95rem] text-brass sm:mt-0 sm:max-w-[11rem] sm:pt-0.5 sm:text-right">{x.ml}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
