import { business, reviewWriteHref } from "@/content/business";
import { testimonials } from "@/content/occasions";
import { ArrowIcon } from "./icons";

/**
 * Customer feedback. Shows only genuine testimonials added to
 * content/occasions.ts with the customer's permission. No ratings or counts
 * are displayed here; visitors read those on Google directly.
 */
export default function ReviewsPanel({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
      <div>
        <p className="eyebrow">Reviews</p>
        {testimonials.length > 0 ? (
          <ul className="mt-6 grid gap-8">
            {testimonials.map((t, i) => (
              <li key={i} className="border-l border-brass/50 pl-6">
                <blockquote className="font-display text-2xl leading-snug text-green-deep">“{t.quote}”</blockquote>
                <p className="mt-3 text-sm text-ink-soft">
                  {t.name}{t.occasion ? `, ${t.occasion}` : ""}{t.source === "google" ? " · Google review" : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <H className="mt-4 font-display text-4xl leading-tight font-semibold text-balance text-green-deep sm:text-[2.75rem]">Have you enjoyed a Sreehari Sadya?</H>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">
              Families choose a caterer on the word of other families. If we have served at your occasion, a few lines on Google would mean a great deal to us.
            </p>
          </>
        )}
      </div>
      <div className="border-t border-brass/40">
        <a href={reviewWriteHref()} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-brass/40 py-5 text-green-deep" data-track="review-write">
          <span>
            <span className="block font-display text-2xl font-semibold group-hover:text-green">Review us on Google</span>
            <span className="block text-sm text-ink-soft">{business.google.reviewWriteUrl ? "Opens the Google review form" : "Opens our Google Business Profile"}</span>
          </span>
          <ArrowIcon className="h-5 w-5 text-brass transition-transform group-hover:translate-x-1" />
        </a>
        <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-brass/40 py-5 text-green-deep" data-track="review-read">
          <span>
            <span className="block font-display text-2xl font-semibold group-hover:text-green">Read our Google reviews</span>
            <span className="block text-sm text-ink-soft">See what customers have written on Google Maps</span>
          </span>
          <ArrowIcon className="h-5 w-5 text-brass transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
