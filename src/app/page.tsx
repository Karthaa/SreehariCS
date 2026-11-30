import Link from "next/link";
import { business } from "@/content/business";
import { dishes, menuNotes } from "@/content/menu";
import { packages, priceLabel, addOns } from "@/content/packages";
import { occasions, gallery } from "@/content/occasions";
import HeroLeaf from "@/components/HeroLeaf";
import ServingSequence from "@/components/ServingSequence";
import WhatsAppButton from "@/components/WhatsAppButton";
import EnquiryForm from "@/components/EnquiryForm";
import FindUs from "@/components/FindUs";
import ReviewsPanel from "@/components/ReviewsPanel";
import GalleryGrid from "@/components/GalleryGrid";
import { Section, SectionHeading, LeafPattern } from "@/components/Section";
import { ArrowIcon, LampIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${business.name} | Kerala Sadya Catering, Ernakulam`,
  description:
    "Pure vegetarian Kerala Sadya catering in Ernakulam for weddings, Onam and special occasions. See our 22-item Sadya menu and enquire on WhatsApp.",
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-green-deep text-rice">
        <LeafPattern />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-14 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:pt-20 lg:pb-24">
          <div>
            <p className="eyebrow !text-brass-light rise">{business.positioning}</p>
            <h1 className="rise rise-2 mt-5 font-display text-[2.9rem] leading-[1.02] font-semibold sm:text-6xl lg:text-[4.2rem]">
              {business.name}
            </h1>
            <p className="rise rise-3 mt-5 font-display text-2xl italic text-brass-light sm:text-3xl">{business.tagline}</p>
            <p className="rise rise-3 mt-5 max-w-lg text-lg leading-relaxed text-rice/80">
              Traditional Kerala vegetarian Sadya on banana leaf, for weddings, Onam and your family&apos;s special occasions in Ernakulam.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              <Link href="/sadya" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rice/30 px-6 py-3 font-semibold text-rice transition-colors hover:bg-rice hover:text-green-deep">
                See the Sadya menu <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-6 bottom-2 h-10 rounded-[50%] bg-black/30 blur-2xl" aria-hidden="true" />
            <HeroLeaf className="relative w-full" />
          </div>
        </div>
        <div className="kasavu" />
      </section>

      {/* Brand introduction */}
      <Section tone="rice">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Welcome to Sreehari"
            title="A Sadya the way Kerala has always served it"
            lead={
              <>
                Sreehari is a pure vegetarian catering service led by {business.owner.name}. We cook and serve one thing with care: the traditional Kerala Sadya, from the first spoon of parippu to the last of the pradhaman.
              </>
            }
          />
          <div className="grid grid-cols-3 gap-4 text-center">
            <Fact big="22" small="items on our Sadya leaf" />
            <Fact big="100%" small="pure vegetarian" />
            <Fact big="Leaf" small="served the traditional way" />
          </div>
        </div>
      </Section>

      {/* Serving story */}
      <section className="bg-rice-deep" aria-labelledby="story-title">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading eyebrow="How a Sadya is served" title="From an empty leaf to a full Sadya" ml="സദ്യ വിളമ്പുന്നത്" />
          <span id="story-title" className="sr-only">How a Sadya is served</span>
          <div className="mt-12">
            <ServingSequence />
          </div>
        </div>
      </section>

      {/* Menu highlight */}
      <Section tone="white">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Our Sadya" title="Twenty-two items, one leaf" lead={menuNotes.customise} />
          <Link href="/sadya" className="inline-flex shrink-0 items-center gap-2 font-semibold text-green hover:text-green-deep">
            Explore the full menu <ArrowIcon />
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
          {dishes.map((d) => (
            <li key={d.id} className="flex items-baseline gap-3 border-b border-green/10 pb-4">
              <span className="w-6 shrink-0 text-sm text-brass">{d.number}</span>
              <span>
                <span className="block font-semibold text-green-deep">{d.en}</span>
                <span lang="ml" className="block text-sm text-ink-soft">{d.ml}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Packages */}
      <Section tone="rice">
        <SectionHeading eyebrow="Sadya collections" title="Choose your leaf" lead="Every quote is prepared for your guest count, menu and venue." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {packages.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-3xl p-8 ${p.highlight ? "bg-green-deep text-rice" : "border border-green/15 bg-white"}`}>
              <p className={`eyebrow ${p.highlight ? "!text-brass-light" : ""}`}>{p.dishIds.length ? `${p.dishIds.length} items` : "Made to order"}</p>
              <h3 className={`mt-3 font-display text-3xl font-semibold ${p.highlight ? "text-rice" : "text-green-deep"}`}>{p.name}</h3>
              <p className={`mt-3 leading-relaxed ${p.highlight ? "text-rice/80" : "text-ink-soft"}`}>{p.summary}</p>
              <p className={`mt-6 font-semibold ${p.highlight ? "text-brass-light" : "text-green"}`}>{priceLabel(p)}</p>
              <div className="mt-auto pt-6">
                <Link href={`/contact?package=${p.id}#enquire`} className={`inline-flex items-center gap-2 font-semibold ${p.highlight ? "text-rice hover:text-brass-light" : "text-green hover:text-green-deep"}`}>
                  Ask for a quote <ArrowIcon />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center"><Link href="/packages" className="font-semibold text-green underline-offset-4 hover:underline">Compare collections and add-ons</Link></p>
      </Section>

      {/* Occasions */}
      <Section tone="white">
        <SectionHeading eyebrow="Occasions" title="For the days that matter" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {occasions.map((o) => {
            const inner = (
              <>
                <LampIcon className="h-8 w-8 text-brass" />
                <h3 className="mt-5 font-display text-3xl font-semibold text-green-deep">{o.name}</h3>
                {o.ml && <p lang="ml" className="mt-1 text-brass">{o.ml}</p>}
                <p className="mt-3 leading-relaxed text-ink-soft">{o.summary}</p>
                {o.href && <span className="mt-6 inline-flex items-center gap-2 font-semibold text-green">Learn more <ArrowIcon /></span>}
              </>
            );
            return o.href ? (
              <Link key={o.id} href={o.href} className="group rounded-3xl border border-green/10 bg-rice p-8 transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(8,61,39,.5)]">{inner}</Link>
            ) : (
              <div key={o.id} className="rounded-3xl border border-green/10 bg-rice p-8">{inner}</div>
            );
          })}
        </div>
      </Section>

      {/* Hospitality */}
      <Section tone="deep">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading eyebrow="Hospitality and serving" title="More than the food" lead={menuNotes.arrangements} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {addOns.map((a) => (
              <li key={a.id} className="rounded-2xl bg-white p-6">
                <p className="font-display text-2xl font-semibold text-green-deep">{a.name}</p>
                <p className="mt-1 text-ink-soft">{a.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Gallery (only when genuine photos exist) */}
      {gallery.length > 0 && (
        <Section tone="white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="From our recent occasions" />
            <Link href="/gallery" className="inline-flex shrink-0 items-center gap-2 font-semibold text-green hover:text-green-deep">See all photos <ArrowIcon /></Link>
          </div>
          <div className="mt-10"><GalleryGrid limit={6} /></div>
        </Section>
      )}

      {/* Reviews */}
      <Section tone="rice" id="reviews">
        <SectionHeading eyebrow="Customer feedback" title="In our guests' words" />
        <div className="mt-10">
          <ReviewsPanel />
        </div>
      </Section>

      {/* Find us */}
      <Section tone="deep" id="find-us">
        <SectionHeading eyebrow="Find us" title="Visit or message us" />
        <div className="mt-10">
          <FindUs />
        </div>
      </Section>

      {/* Enquiry */}
      <Section tone="rice" id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Enquire"
            title="Plan your Sadya with us"
            lead="Share a few details and WhatsApp opens with your enquiry ready to send. We reply with availability and a quote."
          />
          <EnquiryForm />
        </div>
      </Section>
    </>
  );
}

function Fact({ big, small }: { big: string; small: string }) {
  return (
    <div className="rounded-2xl border border-brass/25 bg-white px-3 py-6">
      <p className="font-display text-4xl font-semibold text-green-deep sm:text-5xl">{big}</p>
      <p className="mt-2 text-sm leading-snug text-ink-soft">{small}</p>
    </div>
  );
}
