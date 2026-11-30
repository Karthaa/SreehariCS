import OccasionPage from "@/components/OccasionPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Wedding Sadya Catering in Ernakulam",
  description: "Traditional Kerala wedding Sadya (Kalyana Sadya) catering in Ernakulam by Sreehari. Pure vegetarian, served on banana leaf, with serving staff on request.",
  path: "/occasions/wedding-sadya",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="wedding"
      eyebrow="Wedding Sadya"
      title="Wedding Sadya catering in Ernakulam"
      ml="കല്യാണ സദ്യ"
      lead="The wedding Sadya is the meal your guests remember. We plan it with your family, from the leaf to the last payasam."
      message="Namaskaram, I would like a quote for a wedding Sadya from Sreehari."
      points={[
        { title: "A menu agreed with your family", text: "Use our dishes as a guide, tell us your family's preferences, and we agree the leaf together." },
        { title: "Timed to your muhurtham", text: "Share your ceremony time and we plan the serving around it." },
        { title: "Serving on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "One clear quote", text: "Quoted for your guest count and venue, so you know the cost before you confirm." },
      ]}
    />
  );
}
