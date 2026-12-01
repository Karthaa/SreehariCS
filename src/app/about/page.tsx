import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhotoFrame from "@/components/PhotoFrame";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Sreehari and founder Suresh Kartha",
  description: `${business.name} is led by founder ${business.owner.name}. Pure vegetarian catering in Ernakulam, specialising in the traditional Kerala Sadya.`,
  path: "/about",
});

// Only confirmed facts and plainly stated intentions. No history, numbers or awards.
const values = [
  { title: "Tradition", text: "The dishes, the leaf and the order of serving follow the Kerala Sadya as families know it." },
  { title: "Purity", text: "Pure vegetarian catering, with the traditional Kerala Sadya at its heart." },
  { title: "Care in serving", text: "A Sadya is judged at the leaf, so the serving is planned as carefully as the cooking." },
  { title: "Listening", text: "Every family's occasion is different. We talk through the dishes and arrangements before anything is agreed." },
];

export default function AboutPage() {
  const firstName = business.owner.name.split(" ")[0];
  return (
    <>
      <PageHero
        eyebrow="About Sreehari"
        title={`Led by ${business.owner.name}`}
        lead={`${business.name}${business.showFoundingYear ? `, serving since ${business.foundingYear},` : ""} is a pure vegetarian caterer in ${business.market}, specialising in the traditional Kerala Sadya.`}
      />
      <Section tone="white">
        <div className={`grid gap-14 ${photos.founder ? "lg:grid-cols-[0.8fr_1.2fr] lg:items-start" : "lg:grid-cols-[1.2fr_0.8fr]"}`}>
          {photos.founder && <PhotoFrame photo={photos.founder} ratio="4/5" sizes="(min-width: 1024px) 40vw, 100vw" />}
          <div className="max-w-2xl">
            <SectionHeading eyebrow={business.owner.role} title={business.owner.name} />
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
              <p>
                Most Kerala families carry a memory of a Sadya: the leaf laid out at a wedding, the first spoon of parippu and ghee, the payasam everyone waits for. At Sreehari, we want your occasion to feel like that. {business.owner.name} leads the business with that idea in mind.
              </p>
              <p>
                A good Sadya asks for more than recipes. Each dish has its own balance of coconut, yoghurt and spice, the payasam needs patience, and on the day, many leaves must be served in order and on time. Planning the menu with the family, preparing the food and arranging the serving are all part of the work.
              </p>
              <p>
                Every occasion is different, so we begin by listening: the kind of occasion, the number of guests, the dishes your family would like, and anything you would rather leave out. The arrangements follow from that conversation.
              </p>
              <p className="font-display text-2xl leading-snug text-green-deep">
                Planning a Sadya? {business.owner.name.split(" ")[0]} and the team are happy to talk it through with you.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <WhatsAppButton message={`Namaskaram, I would like to speak with ${firstName} about a Sadya.`} />
            </div>
          </div>
          {!photos.founder && (
            <aside className="self-start border-t border-brass/40 lg:mt-24">
              <p className="eyebrow mt-6">What we stand for</p>
              <dl className="mt-2">
                {values.map((v) => (
                  <div key={v.title} className="border-b border-brass/25 py-5">
                    <dt className="font-display text-2xl font-semibold text-green-deep">{v.title}</dt>
                    <dd className="mt-1 leading-relaxed text-ink-soft">{v.text}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </Section>
      {photos.founder && (
        <Section tone="rice">
          <SectionHeading eyebrow="What we stand for" title="How we work" />
          <dl className="mt-12 grid border-t border-brass/40 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-b border-brass/25 py-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
                <dt className="font-display text-2xl font-semibold text-green-deep">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{v.text}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
