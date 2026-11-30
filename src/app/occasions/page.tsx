import Link from "next/link";
import Image from "next/image";
import { occasions } from "@/content/occasions";
import { PageHero, Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { ArrowIcon, LampIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Occasions: Wedding and Onam Sadya",
  description: "Traditional Kerala vegetarian Sadya for weddings, Onam and family occasions in Ernakulam, by Sreehari.",
  path: "/occasions",
});

export default function OccasionsPage() {
  return (
    <>
      <PageHero eyebrow="Occasions" title="A Sadya for every special day" lead="We specialise in traditional Kerala vegetarian Sadya for occasions where the meal matters." />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {occasions.map((o) => (
            <div key={o.id} className="flex flex-col overflow-hidden rounded-3xl border border-green/10 bg-white p-8">
              {o.photo ? (
                <Image src={o.photo.src} alt={o.photo.alt} width={o.photo.width} height={o.photo.height} sizes="(min-width: 768px) 33vw, 100vw" className="-mx-8 -mt-8 mb-2 aspect-[4/3] w-[calc(100%+4rem)] max-w-none object-cover" />
              ) : (
                <LampIcon className="h-8 w-8 text-brass" />
              )}
              <h2 className="mt-5 font-display text-3xl font-semibold text-green-deep">{o.name}</h2>
              {o.ml && <p lang="ml" className="mt-1 text-brass">{o.ml}</p>}
              <p className="mt-3 leading-relaxed text-ink-soft">{o.summary}</p>
              <div className="mt-auto flex flex-wrap gap-5 pt-6">
                {o.href && <Link href={o.href} className="inline-flex items-center gap-2 font-semibold text-green hover:text-green-deep">Learn more<span className="sr-only"> about {o.name}</span> <ArrowIcon /></Link>}
                <Link href={`/contact?occasion=${o.id}#enquire`} className="inline-flex items-center gap-2 font-semibold text-green hover:text-green-deep">Enquire<span className="sr-only"> about {o.name}</span> <ArrowIcon /></Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
