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
        "Sreehari Pure Vegetarian Catering Service, led by Suresh Kartha, prepares only vegetarian food. That makes us a natural choice when your guests expect a pure vegetarian meal: religious and cultural occasions, family ceremonies, and larger gatherings.",
        "We are based in Ernakulam and cater in Kochi, Perumbavoor and Angamaly. Tell us about the occasion and its customs, the guest count and the venue, and we will talk through the meal with you.",
      ]}
      points={[
        { title: "Only vegetarian", text: "Every dish we prepare is vegetarian, rooted in the traditional Kerala Sadya." },
        { title: "Religious and cultural occasions", text: "Tell us about the occasion and its customs, and we plan the meal around them." },
        { title: "Bulk catering", text: "For larger gatherings and orders, share the guest count and venue, and we will confirm what we can arrange." },
        { title: "Planned with you", text: "Our dishes are recommendations. Add, leave out or ask, and see the quote before you confirm." },
      ]}
      faqs={vegFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/occasions", label: "All occasions we cater for" }, { href: "/areas#ernakulam", label: "Sadya catering across Ernakulam" }, { href: "/about", label: "About Sreehari and Suresh Kartha" }]}
    />
  );
}
