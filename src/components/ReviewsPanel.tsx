import { business, reviewWriteHref } from "@/content/business";
import { testimonials } from "@/content/occasions";
import { ArrowIcon } from "./icons";

/**
 * Customer feedback. Shows only genuine testimonials added to
 * content/occasions.ts with the customer's permission. No ratings or counts
 * are displayed here; visitors read those on Google directly.
 */
export default function ReviewsPanel() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div>
        {testimonials.length > 0 ? (
          <ul className="grid gap-5">
            {testimonials.map((t, i) => (
              <li key={i} className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-40px_rgba(8,61,39,.5)]">
                <blockquote className="font-display text-2xl leading-snug text-green-deep">“{t.quote}”</blockquote>
                <p className="mt-4 text-sm text-ink-soft">
                  {t.name}{t.occasion ? `, ${t.occasion}` : ""}{t.source === "google" ? " · Google review" : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-brass/30 bg-white p-8 sm:p-10">
            <p className="font-display text-7xl leading-none text-brass" aria-hidden="true">“</p>
            <p className="mt-6 font-display text-3xl leading-tight text-green-deep sm:text-4xl">Have you enjoyed a Sreehari Sadya?</p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
              Families choose a caterer on the word of other families. If we have served at your occasion, a few lines on Google would mean a great deal to us.
            </p>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4">
        <a href={reviewWriteHref()} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl bg-green px-6 py-5 text-white transition-colors hover:bg-green-deep" data-track="review-write">
          <span>
            <span className="block text-lg font-semibold">Review us on Google</span>
            <span className="block text-sm text-white/75">{business.google.reviewWriteUrl ? "Opens the Google review form" : "Opens our Google Business Profile"}</span>
          </span>
          <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
        <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-green/20 bg-white px-6 py-5 text-green-deep transition-colors hover:border-green" data-track="review-read">
          <span>
            <span className="block text-lg font-semibold">Read our Google Reviews</span>
            <span className="block text-sm text-ink-soft">See what customers have written on Google Maps</span>
          </span>
          <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
