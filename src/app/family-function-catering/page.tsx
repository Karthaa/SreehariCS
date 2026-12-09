import OccasionPage from "@/components/OccasionPage";
import { familyFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Family Function & Birthday Catering in Ernakulam | Sreehari",
  absoluteTitle: true,
  description: "Pure vegetarian Kerala Sadya for family functions and birthdays at home or at a hall in Ernakulam and Kochi. Dishes planned with you. Get a quote on WhatsApp.",
  path: "/family-function-catering",
});

export default function Page() {
  return (
    <OccasionPage
      occasionId="family"
      crumbs={[{ name: "Occasions", path: "/occasions" }, { name: "Family functions and birthdays", path: "/family-function-catering" }]}
      title="Catering for family functions and birthdays"
      ml="പിറന്നാൾ, കുടുംബ ചടങ്ങുകൾ"
      lead="Gatherings at home or at a hall where a traditional vegetarian Sadya belongs."
      message="Namaskaram, I would like a quote for a family function Sadya from Sreehari."
      intro={[
        "Not every Sadya is for hundreds of guests. Sreehari caters pure vegetarian Kerala Sadya for family functions and birthdays, at home or at a hall, across Ernakulam, including Kochi, Perumbavoor and Angamaly.",
        "Share the approximate guest count, the place and the time. We suggest a selection that suits the gathering, including the payasam everyone waits for, and send a quote before you confirm.",
      ]}
      points={[
        { title: "Sized to your gathering", text: "A selection chosen with you for the number of guests you expect." },
        { title: "At home or at a hall", text: "Tell us where the meal is served and we plan the arrangements around it." },
        { title: "Birthdays with payasam", text: "A traditional meal for a birthday in the family, finished with pradhaman." },
        { title: "Only the help you ask for", text: "Serving staff, paper rolls, glasses or cleaning, if needed." },
      ]}
      faqs={familyFaqs}
      related={[{ href: "/kerala-sadya-catering", label: "Kerala Sadya catering in Ernakulam" }, { href: "/sadya", label: "See the Sadya dishes we commonly prepare" }, { href: "/housewarming-catering", label: "Housewarming catering" }, { href: "/areas#ernakulam", label: "Sadya catering across Ernakulam" }, { href: "/packages", label: "How arrangements and quotes work" }]}
    />
  );
}
