/** What a customer can share when enquiring. Nothing here is required. */
const items = [
  ["The occasion", "Wedding, Onam, a family function or another gathering."],
  ["Date and serving time", "Even a rough date helps us check availability."],
  ["Venue or area", "The hall, home or locality where the meal is served."],
  ["Approximate guests", "A rough number is enough to begin."],
  ["Dishes you have in mind", "Favourites, anything to leave out, or simply “traditional”."],
  ["Help on the day", "Serving staff, paper rolls, glasses or cleaning, if needed."],
];

export default function EnquiryChecklist({ className = "", title = "Helpful to share" }: { className?: string; title?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 border-t border-brass/35">
        {items.map(([t, d]) => (
          <li key={t} className="grid grid-cols-[1.1rem_1fr] gap-3 border-b border-brass/20 py-3.5">
            <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 text-brass" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>
              <span className="block font-semibold text-green-deep">{t}</span>
              <span className="block text-[0.95rem] leading-relaxed text-ink-soft">{d}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">Not sure about some of these yet? Send what you know; we can work out the rest together.</p>
    </div>
  );
}
