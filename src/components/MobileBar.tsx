"use client";

import { useEffect, useState } from "react";
import { business, whatsappLink, defaultEnquiryMessage } from "@/content/business";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Sticky WhatsApp / Call bar on small screens, shown after the first screen and hidden over the enquiry form. */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let formVisible = false;
    const form = document.getElementById("enquire");
    const io = form ? new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }, { threshold: 0.05 }) : null;
    if (form && io) io.observe(form);
    function update() { setShow(window.scrollY > window.innerHeight * 0.7 && !formVisible); }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io?.disconnect(); };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-green/10 bg-white/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="flex gap-3">
        <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp" tabIndex={show ? 0 : -1} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp py-3 font-semibold text-white">
          <WhatsAppIcon /> WhatsApp
        </a>
        <a href={`tel:${business.phone.tel}`} tabIndex={show ? 0 : -1} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-green/25 py-3 font-semibold text-green-deep">
          <PhoneIcon /> Call
        </a>
      </div>
    </div>
  );
}
