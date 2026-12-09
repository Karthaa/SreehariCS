import OccasionPage from "@/components/OccasionPage";
import { housewarmingFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Housewarming Catering in Ernakulam & Kochi | Sreehari",
  absoluteTitle: true,
  description: "Pure vegetarian Kerala Sadya for your housewarming (Grihapravesham) in Ernakulam and Kochi, planned around the ceremony time. Get a catering quote on WhatsApp.",
  path: "/housewarming-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="housewarming"
      crumbs={[{ name: "Occasions", path: "/occasions" }, { name: "Housewarming catering", path: "/housewarming-catering" }]}
      title="Housewarming Sadya catering in Ernakulam and Kochi"
      ml="ഗൃഹപ്രവേശം"
      lead="A Sadya for family and friends on the day you move in, planned around the ceremony time."
      message="Namaskaram, I would like a quote for a housewarming Sadya from Sreehari."
      intro={[
        "A housewarming brings family, neighbours and friends to the new home, and a traditional Sadya is the natural way to welcome them. Sreehari prepares pure vegetarian Kerala Sadya, served on banana leaf, for housewarmings across Ernakulam, including Kochi, Perumbavoor and Angamaly.",
        "Tell us the ceremony time, where the meal will be served and roughly how many guests you expect. We plan the dishes and serving with you and send a quote before anything is agreed.",
      ]}
      points={[
        { title: "Around the ceremony", text: "We plan the serving around your ceremony time, so the meal is ready when guests sit down." },
        { title: "Your choice of dishes", text: "Start with our recommended dishes, add favourites or leave out what your family would rather not have." },
        { title: "Help on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "A quote before you confirm", text: "Quoted for your guest count, dishes and venue, so there are no surprises." },
      ]}
      faqs={housewarmingFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/family-function-catering", label: "Family functions and birthdays" }, { href: "/areas#ernakulam", label: "Sadya catering across Ernakulam" }, { href: "/packages", label: "How arrangements and quotes work" }]}
    />
  );
}
