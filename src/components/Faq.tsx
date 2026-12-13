import { faqs as siteFaqs, type FaqItem } from "@/content/faq";
import JsonLd from "./JsonLd";

/** Questions and answers as native disclosures: keyboard and screen-reader friendly with no script. */
export default function Faq({ items = siteFaqs, withJsonLd = true }: { items?: FaqItem[]; withJsonLd?: boolean }) {
  const faqs = items;
  return (
    <div className="faq">
      {withJsonLd && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
      <ul className="border-t border-brass/40">
        {faqs.map((f) => (
          <li key={f.q} className="border-b border-brass/25">
            <details className="group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-5 font-display text-[1.45rem] leading-snug font-semibold text-green-deep hover:text-green sm:text-[1.6rem]">
                {f.q}
                <svg viewBox="0 0 20 20" className="faq-mark h-5 w-5 shrink-0 text-brass" aria-hidden="true"><path d="M10 3v14M3 10h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </summary>
              <p className="max-w-3xl pb-6 text-lg leading-relaxed text-ink-soft">{f.rich ?? f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
