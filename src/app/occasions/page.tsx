import Link from "next/link";
import { occasions } from "@/content/occasions";
import { PageHero, Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import PhotoFrame from "@/components/PhotoFrame";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Occasions: Wedding and Onam Sadya",
  description: "Traditional Kerala vegetarian Sadya for weddings, Onam and family occasions in Ernakulam, planned with you by Sreehari.",
  path: "/occasions",
});

export default function OccasionsPage() {
  return (
    <>
      <PageHero eyebrow="Occasions" title="A Sadya for the days that matter" lead="Weddings, Onam and family occasions where the meal is part of the memory. Each one is planned around the day, the guests and the family's wishes." />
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
                  <Link href={`/contact?occasion=${o.id}#enquire`} className="btn bg-green-deep text-rice hover:bg-green">
                    Enquire<span className="sr-only"> about {o.name}</span> <ArrowIcon />
                  </Link>
                  {o.href && <Link href={o.href} className="link">Read more<span className="sr-only"> about {o.name}</span></Link>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
