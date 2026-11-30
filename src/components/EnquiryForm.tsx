"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { business, whatsappLink } from "@/content/business";
import { occasions } from "@/content/occasions";
import { packages, addOns } from "@/content/packages";
import { WhatsAppIcon } from "./icons";

type Fields = {
  name: string;
  occasion: string;
  date: string;
  venue: string;
  guests: string;
  pkg: string;
  addOns: string[];
  notes: string;
};

const empty: Fields = { name: "", occasion: "", date: "", venue: "", guests: "", pkg: "", addOns: [], notes: "" };

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}

export function buildEnquiryMessage(f: Fields) {
  const occ = occasions.find((o) => o.id === f.occasion)?.name ?? f.occasion;
  const pkg = packages.find((p) => p.id === f.pkg)?.name ?? (f.pkg || "Not sure yet");
  const extras = addOns.filter((a) => f.addOns.includes(a.id)).map((a) => a.name);
  const lines = [
    "Namaskaram, I would like a Sadya catering quote from Sreehari.",
    "",
    `Name: ${f.name.trim()}`,
    `Occasion: ${occ}`,
    `Event date: ${formatDate(f.date)}`,
    `Venue / area: ${f.venue.trim()}`,
    `Guests: ${f.guests}`,
    `Sadya: ${pkg}`,
  ];
  if (extras.length) lines.push(`Also needed: ${extras.join(", ")}`);
  if (f.notes.trim()) lines.push(`Other requirements: ${f.notes.trim()}`);
  lines.push("", "(Sent from the Sreehari website)");
  return lines.join("\n");
}

export default function EnquiryForm({ defaultOccasion = "", defaultPackage = "" }: { defaultOccasion?: string; defaultPackage?: string }) {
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
  };

  function validate() {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.name.trim()) e.name = "Please tell us your name.";
    if (!f.occasion) e.occasion = "Please choose the occasion.";
    if (!f.date) e.date = "Please choose the event date.";
    else if (today && f.date < today) e.date = "The date is in the past.";
    if (!f.venue.trim()) e.venue = "Please tell us the venue or area.";
    const g = Number(f.guests);
    if (!f.guests || !Number.isFinite(g) || g < 1) e.guests = "Please give an approximate guest count.";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const url = whatsappLink(buildEnquiryMessage(f));
    setSentUrl(url);
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) window.location.href = url;
  }

  const field = "mt-2 block w-full rounded-md border border-green/25 bg-rice/40 px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,.04)] placeholder:text-ink-soft/90 focus:border-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-green/20";
  const label = "block text-sm font-semibold text-green-deep";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm font-medium text-[#a3321f]">{errors[k]}</p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    id: `${uid}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="kasavu-panel p-6 sm:p-10" aria-label="Sadya enquiry">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-name`} className={label}>Your name</label>
          <input {...aria("name")} className={field} autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-occasion`} className={label}>Occasion</label>
          <select {...aria("occasion")} className={field} value={f.occasion} onChange={(e) => set("occasion", e.target.value)}>
            <option value="">Choose…</option>
            {occasions.map((o) => (<option key={o.id} value={o.id}>{o.name}</option>))}
          </select>
          {err("occasion")}
        </div>
        <div>
          <label htmlFor={`${uid}-date`} className={label}>Event date</label>
          <input {...aria("date")} type="date" min={today || undefined} className={field} value={f.date} onChange={(e) => set("date", e.target.value)} />
          {err("date")}
        </div>
        <div>
          <label htmlFor={`${uid}-venue`} className={label}>Venue or area</label>
          <input {...aria("venue")} className={field} placeholder="Hall name or locality" value={f.venue} onChange={(e) => set("venue", e.target.value)} />
          {err("venue")}
        </div>
        <div>
          <label htmlFor={`${uid}-guests`} className={label}>Approximate guests</label>
          <input {...aria("guests")} type="number" inputMode="numeric" min={1} step={1} className={field} placeholder="e.g. 250" value={f.guests} onChange={(e) => set("guests", e.target.value)} />
          {err("guests")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-pkg`} className={label}>Starting point (optional)</label>
          <select id={`${uid}-pkg`} className={field} value={f.pkg} onChange={(e) => set("pkg", e.target.value)}>
            <option value="">Not sure yet</option>
            {packages.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={label}>Also arrange (optional)</legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {addOns.map((a) => {
              const checked = f.addOns.includes(a.id);
              return (
                <label key={a.id} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-[0.95rem] transition-colors ${checked ? "border-green bg-green/5 text-green-deep" : "border-green/15 text-ink-soft hover:border-green/40"}`}>
                  <input
                    type="checkbox"
                    className="h-4.5 w-4.5 accent-[#0b6640]"
                    checked={checked}
                    onChange={() => set("addOns", checked ? f.addOns.filter((x) => x !== a.id) : [...f.addOns, a.id])}
                  />
                  {a.name}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-notes`} className={label}>Other requirements (optional)</label>
          <textarea id={`${uid}-notes`} rows={3} className={field} placeholder="Dish changes, serving time, anything we should know" value={f.notes} onChange={(e) => set("notes", e.target.value)} />
        </div>
      </div>
      <button type="submit" className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_-12px_rgba(18,140,74,.8)] transition-colors hover:bg-green-deep sm:w-auto" data-track="whatsapp-form">
        <WhatsAppIcon /> Send enquiry on WhatsApp
      </button>
      <p className="mt-5 border-t border-brass/20 pt-4 text-sm leading-relaxed text-ink-soft">
        This opens WhatsApp with your details ready to send to {business.whatsapp.display}. Nothing is stored on this website.
      </p>
      <div aria-live="polite">
        {sentUrl && (
          <p className="mt-3 rounded-xl bg-rice-deep px-4 py-3 text-sm text-green-deep">
            WhatsApp should now be open. If it did not open, <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">tap here to continue</a>.
          </p>
        )}
      </div>
    </form>
  );
}
