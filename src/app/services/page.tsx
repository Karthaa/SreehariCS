import Link from "next/link";
import { addOns } from "@/content/packages";
import { menuNotes } from "@/content/menu";
import { photos } from "@/content/photos";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import PhotoFrame from "@/components/PhotoFrame";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hospitality and Serving",
  description: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request with your Sreehari Sadya in Ernakulam.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Hospitality", path: "/services" }]} eyebrow="Hospitality · optional, on request" title="Served with care, cleared with care" lead={`${menuNotes.arrangements} None of these are included unless you ask for them.`} />
      <Section tone="white">
        <div className={`grid gap-14 ${photos.hospitality ? "lg:grid-cols-[1fr_1fr] lg:items-center" : ""}`}>
          {photos.hospitality && <PhotoFrame photo={photos.hospitality} ratio="4/5" sizes="(min-width: 1024px) 50vw, 100vw" />}
          <div>
            <SectionHeading eyebrow="On request" title="What can be arranged" lead="Each of these is optional. Tell us what you need when you enquire, and it is discussed and included in your quote." />
            <dl className={`mt-12 grid border-t border-brass/40 ${photos.hospitality ? "" : "sm:grid-cols-2"}`}>
              {addOns.map((a) => (
                <div key={a.id} className="border-b border-brass/25 py-7 sm:odd:pr-8">
                  <dt className="font-display text-3xl font-semibold text-green-deep">{a.name}</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-ink-soft">{a.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
      <Section tone="deep">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <SectionHeading
            eyebrow="After the meal"
            title="Cleaning and waste support"
            lead="Cleaning assistance can be arranged with your booking. Tell us your venue's arrangements for leaves and food waste, and we will agree with you what our team will handle."
          />
          <div className="self-end border-l border-brass/50 pl-8">
            <p className="font-display text-2xl leading-snug text-green-deep">Not sure what you need?</p>
            <p className="mt-2 leading-relaxed text-ink-soft">Describe the venue and the number of guests, and we will suggest what would help on the day.</p>
            <p className="mt-5"><Link href="/contact#enquire" className="link">Start an enquiry</Link></p>
          </div>
        </div>
      </Section>
      <CtaBand title="Need serving help?" text="Mention the arrangements you need when you enquire, and we will include them in your quote." />
    </>
  );
}
