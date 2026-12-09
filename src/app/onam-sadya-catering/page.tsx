import OccasionPage from "@/components/OccasionPage";
import { onamFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Onam Sadya Catering in Ernakulam & Kochi | Sreehari",
  absoluteTitle: true,
  description: "Book a traditional pure vegetarian Onam Sadya on banana leaf in Ernakulam and Kochi for families, associations and workplaces. Dishes agreed with you. Book early.",
  path: "/onam-sadya-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="onam"
      crumbs={[{ name: "Occasions", path: "/occasions" }, { name: "Onam Sadya catering", path: "/onam-sadya-catering" }]}
      title="Onam Sadya catering in Ernakulam and Kochi"
      ml="ഓണസദ്യ"
      lead="Celebrate Onam with a traditional leaf for your family, residents' association or workplace."
      message="Namaskaram, I would like to book an Onam Sadya from Sreehari."
      intro={[
        "Onam is when a Sadya matters most, and when dates fill first. Sreehari prepares pure vegetarian Onam Sadya, served on banana leaf, from our base in Ernakulam for families and groups in Kochi, Perumbavoor and Angamaly.",
        "Send your date, venue and guest count as early as you can. We confirm availability for the festival days, agree the dishes with you and send a quote before you confirm.",
      ]}
      points={[
        { title: "A traditional festival leaf", text: "Choose from our menu: rice, parippu, sambar, avial, olan, kaalan, thoran, pickles, upperi, pappadam, pazham, pradhaman and more." },
        { title: "Book early", text: "Send your date and guest count as early as you can, so we can confirm availability for the festival days." },
        { title: "For families and groups", text: "Tell us your guest count and venue, and we will quote for it." },
        { title: "Serving help on request", text: "Serving staff, glasses and cleaning assistance can be arranged." },
      ]}
      faqs={onamFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/packages", label: "How arrangements and quotes work" }, { href: "/areas#ernakulam", label: "Sadya catering across Ernakulam" }, { href: "/wedding-catering", label: "Wedding Sadya catering" }]}
    />
  );
}
