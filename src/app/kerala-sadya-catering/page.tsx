import Link from "next/link";
import { business } from "@/content/business";
import { dishes, categoryLabels, categoryNotes, menuNotes, type DishCategory } from "@/content/menu";
import { photos } from "@/content/photos";
import { common } from "@/content/serviceFaqs";
import type { FaqItem } from "@/content/faq";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import PhotoFrame from "@/components/PhotoFrame";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import Faq from "@/components/Faq";
import EnquiryForm from "@/components/EnquiryForm";
import EnquiryChecklist from "@/components/EnquiryChecklist";
import JsonLd from "@/components/JsonLd";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

/**
 * The main Ernakulam Sadya landing page: the one URL meant to answer
 * "sadya catering ernakulam". Every fact here is already confirmed elsewhere
 * on the site (business.ts, menu.ts, faq.ts). No prices, counts, minimums,
 * reviews or venue names.
 */
const path = "/kerala-sadya-catering";
const lead =
  "Sreehari Pure Vegetarian Catering Service is a Kerala Sadya (Sadhya) caterer based in Ernakulam, serving a traditional pure vegetarian Sadya on banana leaf for weddings, Onam, housewarmings and family functions in Kochi and across Ernakulam district. Send your date, venue and guest count on WhatsApp or call us, and we will confirm availability and send you a quote.";

export const metadata = pageMeta({
  title: "Sadya Catering in Ernakulam & Kochi | Pure Veg | Sreehari",
  absoluteTitle: true,
  description:
    "Kerala Sadya catering in Ernakulam: pure vegetarian, on banana leaf, for weddings and functions in Kochi, Aluva, Perumbavoor and Angamaly. Enquire on WhatsApp.",
  path,
});

const order: DishCategory[] = ["rice", "curry", "side", "pickle", "crisp", "fruit", "payasam", "drink"];

const steps: { title: string; text: string }[] = [
  { title: "Send your date and venue", text: "Message us on WhatsApp, call, or use the form below with the date, the venue or area, the occasion and an approximate guest count." },
  { title: "Talk through the leaf", text: "We go through the dishes with you. Start from the selection we commonly prepare, add the family's favourites and leave out anything you would rather not have." },
  { title: "Agree the serving", text: "Tell us the serving time, such as a muhurtham or a ceremony, and whether you would like serving staff, paper rolls, glasses or cleaning help." },
  { title: "Get a clear quote", text: "We confirm availability for your date and send a quote for your guest count, dishes, venue and arrangements. Nothing is fixed until you see it." },
  { title: "Confirm and relax", text: "When you are happy with the quote, you confirm. On the day, the Sadya is served on a fresh banana leaf for every guest." },
];

const occasionLinks: { href: string; title: string; text: string }[] = [
  { href: "/wedding-catering", title: "Wedding Sadya", text: "Weddings and engagements, with the serving planned around the muhurtham." },
  { href: "/onam-sadya-catering", title: "Onam Sadya", text: "For families, residents' associations and workplaces. Book early for Thiruvonam week." },
  { href: "/housewarming-catering", title: "Housewarming Sadya", text: "A traditional meal timed to the griha pravesham ceremony, at the new house or a hall nearby." },
  { href: "/family-function-catering", title: "Family functions and birthdays", text: "Birthdays and family gatherings at home or at a hall, with the payasam everyone waits for." },
];

const faqs: FaqItem[] = [
  common.veg,
  {
    q: "Is the Sadya served on banana leaf?",
    a: "Yes. Every guest gets a fresh banana leaf, with the dishes served in rounds and payasam to finish.",
  },
  { q: "Where in Ernakulam do you cater?", a: business.serviceAreaText },
  {
    q: "Do you cater Sadya in Kochi (Cochin)?",
    a: "Yes. We cater Sadya for homes and halls in Kochi, and near Aluva, Kakkanad, Kalamassery, Edappally, Kizhakkambalam, Perumbavoor and Angamaly. Send your venue and we will confirm.",
  },
  {
    q: "Is Sadya the same as Sadhya?",
    a: "Yes. Sadya, Sadhya and സദ്യ are spellings of the same traditional Kerala vegetarian feast served on banana leaf.",
  },
  {
    q: "Which occasions do you cater Sadya for?",
    a: "Weddings (kalyana Sadya), engagements, housewarmings, Onam and family functions such as birthdays, at home or at a hall.",
  },
  ...(business.hours
    ? [{ q: "When can we contact you?", a: `${business.hours}. The quickest way is WhatsApp on ${business.whatsapp.display}, with your date, venue and guest count.` }]
    : []),
  common.dishes,
  common.price,
  common.staff,
  common.early,
  common.book,
];

