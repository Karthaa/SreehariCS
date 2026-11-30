"use client";

import { useState } from "react";
import SadyaLeaf from "./SadyaLeaf";
import { dishes, dishById, categoryLabels, type DishCategory } from "@/content/menu";

const order: DishCategory[] = ["rice", "curry", "side", "pickle", "crisp", "fruit", "payasam", "drink"];

export default function MenuExplorer() {
  const [sel, setSel] = useState<string | null>("avial");
  const d = sel ? dishById[sel] : null;
  return (
    <div>
      <div className="relative mx-auto max-w-5xl">
        <SadyaLeaf stage={5} interactive selected={sel} onSelect={setSel} className="w-full" title="Interactive illustration of the Sreehari Sadya leaf. Select a dish to see its name." />
        <p className="mt-2 text-center text-xs text-ink-soft">Illustration showing every dish on our menu. Tap a numbered dish to see its name.</p>
      </div>
      <div aria-live="polite" className="mx-auto mt-6 max-w-xl">
        {d && (
          <div className="flex items-center gap-5 rounded-2xl border border-brass/30 bg-white px-6 py-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-deep font-semibold text-rice">{d.number}</span>
            <div>
              <p className="font-display text-2xl font-semibold text-green-deep">{d.en} <span lang="ml" className="ml-2 text-lg font-normal text-brass">{d.ml}</span></p>
              <p className="text-ink-soft">{d.description}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {order.map((cat) => {
          const list = dishes.filter((x) => x.category === cat);
          if (!list.length) return null;
          return (
            <div key={cat}>
              <h2 className="eyebrow">{categoryLabels[cat]}</h2>
              <ul className="mt-4 space-y-3">
                {list.map((x) => (
                  <li key={x.id}>
                    <button type="button" onClick={() => setSel(x.id)} aria-pressed={sel === x.id} className={`w-full rounded-xl px-3 py-2 text-left transition-colors ${sel === x.id ? "bg-white shadow-sm" : "hover:bg-white/60"}`}>
                      <span className="flex items-baseline gap-2">
                        <span className="w-6 shrink-0 text-sm text-brass">{x.number}</span>
                        <span>
                          <span className="block font-semibold text-green-deep">{x.en}</span>
                          <span lang="ml" className="block text-sm text-ink-soft">{x.ml}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
