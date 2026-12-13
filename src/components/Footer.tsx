import Link from "next/link";
import Logo from "./Logo";
import { business, whatsappLink, defaultEnquiryMessage, reviewWriteHref } from "@/content/business";
import { nav } from "@/content/nav";

const catering = [
  { href: "/kerala-sadya-catering", label: "Sadya catering in Ernakulam" },
  { href: "/wedding-catering", label: "Wedding catering" },
  { href: "/onam-sadya-catering", label: "Onam Sadya" },
  { href: "/housewarming-catering", label: "Housewarming" },
  { href: "/family-function-catering", label: "Family functions" },
  { href: "/pure-vegetarian-catering", label: "Pure vegetarian catering" },
  { href: "/areas", label: "Areas we cater in" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-green-deep text-rice">
      <div className="kasavu" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-sm bg-white p-3 outline outline-1 outline-offset-4 outline-brass-light/40">
            <Logo className="h-20 w-auto" />
          </div>
          <p className="mt-6 font-display text-2xl text-rice">{business.name}</p>
          <p className="mt-1 text-brass-light">{business.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-rice/70">{business.positioning}, {business.market}.</p>
        </div>
        <div>
          <p className="eyebrow !text-brass-light">Explore</p>
          <ul className="mt-3 text-rice/85">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">{n.label}</Link></li>
            ))}
            <li><Link href="/reviews" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Reviews</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-brass-light">Catering</p>
          <ul className="mt-3 text-rice/85">
            {catering.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-brass-light">Contact</p>
          <address className="mt-4 space-y-1 not-italic text-rice/85">
            <p>
              {business.address.display.map((l, i) => (<span key={l}>{i > 0 && <br />}{l}</span>))}
            </p>
            <p>
              <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4" data-track="whatsapp">WhatsApp {business.whatsapp.display}</a>
            </p>
            {business.callsEnabled && <p>
              <a href={`tel:${business.phone.tel}`} className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Call {business.phone.display}</a>
            </p>}
            <p>
              <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center break-all hover:text-white hover:underline underline-offset-4">{business.email}</a>
            </p>
            <p>
              <a href={business.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Find us on Google Maps</a>
            </p>
            {business.hours && <p className="text-rice">{business.hours}</p>}
            <p className="text-sm text-rice/75">FSSAI Reg. No. {business.fssaiReg}</p>
            <p className="flex flex-wrap gap-x-5 text-sm text-rice/75">
              <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Google reviews</a>
              <a href={reviewWriteHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Write a review</a>
              {business.social.facebook && <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">Facebook</a>}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-rice/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-rice/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {business.name}. Owner: {business.owner.name}.</p>
          <p className="flex flex-col gap-x-6 sm:flex-row sm:items-center">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">Privacy</Link>
            <span className="max-w-md">Images marked “AI illustration” are AI-generated, not photographs. Photos without that label are from real Sreehari services.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
