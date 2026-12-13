import Link from "next/link";
import OccasionPage from "@/components/OccasionPage";
import { vegFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pure Vegetarian Catering in Ernakulam & Kochi | Sreehari",
  absoluteTitle: true,
  description: "Pure vegetarian caterer in Ernakulam and Kochi: traditional Kerala Sadya on banana leaf for religious and cultural occasions, family events and bulk orders.",
  path: "/pure-vegetarian-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId=""
      crumbs={[{ name: "Pure vegetarian catering", path: "/pure-vegetarian-catering" }]}
      title="Pure vegetarian catering in Ernakulam and Kochi"
      ml="ശുദ്ധ സസ്യാഹാരം"
      lead="Everything we prepare is vegetarian, with the traditional Kerala Sadya at its heart."
      message="Namaskaram, I would like to enquire about pure vegetarian catering from Sreehari."
      intro={[
        "Sreehari Pure Vegetarian Catering Service, led by Suresh Kartha, is a pure veg caterer in Ernakulam: every dish we cook is vegetarian, with the traditional Kerala Sadya on banana leaf at the centre. We cater religious and cultural occasions, family ceremonies and larger gatherings where the whole meal must be vegetarian, in Kochi, Aluva, Perumbavoor, Angamaly and across Ernakulam district. If you are looking for veg catering services in Ernakulam or pure veg caterers in Kochi (Cochin), this is all we do.",
        <>Tell us about the occasion and its customs, the guest count and the venue, and we will talk through the meal with you. For ideas, browse <Link href="/sadya" className="link">the Sadya dishes we commonly prepare</Link>.</>,
      ]}
      points={[
        { title: "Religious and cultural occasions", text: "Tell us about the occasion and its customs, and we plan the meal around them." },
        { title: "Bulk catering", text: "Larger gatherings and orders, quoted for your guest count and venue." },
        { title: "Help on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "Planned with you", text: "Our dishes are recommendations. Add, leave out or ask, and see the quote before you confirm." },
      ]}
      faqs={vegFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/occasions", label: "All occasions we cater for" }, { href: "/areas#ernakulam", label: "Areas we cater in: Kochi, Aluva, Perumbavoor, Angamaly" }, { href: "/about", label: "About Sreehari and Suresh Kartha" }]}
    />
  );
}
