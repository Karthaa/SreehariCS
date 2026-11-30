import Image from "next/image";
import { business } from "@/content/business";
import { Section } from "@/components/Section";
import ReviewSection from "@/components/ReviewSection";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Customer Reviews",
  description: "Kind words and experiences: read Google reviews of Sreehari Pure Vegetarian Catering Service, or share your own honest feedback on Google.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <Section tone="rice">
        <ReviewSection headingLevel="h1" />
      </Section>
      <Section tone="white" tight>
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-center">
          <Image src={business.google.reviewQr} alt="QR code that opens the Google review form for Sreehari" width={220} height={220} className="h-[180px] w-[180px] border border-brass/30 bg-white p-2" />
          <div className="max-w-xl">
            <p className="eyebrow">Review QR code</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-green-deep">Scan to write a Google review</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">Point your phone camera at the code to open the Google review form for {business.name}.</p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              <a href={business.google.reviewQr} download="sreehari-google-review-qr.png" className="link">Download the QR code (PNG)</a>
              <a href={business.google.reviewCard} download="sreehari-google-review-card.png" className="link">Download a printable card (PNG)</a>
            </div>
          </div>
        </div>
      </Section>
      <CtaBand title="Planning a Sadya?" text="Share your date, venue and approximate guest count, and we will talk through the arrangements with you." message="Namaskaram, I would like to check if Sreehari is available for my Sadya date." />
    </>
  );
}
