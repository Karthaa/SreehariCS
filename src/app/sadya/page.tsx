import Link from "next/link";
import CallButton from "@/components/CallButton";
import { menuNotes, dishes } from "@/content/menu";
import { photos } from "@/content/photos";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import DishShortlist from "@/components/DishShortlist";
import SadyaLeaf from "@/components/SadyaLeaf";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhotoFrame from "@/components/PhotoFrame";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/content/business";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Kerala Sadya Menu: Dishes We Commonly Prepare | Sreehari",
  absoluteTitle: true,
  description:
    "A guide to the traditional Kerala vegetarian Sadya dishes Sreehari commonly prepares, from avial and olan to pradhaman. Shortlist dishes and enquire on WhatsApp.",
  path: "/sadya",
});

const servingOrder = [
  ["The leaf", "A fresh banana leaf is laid for each guest."],
  ["Rice and parippu", "Rice first, with parippu and ghee."],
  ["The dishes", "Sambar, avial, olan, kaalan, thoran and the other dishes are served in turn."],
  ["Pickles, upperi and pappadam", "Served alongside, with banana."],
  ["Payasam", "Pradhaman to finish, with moru or rasam to close the meal."],
];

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
        crumbs={[{ name: "Sadya menu", path: "/sadya" }]}
        title="Kerala Sadya menu: dishes we commonly prepare"
        ml="ശ്രീഹരി സദ്യ"
        lead="A guide to the traditional Kerala vegetarian Sadya, served on banana leaf. Shortlist the dishes you like, add your own requests, and send them to us on WhatsApp."
        aside={
          <div className="border-l-2 border-brass pl-6">
            <p className="font-display text-[1.75rem] leading-snug text-green-deep">Our dishes are recommendations. Your Sadya is planned with you.</p>
            <p className="mt-3 leading-relaxed text-ink-soft">{menuNotes.customise}</p>
          </div>
        }
      >
        <WhatsAppButton message="Namaskaram, I would like to discuss Sadya dishes for my occasion with Sreehari." />
        <CallButton />
      </PageHero>

      <Section tone="deep">
        <DishShortlist />
      </Section>

      {photos.menuFeature && (
        <Section tone="white">
          <PhotoFrame photo={photos.menuFeature} ratio="3/2" sizes="(min-width: 1152px) 1100px, 100vw" />
        </Section>
      )}

      <Section tone="white" id="serving">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="On the day" title="The serving order" ml="സദ്യ വിളമ്പുന്നത്" lead="A Sadya is served in rounds. The order and placement vary between families and regions, and are agreed with you." />
            <ol className="mt-10 border-t border-brass/35">
              {servingOrder.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-brass/25 py-4">
                  <span className="font-display text-2xl leading-none text-brass">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-green-deep">{t}</span>
                    <span className="block leading-relaxed text-ink-soft">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <SadyaLeaf stage={5} className="w-full drop-shadow-[0_30px_40px_rgba(8,61,39,.18)]" title="Illustration of a Sadya on a banana leaf" />
            <figcaption className="mt-3 text-center text-sm text-ink-soft">Illustration only. Dish positions are indicative, not a fixed layout.</figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="rice" tight>
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">Around the meal</p>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{menuNotes.arrangements}</p>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Booking a Sadya" title="From the menu to your occasion" lead="This page is the menu guide. For how we cater a Sadya, what is included and answers to common questions, see our Kerala Sadya catering page." />
        <p className="mt-6"><Link href="/kerala-sadya-catering" className="link">Kerala Sadya catering</Link></p>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Planning a particular occasion? See <Link href="/wedding-catering" className="link">wedding Sadya</Link>, <Link href="/onam-sadya-catering" className="link">Onam Sadya</Link>, <Link href="/housewarming-catering" className="link">housewarming</Link> and <Link href="/family-function-catering" className="link">family function</Link> catering, or <Link href="/areas#ernakulam" className="link">Areas we cater in: Kochi, Aluva, Perumbavoor, Angamaly</Link>.
        </p>
      </Section>
      <CtaBand title="Plan your Sadya with us" text="Tell us the occasion, the approximate guest count and any dishes you have in mind. We will talk it through with you on WhatsApp." />
    </>
  );
}
