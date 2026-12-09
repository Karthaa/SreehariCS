import Link from "next/link";
import { occasions, exampleOccasions } from "@/content/occasions";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import PhotoFrame from "@/components/PhotoFrame";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Occasions and Catering Services",
  description: "Pure vegetarian Kerala Sadya catering in Kochi and Ernakulam for weddings, Onam, housewarmings, birthdays, family functions, religious occasions and bulk orders.",
  path: "/occasions",
});

export default function OccasionsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Occasions", path: "/occasions" }]} title="A Sadya for the days that matter" lead="Weddings and engagements, Onam, housewarmings, birthdays, family functions, religious and cultural occasions, and bulk catering: occasions where the meal is part of the memory. Each one is planned around the day, the guests and the family's wishes." />
      <Section tone="white">
        <ul className="border-t border-brass/40">
          {occasions.map((o) => (
            <li key={o.id} className={`grid gap-8 border-b border-brass/40 py-12 ${o.photo ? "lg:grid-cols-[1fr_1fr] lg:items-center" : "lg:grid-cols-[0.9fr_1.1fr]"}`}>
              {o.photo && <PhotoFrame photo={o.photo} ratio="4/3" sizes="(min-width: 1024px) 50vw, 100vw" />}
              <div>
                <h2 className="font-display text-4xl font-semibold text-green-deep sm:text-5xl">{o.name}</h2>
                {o.ml && <p lang="ml" className="mt-2 text-lg text-brass">{o.ml}</p>}
              </div>
              <div>
                <p className="max-w-xl text-lg leading-relaxed text-ink-soft">{o.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <Link href={`/contact?occasion=${o.id}#enquire`} className="link inline-flex min-h-11 items-center gap-2">
                    Ask for a quote<span className="sr-only"> for {o.name}</span> <ArrowIcon />
                  </Link>
                  {o.href && <Link href={o.href} className="link inline-flex min-h-11 items-center">Read more<span className="sr-only"> about {o.name}</span></Link>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="deep">
        <SectionHeading
          eyebrow="Illustrative planning scenarios"
          title="How a Sadya might be planned"
          lead="These scenarios only illustrate how arrangements come together. They are not past bookings, case studies or customer reviews, and they do not promise availability, capacity or service in any area. Every occasion is discussed and confirmed with you."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {exampleOccasions.map((e) => (
            <li key={e.id} className="kasavu-panel flex flex-col p-7">
              <p className="eyebrow !text-base">Illustrative scenario</p>
              <h3 className="mt-3 font-display text-[1.75rem] leading-tight font-semibold text-green-deep">{e.title}</h3>
              <p className="mt-1 text-sm font-semibold text-ink-soft">{e.guests}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-brass/25 pt-5">
                {e.points.map((pt) => (
                  <li key={pt} className="grid grid-cols-[1rem_1fr] gap-2.5 text-[0.98rem] leading-relaxed text-ink-soft">
                    <span className="mt-2.5 h-px w-3 bg-brass" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink-soft">Planning something similar? Share your date, venue and approximate guest count, and we will confirm what is possible for your occasion.</p>
      </Section>
      <CtaBand />
    </>
  );
}
