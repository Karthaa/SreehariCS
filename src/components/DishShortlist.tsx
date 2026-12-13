"use client";

import { useMemo, useState } from "react";
import { dishes, dishById, categoryLabels, categoryNotes, type DishCategory } from "@/content/menu";
import { whatsappLink } from "@/content/business";
import { WhatsAppIcon } from "./icons";

const order: DishCategory[] = ["rice", "curry", "side", "pickle", "crisp", "fruit", "payasam", "drink"];

export function shortlistMessage(ids: string[], extra: string) {
  const lines = ["Namaskaram, I would like to discuss a Sadya with Sreehari."];
  if (ids.length) {
    lines.push("", "Dishes I am interested in:", ...ids.map((id) => `- ${dishById[id]?.en ?? id}`));
  } else {
    lines.push("", "I have not chosen dishes yet and would like your recommendations.");
  }
  if (extra.trim()) lines.push("", `Other requests: ${extra.trim()}`);
  lines.push("", "(Sent from the Sreehari website)");
  return lines.join("\n");
}

/**
 * Optional dish shortlist. No prices, no cart: it simply prepares a WhatsApp
 * message. Enquiring without choosing anything works too.
 */
export default function DishShortlist() {
  const [picked, setPicked] = useState<string[]>([]);
  const [extra, setExtra] = useState("");
  const has = (id: string) => picked.includes(id);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  // Keep the shortlist in menu order, whatever order dishes were added in.
  const ordered = useMemo(() => dishes.filter((d) => picked.includes(d.id)).map((d) => d.id), [picked]);
  const href = whatsappLink(shortlistMessage(ordered, extra));

  return (
    <div className="grid gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:items-start">
      <div>
        <p className="mb-8 text-ink-soft lg:hidden">
          Tap <strong className="text-green-deep">Add</strong> on any dish you would like to discuss.{" "}
          <a href="#shortlist" className="link">Your shortlist ({ordered.length})</a>
        </p>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {order.map((cat) => {
            const list = dishes.filter((x) => x.category === cat);
            if (!list.length) return null;
            return (
              <section key={cat} aria-labelledby={`cat-${cat}`}>
                <div className="border-b border-brass/40 pb-3">
                  <h2 id={`cat-${cat}`} className="font-display text-3xl font-semibold text-green-deep">{categoryLabels[cat]}</h2>
                  <p className="mt-1 text-sm text-ink-soft">{categoryNotes[cat]}</p>
                </div>
                <ul className="divide-y divide-green/10">
                  {list.map((x) => {
                    const on = has(x.id);
                    return (
                      <li key={x.id} className="grid grid-cols-[1fr_auto] items-center gap-4 py-4">
                        <div>
                          <p className="text-[1.05rem] font-semibold text-green-deep">{x.en}</p>
                          <p lang="ml" className="text-[0.95rem] text-brass">{x.ml}</p>
                          <p className="mt-0.5 text-[0.95rem] leading-relaxed text-ink-soft">{x.description}</p>
                          {x.alternativeTo && dishById[x.alternativeTo] && (
                            <p className="mt-1 text-sm text-brass">On our menu as an alternative to {dishById[x.alternativeTo].en}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggle(x.id)}
                          aria-pressed={on}
                          aria-label={on ? `Remove ${x.en} from your shortlist` : `Add ${x.en} to your shortlist`}
                          className={`inline-flex min-h-11 min-w-[5.5rem] items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${on ? "border-green bg-green text-white hover:bg-green-deep" : "border-green-deep/30 bg-white text-green-deep hover:border-green-deep"}`}
                        >
                          {on ? (
                            <><svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>Added</>
                          ) : (
                            <><span aria-hidden="true">+</span> Add</>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <aside id="shortlist" data-mobilebar-hide aria-labelledby="shortlist-title" className="kasavu-panel scroll-mt-24 p-6 sm:p-8 lg:sticky lg:top-28">
        <p className="eyebrow">Optional</p>
        <h2 id="shortlist-title" className="mt-3 font-display text-3xl font-semibold text-green-deep">Your shortlist</h2>
        <p className="mt-1 text-sm text-ink-soft" aria-live="polite">
          {ordered.length === 0 ? "No dishes chosen yet. You can still enquire without choosing." : `${ordered.length} ${ordered.length === 1 ? "dish" : "dishes"} chosen to discuss.`}
        </p>
        {ordered.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {ordered.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => toggle(id)}
                  aria-label={`Remove ${dishById[id].en} from your shortlist`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-rice-deep px-3.5 text-sm font-medium text-green-deep hover:bg-green-deep/10"
                >
                  {dishById[id].en}
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </button>
              </li>
            ))}
          </ul>
        )}
        <label htmlFor="shortlist-extra" className="mt-6 block text-sm font-semibold text-green-deep">Dishes not listed, or anything to leave out (optional)</label>
        <textarea
          id="shortlist-extra"
          rows={3}
          value={extra}
          onChange={(e) => setExtra(e.target.value)}
          placeholder="For example: a second payasam, no pickle"
          className="mt-2 block w-full rounded-md border border-green/25 bg-rice/40 px-4 py-3 text-base text-ink placeholder:text-ink-soft/90 focus:border-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-green/20"
        />
        <a href={href} target="_blank" rel="noopener noreferrer" data-track="whatsapp-shortlist" className="mt-6 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white hover:bg-green-deep">
          <WhatsAppIcon /> Send my shortlist
          <span className="sr-only"> on WhatsApp</span>
        </a>
        <p className="mt-3 text-sm leading-relaxed text-ink">Sending your shortlist is an enquiry, not a booking. We check your date, agree the dishes with you and send a quote before anything is confirmed.</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">WhatsApp opens with your message ready. Press <strong>Send</strong> in WhatsApp to reach us. Nothing is stored on this website.</p>
        {ordered.length > 0 && (
          <button type="button" onClick={() => setPicked([])} className="mt-4 min-h-11 text-sm font-semibold text-green underline underline-offset-4 hover:text-green-deep">Clear shortlist</button>
        )}
      </aside>
    </div>
  );
}
