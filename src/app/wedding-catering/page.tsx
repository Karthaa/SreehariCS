import Link from "next/link";
import OccasionPage from "@/components/OccasionPage";
import { weddingFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Wedding Sadya Catering in Ernakulam & Kochi | Sreehari",
  absoluteTitle: true,
  description: "Pure vegetarian Kerala wedding Sadya for weddings and engagements in Ernakulam and Kochi, on banana leaf, planned with your family. Get a quote on WhatsApp.",
  path: "/wedding-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="wedding"
      crumbs={[{ name: "Occasions", path: "/occasions" }, { name: "Wedding catering", path: "/wedding-catering" }]}
      title="Wedding Sadya catering in Ernakulam and Kochi"
      ml="കല്യാണ സദ്യ"
      description="Pure vegetarian Kerala wedding Sadya (kalyana sadya) and engagement Sadya on banana leaf in Ernakulam and Kochi."
      message="Namaskaram, I would like a quote for a wedding Sadya from Sreehari."
      intro={[
        "Sreehari, led by Suresh Kartha, caters pure vegetarian Kerala wedding Sadya (kalyana sadya) and engagement (nischayam) Sadya on banana leaf. We are based in Ernakulam and cater for weddings in Kochi, Aluva, Perumbavoor and Angamaly.",
        <>Every wedding is different, so nothing is fixed in advance. Tell us the date, the muhurtham, the venue and the approximate guest count, and we talk through the dishes and the serving with your family before we send a quote. To shortlist dishes for the wedding leaf, see <Link href="/sadya" className="link">the Sadya dishes we commonly prepare</Link>.</>,
      ]}
      points={[
        { title: "A menu agreed with your family", text: "Use our dishes as a guide, tell us your family's preferences, and we agree the leaf together." },
        { title: "Timed to your muhurtham", text: "Share your ceremony time and we plan the serving around it." },
        { title: "Serving on the day", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request." },
        { title: "One clear quote", text: "Quoted for your guest count and venue, so you know the cost before you confirm." },
      ]}
      faqs={weddingFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/packages", label: "How arrangements and quotes work" }, { href: "/areas#ernakulam", label: "Areas we cater in: Kochi, Aluva, Perumbavoor, Angamaly" }, { href: "/onam-sadya-catering", label: "Onam Sadya catering" }]}
    />
  );
}
