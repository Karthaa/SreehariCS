import { addOns } from "@/content/packages";
import { menuNotes } from "@/content/menu";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hospitality and Serving",
  description: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged with your Sreehari Sadya in Ernakulam.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Hospitality and serving" title="Served with care, cleared with care" lead={menuNotes.arrangements} />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2">
          {addOns.map((a, i) => (
            <li key={a.id} className="rounded-3xl border border-green/10 bg-white p-8">
              <p className="font-display text-5xl text-brass">0{i + 1}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-green-deep">{a.name}</h2>
              <p className="mt-2 text-lg text-ink-soft">{a.description}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="deep">
        <SectionHeading
          eyebrow="After the meal"
          title="Cleaning and waste support"
          lead="Cleaning assistance can be arranged with your booking. Tell us your venue's arrangements for leaves and food waste, and we will agree with you what our team will handle."
        />
      </Section>
      <CtaBand title="Need serving help?" text="Tick the arrangements you need in the enquiry form and we will include them in your quote." />
    </>
  );
}
