import Link from "next/link";
import { packages, addOns, priceLabel } from "@/content/packages";
import { dishById } from "@/content/menu";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sadya Packages",
  description: "Sreehari Sadya collections: the full 22-item traditional Sadya or your own menu, quoted for your guest count in Ernakulam.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Sadya collections" title="Packages and quotes" lead="Every Sadya is quoted for your guest count, menu and venue, so the price you receive is the price for your occasion." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          {packages.map((p) => (
            <article key={p.id} className={`flex flex-col rounded-3xl p-8 sm:p-10 ${p.highlight ? "bg-green-deep text-rice" : "border border-green/15 bg-white"}`}>
              <p className={`eyebrow ${p.highlight ? "!text-brass-light" : ""}`}>{p.dishIds.length ? `${p.dishIds.length} items` : "Made to order"}</p>
              <h2 className={`mt-3 font-display text-4xl font-semibold ${p.highlight ? "" : "text-green-deep"}`}>{p.name}</h2>
              <p className={`mt-3 text-lg leading-relaxed ${p.highlight ? "text-rice/80" : "text-ink-soft"}`}>{p.summary}</p>
              {p.dishIds.length > 0 && (
                <ul className={`mt-6 flex flex-wrap gap-2 text-sm ${p.highlight ? "text-rice/85" : "text-ink-soft"}`}>
                  {p.dishIds.map((id) => (
                    <li key={id} className={`rounded-full px-3 py-1 ${p.highlight ? "bg-rice/10" : "bg-rice-deep"}`}>{dishById[id]?.en}</li>
                  ))}
                </ul>
              )}
              <dl className={`mt-8 grid gap-3 border-t pt-6 ${p.highlight ? "border-rice/15" : "border-green/10"}`}>
                <div className="flex justify-between gap-4"><dt>Price</dt><dd className="text-right font-semibold">{priceLabel(p)}</dd></div>
                {p.tiers?.map((t) => (
                  <div key={t.minGuests} className="flex justify-between gap-4"><dt>{t.minGuests}+ guests</dt><dd className="font-semibold">{t.pricePerLeaf == null ? "On request" : `₹${t.pricePerLeaf.toLocaleString("en-IN")} per leaf`}</dd></div>
                ))}
                {p.minGuests != null && <div className="flex justify-between gap-4"><dt>Minimum guests</dt><dd className="font-semibold">{p.minGuests}</dd></div>}
                <div className="flex justify-between gap-4"><dt>Customisable</dt><dd className="font-semibold">{p.customisable ? "Yes" : "No"}</dd></div>
              </dl>
              <div className="mt-auto pt-8">
                <Link href={`/contact?package=${p.id}#enquire`} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-semibold ${p.highlight ? "bg-rice text-green-deep hover:bg-white" : "bg-green text-white hover:bg-green-deep"}`}>
                  Request a quote <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="deep">
        <SectionHeading eyebrow="Add to any Sadya" title="Serving arrangements" lead="These can be arranged on request. Tick them in the enquiry form and we will include them in your quote." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a) => (
            <li key={a.id} className="rounded-2xl bg-white p-6"><p className="font-display text-2xl font-semibold text-green-deep">{a.name}</p><p className="mt-1 text-ink-soft">{a.description}</p></li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading eyebrow="How booking works" title="Four simple steps" />
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[
            ["Enquire", "Send your date, venue, guest count and preferred Sadya on WhatsApp."],
            ["Plan the menu", "We go through the leaf with you and note any changes."],
            ["Receive your quote", "We confirm availability and the price for your guest count."],
            ["Confirm your booking", "Once you confirm, your date is reserved and we plan the serving."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-green/10 bg-white p-6">
              <p className="font-display text-5xl text-brass">{i + 1}</p>
              <p className="mt-3 font-display text-2xl font-semibold text-green-deep">{t}</p>
              <p className="mt-2 text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
