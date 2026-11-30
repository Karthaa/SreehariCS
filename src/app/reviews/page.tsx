import { PageHero, Section } from "@/components/Section";
import ReviewsPanel from "@/components/ReviewsPanel";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Customer Reviews",
  description: "Read Google reviews of Sreehari Pure Vegetarian Catering Service, or leave your own review.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="In our guests' words" lead="We show only genuine feedback. Read what customers have written on Google, or share your own experience." />
      <Section tone="white"><ReviewsPanel /></Section>
      <CtaBand />
    </>
  );
}
