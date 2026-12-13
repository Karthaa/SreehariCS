"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { business, whatsappLink } from "@/content/business";
import { occasions } from "@/content/occasions";
import { packages, addOns } from "@/content/packages";
import { WhatsAppIcon } from "./icons";
import { track } from "@/lib/track";

type Fields = {
  date: string;
  venue: string;
  guests: string;
  name: string;
  occasion: string;
  pkg: string;
  addOns: string[];
  notes: string;
};

const empty: Fields = { date: "", venue: "", guests: "", name: "", occasion: "", pkg: "", addOns: [], notes: "" };
const MAX_GUESTS = 10000; // sanity check only; it does not describe capacity

/** ISO yyyy-mm-dd to DD/MM/YYYY. */
export function formatDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

/** Builds the WhatsApp text. Always non-empty; optional lines only appear when filled. */
export function buildEnquiryMessage(f: Fields) {
  const occ = occasions.find((o) => o.id === f.occasion)?.name;
  const pkg = packages.find((p) => p.id === f.pkg)?.name;
  const extras = addOns.filter((a) => f.addOns.includes(a.id)).map((a) => a.name);
  const lines = ["Namaskaram, I would like to enquire about Sadya catering from Sreehari.", ""];
  lines.push(`Event date: ${formatDate(f.date)}`);
  lines.push(`Venue / area: ${f.venue.trim()}`);
  lines.push(`Approximate guests: ${Number(f.guests)}`);
  if (f.name.trim()) lines.push(`Name: ${f.name.trim()}`);
  if (occ) lines.push(`Occasion: ${occ}`);
  if (pkg) lines.push(`Menu preference: ${pkg}`);
  if (extras.length) lines.push(`Serving support: ${extras.join(", ")}`);
  if (f.notes.trim()) lines.push(`Additional requirements: ${f.notes.trim()}`);
  lines.push("", "(Sent from the Sreehari website)");
  return lines.join("\n");
}

