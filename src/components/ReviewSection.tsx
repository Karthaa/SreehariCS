import { business, reviewWriteHref } from "@/content/business";
import ReviewCarousel from "./ReviewCarousel";
import { ArrowIcon } from "./icons";

/** "Kind words and experiences": carousel plus the two Google review actions. */
export default function ReviewSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">Customer feedback</p>
          <H className="mt-4 font-display text-[2.5rem] leading-[1.06] font-semibold text-balance text-green-deep sm:text-[3.25rem]">Kind words and experiences</H>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft sm:text-[1.2rem]">
            Every Sadya is an occasion to bring people together. Discover what customers have shared about their experiences.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <ReviewCarousel cardHeading={headingLevel === "h1" ? "h2" : "h3"} />
      </div>

      <div className="mt-14 grid gap-8 border-t border-brass/40 pt-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="font-display text-2xl leading-snug text-green-deep">Have you enjoyed a Sreehari Sadya?</p>
          <p className="mt-1 text-ink-soft">We welcome your honest feedback on Google.</p>
        </div>
        <div className="flex flex-wrap gap-3">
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
  );
}
