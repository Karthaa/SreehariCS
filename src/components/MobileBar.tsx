"use client";

import { useEffect, useState } from "react";
import { business, whatsappLink, defaultEnquiryMessage } from "@/content/business";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Sticky WhatsApp / Call bar on small screens. To avoid covering content it:
 * - appears only after the first screen, and only while the visitor scrolls UP
 *   (a sign they are looking for the next step), hiding again as they read on;
 * - never shows over forms, the dish shortlist, the experience carousel or the footer
 *   (anything marked `data-mobilebar-hide`, plus #enquire, #experience and the footer).
 */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>("[data-mobilebar-hide], #enquire, #experience, footer")];
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    }, { threshold: 0 });
    targets.forEach((t) => io.observe(t));
    let lastY = window.scrollY;
    let goingUp = false;
    function update() {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) { goingUp = y < lastY; lastY = y; }
      setShow(y > window.innerHeight * 0.7 && goingUp && visible.size === 0);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io.disconnect(); };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-green/10 bg-white/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="flex gap-3">
        <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp" tabIndex={show ? 0 : -1} className="flex min-h-12 flex-[1.5] items-center justify-center gap-2 rounded-full bg-whatsapp px-3 text-[0.95rem] font-semibold text-white">
          <WhatsAppIcon /> Get a quote<span className="sr-only"> on WhatsApp</span>
        </a>
        {business.callsEnabled && <a href={`tel:${business.phone.tel}`} tabIndex={show ? 0 : -1} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-green/25 text-[0.95rem] font-semibold text-green-deep">
          <PhoneIcon /> Call
        </a>}
      </div>
    </div>
  );
}