export default function Page() {
  const photo = photos.hero;
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "Kerala Sadya catering in Ernakulam", path, description: lead })} />
      <PageHero
        crumbs={[{ name: "Kerala Sadya catering in Ernakulam", path }]}
        title="Kerala Sadya catering in Ernakulam and Kochi"
        ml="സദ്യ കാറ്ററിംഗ് എറണാകുളം"
        lead={lead}
      >
        <WhatsAppButton message="Namaskaram, I would like a quote for a Kerala Sadya in Ernakulam from Sreehari." />
        <CallButton />
      </PageHero>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <PhotoFrame photo={photo} ratio="3/2" sizes="(min-width: 1024px) 55vw, 100vw" caption={photo?.caption} priority />
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
            <h2 className="font-display text-[2.2rem] leading-tight font-semibold text-green-deep sm:text-[2.6rem]">A Sadya caterer, not a general caterer</h2>
            <p>
              The Kerala Sadya is what Sreehari does. Led by {business.owner.name}, we cook only vegetarian food, and the leaf is planned with each family: the dishes, the number of guests and the way it is served are agreed with you before anything is confirmed.
            </p>
            <p>
              We are based in Ernakulam and cater across the district, with weddings and larger family functions as our main work. If you are comparing Sadya caterers in Ernakulam or Kochi, send us your date first. Availability is the first thing to check, especially in the wedding season and around Onam.
            </p>
            <p>
              Whether you call it a <span lang="ml">സദ്യ</span>, a <span lang="ml">കല്യാണ സദ്യ</span> for a wedding or an <span lang="ml">ഓണസദ്യ</span> at Onam, it is the same banana leaf Sadya, cooked as pure vegetarian catering (<span lang="ml">വെജിറ്റേറിയൻ കാറ്ററിംഗ്</span>) for homes and halls in Aluva, Kakkanad, Kalamassery, Edappally, Kizhakkambalam, Perumbavoor, Angamaly and Kochi.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="rice">
        <SectionHeading
          eyebrow="On the leaf"
          title="What a Sreehari Sadya includes"
          lead="A recommended selection of the dishes we commonly prepare, from rice and parippu to pradhaman. There is no fixed combination: use it as a starting point and we will shape the leaf with you."
        />
        <dl className="mt-10 grid gap-x-12 border-t border-brass/40 md:grid-cols-2">
          {order.map((cat) => {
            const list = dishes.filter((d) => d.category === cat);
            if (!list.length) return null;
            return (
              <div key={cat} className="border-b border-brass/25 py-6">
                <dt className="font-display text-2xl leading-tight font-semibold text-green-deep">{categoryLabels[cat]}</dt>
                <dd className="mt-1 text-ink-soft">{categoryNotes[cat]}</dd>
                <dd className="mt-3 leading-relaxed text-ink">
                  {list.map((d, i) => (
                    <span key={d.id}>
                      {d.en} <span lang="ml" className="text-brass">({d.ml})</span>
                      {i < list.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft">{menuNotes.arrangements}</p>
        <p className="mt-6"><Link href="/sadya" className="link">See the Sadya menu with descriptions and make a shortlist</Link></p>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Planning" title="How planning works" lead="From the first message to the day itself, in five steps." />
        <ol className="mt-10 max-w-4xl border-t border-brass/40">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-1 border-b border-brass/25 py-6 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6">
              <span className="font-display text-2xl text-brass" aria-hidden="true">{i + 1}</span>
              <h3 className="font-display text-2xl leading-tight font-semibold text-green-deep">{s.title}</h3>
              <p className="leading-relaxed text-ink-soft sm:pt-1">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8"><Link href="/packages" className="link">More on how arrangements and quotes work</Link></p>
      </Section>

      <Section tone="rice">
        <SectionHeading eyebrow="Occasions" title="Sadya for every family occasion" />
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {occasionLinks.map((o) => (
            <li key={o.href} className="kasavu-panel p-7">
              <h3 className="font-display text-2xl font-semibold text-green-deep">
                <Link href={o.href} className="hover:text-green">{o.title}</Link>
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{o.text}</p>
              <p className="mt-4"><Link href={o.href} className="link inline-flex min-h-11 items-center">{o.title} catering in Ernakulam</Link></p>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href="/pure-vegetarian-catering" className="link">Pure vegetarian catering for religious and cultural occasions</Link></p>
      </Section>

      <Section tone="white" id="across-ernakulam">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <SectionHeading eyebrow="Where we cater" title="Across Ernakulam" />
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              Ernakulam is home. We cater across the district, including Kochi, Aluva, Perumbavoor and Angamaly, at wedding halls, auditoriums, temple halls and family homes.
            </p>
            <p>
              We also take selected weddings and larger functions in parts of Alappuzha and Thrissur districts. Tell us your venue when you enquire and we will confirm whether we can serve there.
            </p>
            <ul className="flex flex-col">
              <li><Link href="/areas#ernakulam" className="link inline-flex min-h-11 items-center">Areas we cater in: Kochi, Aluva, Perumbavoor, Angamaly</Link></li>
              <li><Link href="/areas#beyond-ernakulam" className="link inline-flex min-h-11 items-center">Selected functions in Alappuzha and Thrissur</Link></li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="rice">
        <SectionHeading eyebrow="Questions" title="Sadya catering questions" />
        <div className="mt-10 max-w-4xl"><Faq items={faqs} /></div>
      </Section>

      <Section tone="white" id="enquire">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
          <div>
            <SectionHeading eyebrow="Enquire" title="Check your date" lead="Best for weddings and larger family functions. Tell us your date, venue and guest count, and we will reply on WhatsApp to talk through availability and the arrangements." />
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton message="Namaskaram, I would like a quote for a Kerala Sadya in Ernakulam from Sreehari." />
              <CallButton />
            </div>
          </div>
          <EnquiryForm defaultOccasion="" className="lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          <EnquiryChecklist className="lg:col-start-1" />
        </div>
      </Section>
    </>
  );
}
