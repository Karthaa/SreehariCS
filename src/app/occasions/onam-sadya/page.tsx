import OccasionPage from "@/components/OccasionPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Onam Sadya Catering in Ernakulam",
  description: "Book a traditional Onam Sadya in Ernakulam from Sreehari: pure vegetarian, 22 dishes on banana leaf, for families, associations and workplaces.",
  path: "/occasions/onam-sadya",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="onam"
      eyebrow="Onam Sadya"
      title="Onam Sadya catering in Ernakulam"
      ml="ഓണസദ്യ"
      lead="Celebrate Onam with a full traditional leaf for your family, residents' association or workplace."
      message="Namaskaram, I would like to book an Onam Sadya from Sreehari."
      points={[
        { title: "The full festival leaf", text: "Rice, parippu, sambar, avial, olan, kaalan, thoran, pickles, upperi, pappadam, pazham and pradhaman." },
        { title: "Book early", text: "Send your date and guest count as early as you can, so we can confirm availability for the festival days." },
        { title: "For families and groups", text: "Tell us your guest count and venue, and we will quote for it." },
        { title: "Serving help on request", text: "Serving staff, glasses and cleaning assistance can be arranged." },
      ]}
    />
  );
}
