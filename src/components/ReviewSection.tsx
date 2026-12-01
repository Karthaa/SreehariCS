import { business, reviewWriteHref } from "@/content/business";
import { experienceIntro } from "@/content/reviews";
import { testimonials } from "@/content/occasions";
import ReviewCarousel from "./ReviewCarousel";
import { ArrowIcon } from "./icons";

/**
 * Two clearly separate parts:
 * 1. "The Sreehari Experience": Sreehari's own words, in a carousel.
 * 2. "On Google": genuine customer feedback, word for word with its source, and
 *    the Read / Write Google Review actions.
 */
export default function ReviewSection({ headingLevel = "h2", showExperience = true }: { headingLevel?: "h1" | "h2"; showExperience?: boolean }) {
  const H = headingLevel;
  const Sub = headingLevel === "h1" ? "h2" : "h3";
  return (
    <div>
      {showExperience && (
        <>
          <div className="max-w-2xl">
            <p className="eyebrow">Why families choose a planned Sadya</p>
            <H className="mt-4 font-display text-[2.5rem] leading-[1.06] font-semibold text-balance text-green-deep sm:text-[3.25rem]">The Sreehari Experience</H>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft sm:text-[1.2rem]">{experienceIntro}</p>
          </div>
          <div className="mt-10">
            <ReviewCarousel cardHeading={Sub} />
          </div>
        </>
      )}

      <GoogleFeedback headingAs={showExperience ? Sub : H} className={showExperience ? "mt-14" : ""} />
    </div>
  );
}

export function GoogleFeedback({ headingAs = "h3", className = "" }: { headingAs?: "h1" | "h2" | "h3"; className?: string }) {
  const T = headingAs;
  const google = testimonials.filter((t) => t.source === "google");
  return (
    <section aria-labelledby="google-feedback" className={`border border-brass/35 bg-white/70 p-6 sm:p-9 ${className}`}>
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="eyebrow">On Google</p>
          <T id="google-feedback" className="mt-3 font-display text-3xl leading-tight font-semibold text-green-deep sm:text-[2.25rem]">What customers have written</T>
          {google.length > 0 ? (
            <ul className="mt-6 grid gap-6">
              {google.map((t, i) => (
                <li key={i}>
                  <figure className="border-l-2 border-brass/60 pl-5">
                    <blockquote className="font-display text-2xl leading-snug text-green-deep">“{t.quote}”</blockquote>
                    <figcaption className="mt-3 text-sm text-ink-soft">
                      <span className="font-semibold text-green-deep">{t.name}</span>, Google review ·{" "}
                      <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="link">See it on Google<span className="sr-only"> (opens Google Maps)</span></a>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-ink-soft">Read what customers have written about us on Google.</p>
          )}
          <p className="mt-6 text-sm text-ink-soft">Shown word for word, as published on Google. You can read every review, including ratings without comments, on our Google listing.</p>
        </div>
        <div>
          <p className="font-display text-2xl leading-snug text-green-deep">Have you enjoyed a Sreehari Sadya?</p>
          <p className="mt-1 text-ink-soft">We welcome your honest feedback on Google.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" data-track="review-read">
              Read Google Reviews <ArrowIcon />
              <span className="sr-only"> (opens Google Maps)</span>
            </a>
            <a href={reviewWriteHref()} target="_blank" rel="noopener noreferrer" className="btn bg-green-deep text-rice hover:bg-green" data-track="review-write">
              Write a Google Review <ArrowIcon />
              <span className="sr-only"> (opens Google)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
