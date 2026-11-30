"use client";

import { useState } from "react";
import { business, whatsappLink } from "@/content/business";
import { PinIcon, WhatsAppIcon, ArrowIcon } from "./icons";

/**
 * Location section. The Google map iframe only loads when the visitor asks
 * for it, so it never slows the page. Without an embed code configured, the
 * section links to the verified Google Maps profile instead.
 */
export default function FindUs() {
  const [load, setLoad] = useState(false);
  const embed = business.google.mapEmbedSrc;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
      <div className="flex flex-col rounded-3xl bg-white p-7 shadow-[0_30px_60px_-45px_rgba(8,61,39,.5)] sm:p-9">
        <div className="flex items-start gap-4">
          <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green/10 text-green"><PinIcon /></span>
          <div>
            <p className="font-display text-2xl font-semibold text-green-deep">{business.name}</p>
            <address className="mt-2 not-italic leading-relaxed text-ink-soft">
              {business.address.lines.map((l) => (<span key={l} className="block">{l}</span>))}
              <span className="block">{business.address.region}</span>
            </address>
          </div>
        </div>
        <p className="mt-6 leading-relaxed text-ink-soft">{business.serviceAreaText}</p>
        {business.hours && <p className="mt-3 text-ink-soft"><strong className="text-green-deep">Enquiries:</strong> {business.hours}</p>}
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:flex-wrap">
          <a href={business.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-green px-5 py-2.5 font-semibold text-white hover:bg-green-deep" data-track="directions">
            Get directions <ArrowIcon />
            <span className="sr-only"> (opens Google Maps)</span>
          </a>
          <a href={whatsappLink("Namaskaram, I would like to enquire about Sadya catering from Sreehari.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-green/25 px-5 py-2.5 font-semibold text-green-deep hover:bg-green hover:text-white" data-track="whatsapp">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-green-deep">
        {embed && load ? (
          <iframe
            src={embed}
            title={`Map showing ${business.name}`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0">
            <MapArt />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brass text-white shadow-lg"><PinIcon className="h-7 w-7" /></span>
              <p className="max-w-xs font-display text-2xl text-rice">Find Sreehari on Google Maps</p>
              {embed ? (
                <button type="button" onClick={() => setLoad(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rice px-5 py-2.5 font-semibold text-green-deep hover:bg-white">
                  Show the map here
                </button>
              ) : (
                <a href={business.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rice px-5 py-2.5 font-semibold text-green-deep hover:bg-white" data-track="maps">
                  Open in Google Maps <ArrowIcon />
                </a>
              )}
              {embed && <p className="text-xs text-rice/60">Loads Google Maps, which may set its own cookies.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MapArt() {
  return (
    <svg className="h-full w-full" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="400" fill="#0a4a2f" />
      <g stroke="#e3cf98" strokeOpacity=".14" fill="none">
        {Array.from({ length: 12 }, (_, i) => (<path key={i} d={`M0 ${i * 36} C 150 ${i * 36 + 30} 300 ${i * 36 - 30} 600 ${i * 36 + 10}`} />))}
      </g>
      <path d="M-20 300 C 120 250 220 330 340 260 S 520 200 620 230" stroke="#3f8f45" strokeOpacity=".5" strokeWidth="26" fill="none" />
      <path d="M80 -10 C 120 120 200 180 210 410" stroke="#faf7ef" strokeOpacity=".16" strokeWidth="7" fill="none" />
      <path d="M-10 140 C 200 150 380 120 610 170" stroke="#faf7ef" strokeOpacity=".16" strokeWidth="5" fill="none" />
      <path d="M420 -10 C 400 120 450 250 380 410" stroke="#faf7ef" strokeOpacity=".12" strokeWidth="4" fill="none" />
    </svg>
  );
}