export default function EnquiryForm({ defaultOccasion = "", defaultPackage = "", className = "" }: { defaultOccasion?: string; defaultPackage?: string; className?: string }) {
  const uid = useId();
  const [f, setF] = useState<Fields>({ ...empty, occasion: defaultOccasion, pkg: defaultPackage });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    const q = new URLSearchParams(window.location.search);
    const occ = q.get("occasion");
    const pkg = q.get("package");
    setF((prev) => ({
      ...prev,
      occasion: occ && occasions.some((o) => o.id === occ) ? occ : prev.occasion,
      pkg: pkg && packages.some((p) => p.id === pkg) ? pkg : prev.pkg,
    }));
  }, []);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
    setSentUrl(null);
  };

  function validate() {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.date) e.date = "Please choose the event date.";
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) e.date = "Please enter a valid date (DD/MM/YYYY).";
    else if (today && f.date < today) e.date = "This date has already passed. Please choose a future date.";
    if (!f.venue.trim()) e.venue = "Please tell us the venue or area.";
    const g = f.guests.trim();
    if (!g) e.guests = "Please give an approximate number of guests.";
    else if (!/^\d+$/.test(g) || Number(g) < 1) e.guests = "Please enter the number of guests as a whole number, for example 150.";
    else if (Number(g) > MAX_GUESTS) e.guests = "Please check the number of guests.";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (["date", "venue", "guests"] as const).find((k) => e[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const url = whatsappLink(buildEnquiryMessage(f));
    setSentUrl(url);
    track("enquiry_submit", { occasion: f.occasion || "not_specified" });
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) window.location.href = url;
  }

  const field = "mt-2 block w-full rounded-md border border-green/25 bg-rice/40 px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,.04)] placeholder:text-ink-soft/90 focus:border-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-green/20 aria-[invalid=true]:border-[#a3321f]";
  const label = "block text-sm font-semibold text-green-deep";
  const hint = "mt-1 block text-sm text-ink-soft";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm font-medium text-[#a3321f]">{errors[k]}</p>
    ) : null;
  const aria = (k: keyof Fields, hintId?: string) => ({
    id: `${uid}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [errors[k] ? `${uid}-${k}-err` : "", hintId ?? ""].filter(Boolean).join(" ") || undefined,
  });
  const errCount = Object.values(errors).filter(Boolean).length;

  return (
    <form onSubmit={onSubmit} noValidate className={`kasavu-panel self-start p-5 sm:p-10 ${className}`} aria-label="Sadya enquiry" data-mobilebar-hide>
      <div role="alert" aria-live="assertive">
        {errCount > 0 && (
          <p className="mb-6 rounded-md border border-[#a3321f]/30 bg-[#a3321f]/5 px-4 py-3 text-sm font-medium text-[#a3321f]">
            Please check {errCount === 1 ? "the highlighted field" : `the ${errCount} highlighted fields`} below.
          </p>
        )}
      </div>

      <fieldset>
        <legend className="font-display text-2xl font-semibold text-green-deep">Your event</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-occasion`} className={label}>Occasion <span className="font-normal text-ink-soft">(optional)</span></label>
            <select {...aria("occasion")} className={field} value={f.occasion} onChange={(e) => set("occasion", e.target.value)}>
              <option value="">Not specified</option>
              {occasions.map((o) => (<option key={o.id} value={o.id}>{o.name}</option>))}
            </select>
          </div>
          <div>
            <label htmlFor={`${uid}-date`} className={label}>Event date <span className="font-normal text-ink-soft">(required)</span></label>
            <span id={`${uid}-date-hint`} className={hint}>Shown as DD/MM/YYYY in your message.</span>
            <input {...aria("date", `${uid}-date-hint`)} type="date" required min={today || undefined} className={field} value={f.date} onChange={(e) => set("date", e.target.value)} />
            {err("date")}
          </div>
          <div>
            <label htmlFor={`${uid}-venue`} className={label}>Venue or area <span className="font-normal text-ink-soft">(required)</span></label>
            <input {...aria("venue")} required className={field} placeholder="Hall name or locality" value={f.venue} onChange={(e) => set("venue", e.target.value)} />
            {err("venue")}
          </div>
          <div>
            <label htmlFor={`${uid}-guests`} className={label}>Approximate guests <span className="font-normal text-ink-soft">(required)</span></label>
            <span id={`${uid}-guests-hint`} className={hint}>A rough number is fine.</span>
            <input {...aria("guests", `${uid}-guests-hint`)} type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" required className={field} placeholder="e.g. 150" value={f.guests} onChange={(e) => set("guests", e.target.value.replace(/[^\d]/g, ""))} />
            {err("guests")}
          </div>
        </div>
      </fieldset>

      <details className="group mt-9 border-t border-brass/20 pt-6" open={Boolean(f.name || f.pkg || f.addOns.length || f.notes) || undefined}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl font-semibold text-green-deep [&::-webkit-details-marker]:hidden">
          <span>Add more details <span className="text-base font-normal text-ink-soft">(optional)</span></span>
          <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-brass transition-transform duration-200 group-open:rotate-45" aria-hidden="true"><path d="M10 3v14M3 10h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </summary>
        <p className="mt-1 text-sm text-ink-soft">Your name, menu preference, serving help and any other requirements.</p>
      <fieldset className="mt-2">
        <legend className="sr-only">More details (optional)</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-name`} className={label}>Your name</label>
            <input {...aria("name")} className={field} autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div>
            <label htmlFor={`${uid}-pkg`} className={label}>Menu preference</label>
            <select id={`${uid}-pkg`} className={field} value={f.pkg} onChange={(e) => set("pkg", e.target.value)}>
              <option value="">Not sure yet</option>
              {packages.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
            </select>
          </div>
          <fieldset className="sm:col-span-2">
            <legend className={label}>Serving support</legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {addOns.map((a) => {
                const checked = f.addOns.includes(a.id);
                return (
                  <label key={a.id} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-[0.95rem] transition-colors ${checked ? "border-green bg-green/5 text-green-deep" : "border-green/15 text-ink-soft hover:border-green/40"}`}>
                    <input type="checkbox" className="h-5 w-5 accent-[#0b6640]" checked={checked} onChange={() => set("addOns", checked ? f.addOns.filter((x) => x !== a.id) : [...f.addOns, a.id])} />
                    {a.name}
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-notes`} className={label}>Additional requirements</label>
            {/* unslop-anything-ignore placeholder-label */}
            <textarea id={`${uid}-notes`} rows={3} className={field} placeholder="Dishes to add or leave out, serving time, anything we should know" value={f.notes} onChange={(e) => set("notes", e.target.value)} />
          </div>
        </div>
      </fieldset>
      </details>

      <button type="submit" className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-[0_6px_16px_-8px_rgba(0,0,0,.35)] transition-colors hover:bg-green-deep sm:w-auto" data-track="whatsapp-form">
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      <p className="mt-5 border-t border-brass/20 pt-4 text-sm leading-relaxed text-ink-soft">
        This opens WhatsApp with your message ready to send to {business.whatsapp.display}. Your enquiry reaches us only when you press <strong>Send</strong> in WhatsApp. Nothing is stored on this website.
      </p>
      <div aria-live="polite">
        {sentUrl && (
          <p className="mt-3 rounded-md bg-rice-deep px-4 py-3 text-sm text-green-deep">
            WhatsApp should now be open with your message. Please press <strong>Send</strong> there. If it did not open, <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">open WhatsApp again</a>.
          </p>
        )}
      </div>
    </form>
  );
}
