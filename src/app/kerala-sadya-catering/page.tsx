import OccasionPage from "@/components/OccasionPage";
import { sadyaFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Kerala Sadya Catering in Ernakulam & Kochi | Sreehari",
  absoluteTitle: true,
  description: "Traditional Kerala Sadya catering on banana leaf across Ernakulam, including Kochi, Perumbavoor and Angamaly. Pure vegetarian, dishes agreed with you.",
  path: "/kerala-sadya-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId=""
      crumbs={[{ name: "Kerala Sadya catering", path: "/kerala-sadya-catering" }]}
      title="Kerala Sadya catering in Ernakulam and Kochi"
      ml="സദ്യ"
      lead="A traditional vegetarian Sadya on banana leaf, planned with you for the occasion, the guests and the family's wishes."
      message="Namaskaram, I would like a quote for a Kerala Sadya from Sreehari."
      intro={[
        "The Sadya is what Sreehari does: rice and parippu, sambar, avial, olan, kaalan, thoran, pickles, upperi and pappadam, finished with pradhaman, served in rounds on a fresh banana leaf. Led by Suresh Kartha, we cater from our base in Ernakulam for occasions in Kochi, Perumbavoor and Angamaly.",
        "There is no fixed package. Start with the dishes we commonly prepare, tell us your preferences and the guest count, and we agree the leaf and the serving with you before sending a quote.",
      ]}
      points={[
        { title: "Served on banana leaf", text: "A fresh leaf for each guest, with the dishes served in rounds and payasam to finish." },
        { title: "Dishes agreed with you", text: "Use our menu as a guide, add favourites, or leave out what your family would rather not have." },
        { title: "Help on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "A clear quote", text: "Prepared for your guest count, dishes and venue, and shared before you confirm." },
      ]}
      faqs={sadyaFaqs}
      related={[{ href: "/sadya", label: "See the Sadya menu and make a shortlist" }, { href: "/wedding-catering", label: "Wedding Sadya catering" }, { href: "/onam-sadya-catering", label: "Onam Sadya catering" }, { href: "/areas#ernakulam", label: "Sadya catering across Ernakulam" }]}
    />
  );
}
