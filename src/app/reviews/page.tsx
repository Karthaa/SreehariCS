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
      <PageHero eyebrow="Reviews" title="What our guests say" lead="We only show genuine feedback. Read our reviews on Google, or share your own experience." />
      <Section><ReviewsPanel /></Section>
      <CtaBand />
    </>
  );
}
