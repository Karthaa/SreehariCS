import Link from "next/link";
import { business } from "@/content/business";
import { dishById, menuNotes } from "@/content/menu";
import { occasions, gallery } from "@/content/occasions";
import { photos } from "@/content/photos";
import HeroLeaf from "@/components/HeroLeaf";
import ServingSequence from "@/components/ServingSequence";
import WhatsAppButton from "@/components/WhatsAppButton";
import EnquiryForm from "@/components/EnquiryForm";
import EnquiryChecklist from "@/components/EnquiryChecklist";
import FindUs from "@/components/FindUs";
import ReviewSection from "@/components/ReviewSection";
import GalleryGrid from "@/components/GalleryGrid";
import PhotoFrame from "@/components/PhotoFrame";
import { Section, SectionHeading, LeafPattern } from "@/components/Section";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${business.name} | Kerala Sadya Catering, Ernakulam`,
  description:
    "Pure vegetarian Kerala Sadya catering in Ernakulam for weddings, Onam and family occasions. Dishes and arrangements planned with you. Enquire on WhatsApp.",
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* HERO: being developed separately. Keep this block as is until the new hero is integrated. */}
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

      {/* Who we are: picks up from the hero without repeating it */}
      <Section tone="rice">
        <div className={`grid gap-14 ${photos.homeLeaf ? "lg:grid-cols-[1fr_0.9fr] lg:items-center" : "lg:grid-cols-[1.1fr_0.9fr]"}`}>
          <div>
            <SectionHeading
              eyebrow={`Sreehari, ${business.market}`}
              title="A Sadya planned with your family, and served with care"
              lead={<>Led by {business.owner.name}, Sreehari is a pure vegetarian caterer whose speciality is the traditional Kerala Sadya. Every occasion is different, so the dishes, the guest count and the serving are talked through with you before anything is agreed.</>}
            />
            <dl className="mt-12 grid gap-0 border-t border-brass/35 sm:grid-cols-3">
              {[
                ["Pure vegetarian", "Vegetarian catering, start to finish."],
                ["On the leaf", "Served on banana leaf, the traditional way."],
                ["Planned with you", "Dishes and arrangements agreed for your day."],
              ].map(([t, d]) => (
                <div key={t} className="border-b border-brass/35 py-5 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                  <dt className="font-display text-2xl font-semibold text-green-deep">{t}</dt>
                  <dd className="mt-1 text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          {photos.homeLeaf ? (
            <PhotoFrame photo={photos.homeLeaf} ratio="4/5" />
          ) : (
            <aside className="self-end border-l border-brass/50 pl-8 lg:mb-3">
              <p className="font-display text-[1.9rem] leading-snug text-green-deep italic">Every leaf is planned for its occasion: the dishes, the number of guests, and the way it is served.</p>
              <p className="mt-6"><Link href="/about" className="link">About Sreehari</Link></p>
            </aside>
          )}
        </div>
      </Section>

      {/* How a Sadya is served */}
      <section className="border-y border-brass/20 bg-rice-deep">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow="On the day" title="From an empty leaf to a full Sadya" ml="സദ്യ വിളമ്പുന്നത്" />
          <div className="mt-12">
            <ServingSequence />
          </div>
        </div>
      </section>

      {/* A taste of the menu: a guide, no numbering */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="From our kitchen" title="A guide, not a fixed menu" lead={menuNotes.options} />
            <p className="mt-8"><Link href="/sadya" className="link">See the dishes we commonly prepare</Link></p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {menuTaste.map((g) => (
              <div key={g.label}>
                <p className="border-b border-brass/40 pb-3 font-display text-2xl font-semibold text-green-deep">{g.label}</p>
                <ul className="mt-4 space-y-3">
                  {g.ids.map((id) => dishById[id]).filter(Boolean).map((d) => (
                    <li key={d.id}>
                      <span className="block font-semibold text-green-deep">{d.en}</span>
                      <span lang="ml" className="block text-sm text-brass">{d.ml}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How we plan your Sadya: replaces separate packages and hospitality sections */}
      <Section tone="rice">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Planning" title="How we plan your Sadya" lead="There are no fixed packages to choose between. We work out the arrangements with you, and you see the quote before you confirm." />
        </div>
        <ol className="mt-14 grid gap-0 border-t border-brass/35 md:grid-cols-3">
          {planSteps.map((s, i) => (
            <li key={s.title} className="border-b border-brass/35 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <p className="font-display text-5xl leading-none text-brass/80">{i + 1}</p>
              <h3 className="mt-5 font-display text-[1.75rem] leading-tight font-semibold text-green-deep">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
              <p className="mt-5"><Link href={s.href} className="link">{s.link}</Link></p>
            </li>
          ))}
        </ol>
        {photos.homeServing && <PhotoFrame photo={photos.homeServing} ratio="3/2" sizes="(min-width: 1152px) 1100px, 100vw" className="mt-16" />}
      </Section>

      {/* Occasions: the one deep section mid-page */}
      <section className="relative overflow-hidden bg-green-deep text-rice">
        <LeafPattern />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow="Occasions" title="For the days that matter" light />
          <ul className="mt-12 border-t border-brass-light/25">
            {occasions.map((o) => (
              <li key={o.id} className="grid gap-3 border-b border-brass-light/25 py-8 md:grid-cols-[0.9fr_1.4fr_auto] md:items-baseline md:gap-10">
                <div>
                  <h3 className="font-display text-3xl font-semibold sm:text-4xl">{o.name}</h3>
                  {o.ml && <p lang="ml" className="mt-1 text-brass-light">{o.ml}</p>}
                </div>
                <p className="max-w-xl leading-relaxed text-rice/80">{o.summary}</p>
                <Link href={o.href ?? `/contact?occasion=${o.id}#enquire`} className="inline-flex items-center gap-2 font-semibold text-brass-light hover:text-white">
                  {o.href ? "Read more" : "Enquire"}<span className="sr-only"> about {o.name}</span> <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery (only when genuine photos exist) */}
      {gallery.length > 0 && (
        <Section tone="white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="From our recent occasions" />
            <Link href="/gallery" className="link shrink-0">See all photos</Link>
          </div>
          <div className="mt-10"><GalleryGrid limit={6} /></div>
        </Section>
      )}

      {/* Kind words and experiences: after the storytelling, before the final WhatsApp enquiry */}
      <Section tone="deep" id="reviews">
        <ReviewSection />
      </Section>

      {/* Enquiry */}
      <Section tone="rice" id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Enquire"
              title="Tell us about your occasion"
              lead="Fill in what you know. WhatsApp opens with your details ready to send, and we reply to talk through the arrangements."
            />
            <div className="mt-8">
              <WhatsAppButton size="lg" label="Check your date on WhatsApp" message="Namaskaram, I would like to check if Sreehari is available for my Sadya date." />
            </div>
            <EnquiryChecklist className="mt-10" />
          </div>
          <EnquiryForm />
        </div>
      </Section>

      {/* Find us */}
      <Section tone="white" id="find-us">
        <SectionHeading eyebrow="Find us" title="Visit or message us" />
        <div className="mt-10">
          <FindUs />
        </div>
      </Section>
    </>
  );
}

const menuTaste = [
  { label: "Curries", ids: ["avial", "olan", "kaalan", "sambar", "koottukari"] },
  { label: "Sides & relish", ids: ["thoran", "pachadi", "kichadi", "puli-inji"] },
  { label: "Payasam", ids: ["palada-pradhaman", "gothambu-pradhaman"] },
];

const planSteps = [
  { title: "Tell us about the occasion", text: "The date, the venue or area, the approximate guest count and the kind of occasion.", href: "/contact#enquire", link: "Start an enquiry" },
  { title: "Talk through the dishes", text: "Use our dishes as a guide, tell us your preferences, and we discuss what suits your day.", href: "/sadya", link: "See the dishes" },
  { title: "Agree the arrangements", text: "Serving staff, paper rolls, glasses and cleaning help can be arranged on request, and included in your quote.", href: "/packages", link: "How quotes work" },
];
