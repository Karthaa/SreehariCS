import Link from "next/link";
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
        "Sreehari caters pure vegetarian Kerala Sadya on banana leaf for housewarmings (gruhapravesham, or paalu kaachal) across Ernakulam district, including Kochi, Aluva, Perumbavoor and Angamaly.",
        <>Tell us the ceremony time, where the meal will be served and roughly how many guests you expect. We plan the dishes and serving with you and send a quote before anything is agreed. Pick the dishes for the housewarming leaf from <Link href="/sadya" className="link">the Sadya dishes we commonly prepare</Link>.</>,
      ]}
      points={[
        { title: "Around the ceremony", text: "We plan the serving around your ceremony time, so the meal is ready when guests sit down." },
        { title: "Your choice of dishes", text: "Start with our recommended dishes, add favourites or leave out what your family would rather not have." },
        { title: "Help on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "A quote before you confirm", text: "Quoted for your guest count, dishes and venue, so there are no surprises." },
      ]}
      faqs={housewarmingFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/family-function-catering", label: "Family functions and birthdays" }, { href: "/areas#ernakulam", label: "Areas we cater in: Kochi, Aluva, Perumbavoor, Angamaly" }, { href: "/packages", label: "How arrangements and quotes work" }]}
    />
  );
}
