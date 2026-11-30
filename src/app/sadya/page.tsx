import { menuNotes, dishes } from "@/content/menu";
import { photos } from "@/content/photos";
import { PageHero, Section } from "@/components/Section";
import MenuExplorer from "@/components/MenuExplorer";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhotoFrame from "@/components/PhotoFrame";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/content/business";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Kerala Sadya Menu",
  description:
    "A guide to the traditional Kerala vegetarian Sadya dishes Sreehari commonly prepares, from avial, olan and kaalan to pickles, upperi and pradhaman. Dishes are agreed for each occasion in Ernakulam.",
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
      name: "Sadya dishes we commonly prepare",
      hasMenuItem: dishes.map((d) => ({ "@type": "MenuItem", name: d.en, alternateName: d.ml, description: d.description, suitableForDiet: "https://schema.org/VegetarianDiet" })),
    },
  };
  return (
    <>
      <JsonLd data={menuLd} />
      <PageHero
        eyebrow="Our Sadya"
        title="Dishes we commonly prepare"
        ml="ശ്രീഹരി സദ്യ"
        lead="A guide to the traditional Kerala vegetarian Sadya, served on banana leaf. Use it for ideas; your own leaf is decided with us for your occasion."
        aside={
          <div className="border-l border-brass/40 pl-6 text-ink-soft">
            <p className="font-display text-2xl leading-snug text-green-deep">No fixed combination.</p>
            <p className="mt-2 leading-relaxed">Tell us about your occasion, your guests and your preferences, and we will discuss the dishes and arrangements with you.</p>
          </div>
        }
      >
        <WhatsAppButton message="Namaskaram, I would like to discuss Sadya dishes for my occasion with Sreehari." label="Discuss your menu" />
      </PageHero>
      <Section tone="deep">
        <MenuExplorer />
      </Section>
      {photos.menuFeature && (
        <Section tone="white">
          <PhotoFrame photo={photos.menuFeature} ratio="3/2" sizes="(min-width: 1152px) 1100px, 100vw" />
        </Section>
      )}
      <Section tone="rice" tight>
        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow">Your preferences</p>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{menuNotes.customise}</p>
          </div>
          <div>
            <p className="eyebrow">Around the meal</p>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{menuNotes.arrangements}</p>
          </div>
        </div>
      </Section>
      <CtaBand title="Plan your leaf with us" text="Tell us the occasion, the approximate guest count and any dishes you have in mind. We will talk it through with you on WhatsApp." />
    </>
  );
}
