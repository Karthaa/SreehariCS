import { business } from "@/content/business";

/** The business address, exactly as the owner gave it, with real line breaks. */
export default function Address({ className = "" }: { className?: string }) {
  return (
    <address className={`not-italic ${className}`}>
      {business.address.display.map((l, i) => (
        <span key={l}>{i > 0 && <br />}{l}</span>
      ))}
    </address>
  );
}

/** Compact "where we are" block with the address and a Google Maps link. */
export function AddressCard({ className = "" }: { className?: string }) {
  return (
    <div className={`border-t border-brass/40 pt-5 ${className}`}>
      <p className="eyebrow">Where we are</p>
      <p className="mt-3 font-display text-xl font-semibold text-green-deep">{business.name}</p>
      <Address className="mt-1 leading-relaxed text-ink-soft" />
      <p className="mt-3"><a href={business.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">Open in Google Maps<span className="sr-only"> (opens Google Maps)</span></a></p>
    </div>
  );
}
