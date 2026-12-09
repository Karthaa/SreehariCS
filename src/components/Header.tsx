"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { whatsappLink, defaultEnquiryMessage, business } from "@/content/business";
import { WhatsAppIcon } from "./icons";
import { nav } from "@/content/nav";


export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  // Closing because a page link was followed: don't pull focus back to the button.
  useEffect(() => { wasOpen.current = false; setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // While the menu is open, keep keyboard and screen-reader focus inside it.
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el?.toggleAttribute("inert", open));
    if (open) {
      panelRef.current?.querySelector<HTMLElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
      document.addEventListener("keydown", onKey);
      wasOpen.current = true;
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
        behind.forEach((el) => el?.removeAttribute("inert"));
      };
    }
    if (wasOpen.current) { toggleRef.current?.focus(); wasOpen.current = false; }
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-brass/20 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-green-deep focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="shrink-0" aria-label={`${business.name}, home`}>
          <Logo className="h-[58px] w-auto" priority />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {nav.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[0.92rem] font-medium transition-colors xl:px-3.5 xl:text-[0.94rem] ${active ? "text-green-deep bg-rice-deep" : "text-ink-soft hover:text-green-deep"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(defaultEnquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp"
            className="press hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-deep sm:inline-flex"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" /> Get a quote<span className="sr-only"> on WhatsApp</span>
          </a>
          {/* Phones: the same action as a compact button, so WhatsApp is one tap away on every page. */}
          <a
            href={whatsappLink(defaultEnquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp"
            className="press inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-whatsapp px-3.5 text-sm font-semibold text-white hover:bg-green-deep sm:hidden"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" /> Quote<span className="sr-only"> on WhatsApp</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-green-deep hover:bg-rice-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div id="mobile-nav" ref={panelRef} className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto bg-rice lg:hidden">
          <nav aria-label="Mobile" className="px-6 py-6">
            <ul className="divide-y divide-green/10">
              <li><Link href="/" className="block py-4 font-display text-2xl text-green-deep">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block py-4 font-display text-2xl text-green-deep" aria-current={pathname === n.href ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/reviews" className="block py-4 font-display text-2xl text-green-deep">Reviews</Link></li>
            </ul>
            <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="mt-8 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 font-semibold text-white">
              <WhatsAppIcon /> Get a catering quote<span className="sr-only"> on WhatsApp</span>
            </a>
            <a href={`tel:${business.phone.tel}`} className="mt-3 flex items-center justify-center gap-2 rounded-full border border-green/25 px-6 py-4 font-semibold text-green-deep">
              Call {business.phone.display}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
