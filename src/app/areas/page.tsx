import Link from "next/link";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import Faq from "@/components/Faq";
import Address from "@/components/Address";
import { areaFaqs } from "@/content/serviceFaqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Areas we cater: Kochi, Aluva, Perumbavoor, Angamaly | Sreehari",
  absoluteTitle: true,
  description: "We cater in Kochi, Aluva, Perumbavoor, Angamaly and across Ernakulam, plus selected weddings and larger functions in parts of Alappuzha and Thrissur districts.",
  path: "/areas",
});

/**
 * One page for the places the owner confirmed (9 Dec 2026), with Ernakulam as
 * the main section, instead of a near-identical page per town. Nothing here
 * names a venue or claims a past event. Add a town only with the owner's word
 * (business.areasServed).
 */
const towns = [
  {
    id: "kochi",
    name: "Kochi",
    ml: "കൊച്ചി",
    text: "From weddings at auditoriums to housewarmings in flats, Kochi occasions come in every size. Tell us the venue and the serving time; if the hall has its own rules on timing or serving space, share those too, and we plan around them.",
  },
  {
    id: "aluva",
    name: "Aluva",
    ml: "ആലുവ",
    text: "Aluva is close to our base, so families in and around Aluva can enquire for weddings, housewarmings and family functions at halls and at home. Send the date, the venue and the approximate guest count, and we confirm the arrangements and the quote on WhatsApp.",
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
    text: "For occasions in Angamaly, from an Onam Sadya for a group to a wedding at a hall, send the date, venue and approximate guests. We talk through the dishes and serving and confirm everything on WhatsApp.",
  },
];

const ernakulam = [
  {
    title: "Venues we plan for",
    text: "Auditoriums and kalyana mandapams for weddings and engagements, temple halls for religious and family ceremonies, and homes and flats for housewarmings and smaller functions. Each needs a slightly different plan for where the leaves are laid and how the serving moves.",
  },
  {
    title: "Checking the venue",
    text: "Before we quote, we confirm the venue details with you: the hall or locality, the serving space and seating, the time the hall is available, and any rules the venue has. If something is unclear, we ask before anything is agreed rather than after.",
  },
  {
    title: "Travel and timing",
    text: "We plan the day from the serving time backwards, allowing for the distance from our base in Ernakulam and the traffic at that hour, so the Sadya is ready when your guests sit down.",
  },
  {
    title: "How to enquire",
    text: "Send your date, venue and approximate guest count on WhatsApp, call us, or use the enquiry form. We reply to talk through the dishes and arrangements, and you see the quote before you confirm.",
  },
];

const book = areaFaqs[areaFaqs.length - 1];
const areaFaqsLinked = [
  ...areaFaqs.slice(0, -1),
  {
    ...book,
    rich: (
      <>
        Send your date, venue or area and approximate guest count on <a href="https://wa.me/919633149274" target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a>, or use the <Link href="/contact#enquire" className="link">enquiry form</Link>. We talk through the dishes and arrangements, confirm availability, and send you a quote. When you are happy with it, you confirm.
      </>
    ),
  },
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Areas we cater in", path: "/areas" }]}
        title="Where we cater: Kochi, Aluva, Perumbavoor, Angamaly and across Ernakulam district"
        lead="Pure vegetarian Kerala Sadya from our base in Ernakulam, best for weddings and larger family functions. If your venue is somewhere else nearby, ask: we will tell you honestly whether we can serve there."
      >
        <WhatsAppButton message="Namaskaram, I would like to check whether Sreehari can cater at my venue." />
        <CallButton />
      </PageHero>
      <Section tone="white" id="ernakulam">
        <SectionHeading eyebrow="Our base" title="Across Ernakulam district" ml="എറണാകുളം" lead="Ernakulam is home: we are based at Kalathil Krishna Bhavan, near Kalathil Vettakorumakan Temple, and cater for weddings, engagements, housewarmings, Onam and family functions across the district." />
        <dl className="mt-12 grid gap-x-12 border-t border-brass/40 md:grid-cols-2">
          {ernakulam.map((e) => (
            <div key={e.title} className="border-b border-brass/25 py-7">
              <dt className="font-display text-2xl leading-tight font-semibold text-green-deep">{e.title}</dt>
              <dd className="mt-2 text-lg leading-relaxed text-ink-soft">{e.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft">We also cater across Ernakulam district, including Kakkanad, Kalamassery, Edappally and Kizhakkambalam.</p>
      </Section>
      <Section tone="rice">
        <SectionHeading eyebrow="Across the district" title="Kochi, Aluva, Perumbavoor and Angamaly" lead="Every quote starts with the date, the venue and the approximate guest count. The venue matters: it shapes the serving arrangements and the quote." />
        <div className="mt-12 grid gap-x-12 border-t border-brass/40 md:grid-cols-2">
          {towns.map((a) => (
            <section key={a.id} id={a.id} aria-labelledby={`${a.id}-h`} className="border-b border-brass/25 py-8">
              <h3 id={`${a.id}-h`} className="font-display text-[1.9rem] leading-tight font-semibold text-green-deep">
                Catering in {a.name} <span lang="ml" className="ml-1 block font-body text-lg font-normal text-brass">{a.ml}</span>
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{a.text}</p>
            </section>
          ))}
        </div>
      </Section>
      <Section tone="white" tight id="beyond-ernakulam">
        <div className="max-w-3xl border-l-2 border-brass pl-6">
          <h2 className="font-display text-[2rem] leading-tight font-semibold text-green-deep">Beyond Ernakulam</h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">We also take selected weddings and larger functions in parts of Alappuzha and Thrissur districts. Share your venue and date and we will confirm.</p>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What we cater" title="Occasions across Ernakulam" />
            <ul className="mt-8 flex flex-col">
              <li><Link href="/wedding-catering" className="link inline-flex min-h-11 items-center">Wedding and engagement Sadya in Ernakulam</Link></li>
              <li><Link href="/onam-sadya-catering" className="link inline-flex min-h-11 items-center">Onam Sadya</Link></li>
              <li><Link href="/housewarming-catering" className="link inline-flex min-h-11 items-center">Housewarming Sadya</Link></li>
              <li><Link href="/family-function-catering" className="link inline-flex min-h-11 items-center">Family functions and birthdays</Link></li>
              <li><Link href="/pure-vegetarian-catering" className="link inline-flex min-h-11 items-center">Pure vegetarian catering for religious occasions and bulk orders</Link></li>
              <li><Link href="/kerala-sadya-catering" className="link inline-flex min-h-11 items-center">Kerala Sadya catering in Ernakulam and Kochi</Link></li>
              <li><Link href="/sadya" className="link inline-flex min-h-11 items-center">The Sadya dishes we commonly prepare</Link></li>
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Find us" title="Our base in Ernakulam" />
            <div className="mt-8 text-lg leading-relaxed text-ink-soft"><Address /></div>
          </div>
        </div>
      </Section>
      <Section tone="rice">
        <SectionHeading eyebrow="Questions" title="About where we cater" />
        <div className="mt-10 max-w-4xl"><Faq items={areaFaqsLinked} /></div>
      </Section>
      <Section tone="white" id="enquire">
        <SectionHeading eyebrow="Enquire" title="Check your date" lead="Send your venue or area and the date on WhatsApp, and we will tell you whether we can serve there." />
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton message="Namaskaram, I would like to check whether Sreehari can cater at my venue." />
          <CallButton />
        </div>
      </Section>
    </>
  );
}
