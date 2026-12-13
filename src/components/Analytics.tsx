"use client";

import { useEffect } from "react";
import { clarityId, gaId, track } from "@/lib/track";

/**
 * Google Analytics 4, only when NEXT_PUBLIC_GA_ID is set. gtag.js is loaded
 * after the page has finished loading and the browser is idle, so it never
 * competes with the page itself. Clicks made before it loads are queued.
 *
 * Counts three enquiry actions:
 * - whatsapp_click: any link to WhatsApp (link_location from data-track);
 * - call_click: any tel: link;
 * - enquiry_submit: sent by EnquiryForm after a valid submit.
 */
export default function Analytics() {
  // Microsoft Clarity, only when NEXT_PUBLIC_CLARITY_ID is set; loaded when idle.
  useEffect(() => {
    if (!clarityId) return;
    const w = window as unknown as { clarity?: { (...a: unknown[]): void; q?: unknown[] } };
    if (!w.clarity) {
      const c = function clarity(...a: unknown[]) {
        (c.q = c.q || []).push(a);
      } as { (...a: unknown[]): void; q?: unknown[] };
      w.clarity = c;
    }
    const load = () => {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
      document.head.appendChild(s);
    };
    const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  }, []);

  useEffect(() => {
    if (!gaId) return;
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // gtag.js reads the arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", gaId);

    const load = () => {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
    };
    const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = a.getAttribute("data-track") || window.location.pathname;
      if (href.startsWith("tel:")) track("call_click", { link_location: where });
      else if (/wa\.me|whatsapp\.com/.test(href)) track("whatsapp_click", { link_location: where });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
