import { menuNotes } from "@/content/menu";
import { PageHero, Section } from "@/components/Section";
import MenuExplorer from "@/components/MenuExplorer";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { dishes } from "@/content/menu";
import { siteUrl, business } from "@/content/business";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Kerala Sadya Menu",
  description:
    "The Sreehari Sadya menu: 22 traditional Kerala vegetarian dishes including avial, olan, kaalan, sambar, pickles, upperi and pradhaman. Kerala Sadya catering in Ernakulam.",
  path: "/sadya",
});

export default function SadyaPage() {
  const menuLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Sreehari Kerala Sadya",
    url: `${siteUrl}/sadya`,
    provider: { "@id": `${siteUrl}/#business` },
    hasMenuSection: {
      "@type": "MenuSection",
      name: "Sadya",
      hasMenuItem: dishes.map((d) => ({ "@type": "MenuItem", name: d.en, alternateName: d.ml, description: d.description, suitableForDiet: "https://schema.org/VegetarianDiet" })),
    },
  };
  return (
    <>
      <JsonLd data={menuLd} />
      <PageHero eyebrow="Our Sadya" title="The Sreehari Sadya leaf" ml="ശ്രീഹരി സദ്യ" lead={`Twenty-two traditional dishes, served on banana leaf. ${menuNotes.customise}`}>
        <WhatsAppButton variant="light" message={`Namaskaram, I would like a quote for the Sreehari Sadya (${business.name}).`} />
      </PageHero>
      <Section tone="deep">
        <MenuExplorer />
      </Section>
      <Section tone="rice">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-3xl leading-snug text-green-deep">{menuNotes.arrangements}</p>
        </div>
      </Section>
      <CtaBand title="Make the leaf your own" text="Tell us what to add, swap or leave out. We will plan the menu with you." />
    </>
  );
}
