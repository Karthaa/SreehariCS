import Link from "next/link";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import Faq from "@/components/Faq";
import Address from "@/components/Address";
import { areaFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Catering in Kochi, Ernakulam, Perumbavoor & Angamaly | Sreehari",
  absoluteTitle: true,
  description: "Where Sreehari caters: pure vegetarian Kerala Sadya from our base in Ernakulam for weddings and functions in Kochi, Perumbavoor and Angamaly. Tell us your venue.",
  path: "/areas",
});

/**
 * One page for the places the owner confirmed (9 Dec 2026), instead of a
 * near-identical page per town. Nothing here names a venue or claims a past
 * event. Add a town only with the owner's word (business.areasServed).
 */
const areas = [
  {
    id: "kochi",
    name: "Kochi",
    ml: "കൊച്ചി",
    text: "From weddings at auditoriums to housewarmings in flats and family homes, Kochi occasions come in every size. Tell us the venue and the serving time; for halls with their own rules on timing or serving space, share those too, and we plan around them.",
  },
  {
    id: "ernakulam",
    name: "Ernakulam",
    ml: "എറണാകുളം",
    text: "Ernakulam is our base, at Kalathil Krishna Bhavan near Kalathil Vettakorumakan Temple. Occasions anywhere in Ernakulam start the same way: send your date, venue and approximate guests on WhatsApp or call us, and we talk it through.",
  },
  {
    id: "perumbavoor",
    name: "Perumbavoor",
    ml: "പെരുമ്പാവൂർ",
    text: "We cater for weddings, housewarmings and family functions in Perumbavoor. Share the venue or locality with your date and guest count, and we confirm the arrangements and the quote before you commit.",
  },
  {
    id: "angamaly",
    name: "Angamaly",
    ml: "അങ്കമാലി",
    text: "For occasions in Angamaly, from Onam Sadya for a group to a wedding at a hall, send the date, venue and approximate guests. We talk through the dishes and serving and confirm everything on WhatsApp.",
  },
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Areas we cater in", path: "/areas" }]}
        title="Catering in Kochi, Ernakulam, Perumbavoor and Angamaly"
        lead="Pure vegetarian Kerala Sadya from our base in Ernakulam. If your venue is somewhere else nearby, ask: we will tell you honestly whether we can serve there."
      >
        <WhatsAppButton message="Namaskaram, I would like to check whether Sreehari can cater at my venue." />
        <CallButton />
      </PageHero>
      <Section tone="white">
        <SectionHeading eyebrow="Where we cater" title="Tell us your venue" lead="Every quote starts with the date, the venue and the approximate guest count. The venue matters: it shapes the serving arrangements and the quote." />
        <div className="mt-12 grid gap-x-12 border-t border-brass/40 md:grid-cols-2">
          {areas.map((a) => (
            <section key={a.id} id={a.id} aria-labelledby={`${a.id}-h`} className="border-b border-brass/25 py-8">
              <h2 id={`${a.id}-h`} className="font-display text-[2rem] leading-tight font-semibold text-green-deep">
                Catering in {a.name} <span lang="ml" className="ml-2 align-middle font-body text-lg font-normal text-brass">{a.ml}</span>
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{a.text}</p>
            </section>
          ))}
        </div>
      </Section>
      <Section tone="rice">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What we cater" title="Occasions across the area" />
            <ul className="mt-8 flex flex-col">
              <li><Link href="/wedding-catering" className="link inline-flex min-h-11 items-center">Wedding and engagement Sadya</Link></li>
              <li><Link href="/onam-sadya-catering" className="link inline-flex min-h-11 items-center">Onam Sadya</Link></li>
              <li><Link href="/housewarming-catering" className="link inline-flex min-h-11 items-center">Housewarming Sadya</Link></li>
              <li><Link href="/family-function-catering" className="link inline-flex min-h-11 items-center">Family functions and birthdays</Link></li>
              <li><Link href="/pure-vegetarian-catering" className="link inline-flex min-h-11 items-center">Pure vegetarian catering for religious occasions and bulk orders</Link></li>
              <li><Link href="/kerala-sadya-catering" className="link inline-flex min-h-11 items-center">Kerala Sadya catering</Link></li>
              <li><Link href="/sadya" className="link inline-flex min-h-11 items-center">The Sadya dishes we commonly prepare</Link></li>
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Our base" title="Find us in Ernakulam" />
            <div className="mt-8 text-lg leading-relaxed text-ink-soft"><Address /></div>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Questions" title="About where we cater" />
        <div className="mt-10 max-w-4xl"><Faq items={areaFaqs} /></div>
      </Section>
    </>
  );
}
