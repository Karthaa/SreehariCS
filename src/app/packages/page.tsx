import Link from "next/link";
import { packages, addOns, priceLabel, quoteFactors } from "@/content/packages";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Planning & Quotes",
  description: "How Sreehari plans a Sadya: arrangements and quotes depend on your occasion, guest count, preferred dishes and venue, discussed with you in Ernakulam.",
  path: "/packages",
});

const steps = [
  ["Enquire", "Send your date, venue or area, approximate guest count and the kind of occasion, on WhatsApp or through the form."],
  ["Talk it through", "We discuss the dishes you would like and any serving help you need."],
  ["Receive your quote", "We confirm availability and send a quote for the arrangements we have discussed."],
  ["Confirm", "When you are happy with the quote, you confirm, and we plan the day with you."],
];

export default function PackagesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Planning and quotes", path: "/packages" }]}
        eyebrow="Arranged around your occasion"
        title="Planning & Quotes"
        lead="There is no fixed package to choose from. The dishes, the serving and the price depend on your occasion, your guest count and your preferences, and are agreed with you in conversation."
      >
        <WhatsAppButton message="Namaskaram, I would like to discuss Sadya arrangements and a quote with Sreehari."  />
      </PageHero>

      <Section tone="white">
        <SectionHeading eyebrow="Two ways to begin" title="Start where it suits you" lead="Both are planned with you. Neither is a set list, and either can be adjusted as we talk." />
        <div className="mt-14 grid border-t border-brass/40 lg:grid-cols-2">
          {packages.map((p) => (
            <article key={p.id} className="flex flex-col border-b border-brass/40 py-10 lg:border-b-0 lg:px-12 lg:first:border-r lg:first:pl-0 lg:last:pr-0">
              <p className="eyebrow">{p.eyebrow}</p>
              <h3 className="mt-4 font-display text-4xl font-semibold text-green-deep sm:text-[2.75rem]">{p.name}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{p.summary}</p>
              <p className="mt-6 text-sm font-semibold tracking-wide text-brass">{priceLabel(p)}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                <Link href={`/contact?package=${p.id}#enquire`} className="btn bg-green-deep text-rice hover:bg-green">
                  Ask for a quote <ArrowIcon />
                </Link>
                <Link href="/sadya" className="link inline-flex min-h-11 items-center">See the dishes</Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="rice">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Your quote"
            title="What shapes the price"
            lead="We do not publish fixed prices, because every Sadya is planned for its occasion. Your quote is prepared from what you tell us, and you see it before you confirm anything."
          />
          <dl className="border-t border-brass/40">
            {quoteFactors.map((q) => (
              <div key={q.title} className="grid gap-1 border-b border-brass/25 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-2xl font-semibold text-green-deep">{q.title}</dt>
                <dd className="leading-relaxed text-ink-soft sm:pt-1">{q.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="deep">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading eyebrow="Optional, on request" title="Serving arrangements" lead="Nothing here is added unless you ask for it. Mention what you need when you enquire and we will include it in your quote." />
          <ul className="grid gap-px overflow-hidden border border-brass/30 bg-brass/30 sm:grid-cols-2">
            {addOns.map((a) => (
              <li key={a.id} className="bg-rice-deep p-6 sm:p-7">
                <p className="font-display text-2xl font-semibold text-green-deep">{a.name}</p>
                <p className="mt-1 text-ink-soft">{a.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10"><Link href="/services" className="link">More about hospitality and serving</Link></p>
      </Section>

      <Section tone="rice">
        <SectionHeading eyebrow="How booking works" title="From enquiry to your day" />
        <ol className="mt-12 grid border-t border-brass/40 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-b border-brass/25 py-7 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="font-display text-5xl leading-none text-brass/80">{i + 1}</p>
              <p className="mt-4 font-display text-2xl font-semibold text-green-deep">{t}</p>
              <p className="mt-2 leading-relaxed text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
