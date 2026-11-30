import { business } from "@/content/business";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Sreehari and founder Suresh Kartha",
  description: `${business.name} is led by founder ${business.owner.name}. Traditional Kerala vegetarian Sadya catering in Ernakulam.`,
  path: "/about",
});

const values = [
  { title: "Tradition", text: "The dishes, the leaf and the order of serving follow the Kerala Sadya as families know it." },
  { title: "Purity", text: "A pure vegetarian kitchen, and a menu built only from Sadya dishes." },
  { title: "Care in serving", text: "A Sadya is judged at the leaf, so serving is planned as carefully as cooking." },
  { title: "Listening", text: "We plan the menu with each family and are happy to customise dishes." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sreehari"
        title="Led by Suresh Kartha"
        lead={`${business.name}${business.showFoundingYear ? `, serving since ${business.foundingYear},` : ""} is a Sadya-focused caterer in Ernakulam, led by founder ${business.owner.name}.`}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
            <SectionHeading eyebrow="Our founder" title={business.owner.name} />
            <p>
              Sreehari was built around a single idea: a Kerala Sadya should taste, look and feel the way it does at home on an important day. {business.owner.name} leads the business and its kitchen with that idea in mind.
            </p>
            <p>
              A good Sadya asks for more than recipes. Each of the curries has its own balance of coconut, yoghurt and spice, the payasam needs patience, and on the day, many leaves must be served in order and on time. Planning the menu with the family, preparing the food and coordinating the serving team are all part of the work.
            </p>
            <p>
              We keep our menu to what we know best. Every dish we serve is a traditional Kerala vegetarian Sadya dish, and we are happy to adjust it to your family&apos;s preferences.
            </p>
            <div className="pt-2"><WhatsAppButton label={`Speak with ${business.owner.name.split(" ")[0]}'s team`} /></div>
          </div>
          <aside className="self-start rounded-3xl bg-green-deep p-8 text-rice sm:p-10">
            <p className="eyebrow !text-brass-light">What we stand for</p>
            <ul className="mt-6 space-y-6">
              {values.map((v) => (
                <li key={v.title}>
                  <p className="font-display text-2xl font-semibold">{v.title}</p>
                  <p className="mt-1 text-rice/75">{v.text}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
