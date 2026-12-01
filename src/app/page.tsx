import Link from "next/link";
import { business } from "@/content/business";
import { dishById, menuNotes } from "@/content/menu";
import { occasions, gallery } from "@/content/occasions";
import { photos } from "@/content/photos";
import HeroMedia from "@/components/HeroMedia";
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
      {/* HERO: AI-generated Sadya film (poster first). Food visual dominant, WhatsApp the main action. */}
      <section className="relative overflow-hidden bg-green-deep text-rice">
        <LeafPattern />
        <div className="relative mx-auto grid max-w-6xl items-center gap-7 px-5 pt-5 pb-12 sm:px-8 sm:pt-8 lg:grid-cols-[0.72fr_1.4fr] lg:gap-10 lg:pt-14 lg:pb-16">
          <div>
            <p className="rise font-display text-xl text-brass-light sm:text-2xl">{business.name}</p>
            <h1 className="rise rise-2 mt-3 font-display text-[2.6rem] leading-[1.03] font-semibold text-balance sm:text-6xl lg:text-[3.6rem] xl:text-[3.9rem]">
              A Kerala Sadya, planned with your family.
            </h1>
            <p className="rise rise-3 mt-5 max-w-md text-lg leading-relaxed text-rice/85">
              Traditional pure vegetarian Sadya catering for weddings, Onam and family occasions in Ernakulam.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              <Link href="/sadya" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rice/35 px-6 py-3 font-semibold text-rice transition-colors hover:bg-rice hover:text-green-deep">
                Explore the Sadya <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="order-first -mx-5 sm:mx-0 lg:order-none xl:-mr-12 min-[1400px]:-mr-24"><HeroMedia /></div>
        </div>
        <div className="kasavu" />
      </section>

      {/* 1. Short introduction */}
      <Section tone="rice">
        <div className={`grid gap-12 ${photos.homeLeaf ? "lg:grid-cols-[1fr_0.9fr] lg:items-center" : "lg:grid-cols-[1.1fr_0.9fr] lg:items-end"}`}>
          <SectionHeading
            eyebrow={`Sreehari, ${business.market}`}
            title="Pure vegetarian, served on the leaf"
            lead={<>Led by {business.owner.name}, Sreehari specialises in the traditional Kerala Sadya. Every occasion is different, so the dishes, the number of guests and the serving are talked through with you before anything is agreed.</>}
          />
          {photos.homeLeaf ? (
            <PhotoFrame photo={photos.homeLeaf} ratio="4/5" />
          ) : (
            <aside className="border-l border-brass/50 pl-8 lg:mb-2">
              <p className="font-display text-[1.75rem] leading-snug text-green-deep italic">{business.tagline}</p>
              <p className="mt-5"><Link href="/about" className="link">About Sreehari</Link></p>
            </aside>
          )}
        </div>
      </Section>

      {/* 2. Sadya preview */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="The Sadya" title="Dishes families know and love" lead="A preview of the Kerala Sadya dishes we commonly prepare. They are recommendations: your Sadya is planned with you." />
            <p className="mt-8"><Link href="/sadya" className="link">See the full list and make a shortlist</Link></p>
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

      {/* 3. Palada */}
      <section className="relative overflow-hidden border-y border-brass/25 bg-rice-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <figure>
            <div className="relative overflow-hidden rounded-sm outline outline-1 outline-offset-[6px] outline-brass/35" style={{ aspectRatio: "2752 / 1536" }}>
              <img
                src="/illustrations/palada-1400.webp"
                srcSet="/illustrations/palada-800.webp 800w, /illustrations/palada-1400.webp 1400w"
                sizes="(min-width: 1024px) 520px, 100vw"
                width={1400}
                height={781}
                loading="lazy"
                decoding="async"
                alt="AI illustration of payasam in a brass vessel and small steel cups on a banana leaf"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-sm bg-green-deep px-2.5 py-1 text-xs font-semibold tracking-wide text-rice">AI illustration</span>
            </div>
            <figcaption className="mt-3 flex items-baseline gap-3 text-sm text-ink-soft"><span lang="ml" className="text-brass">പാലട പ്രഥമൻ</span> Palada Pradhaman, illustrated</figcaption>
          </figure>
          <div>
            <p className="eyebrow">The sweet finish</p>
            <h2 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-semibold text-balance text-green-deep sm:text-5xl">A payasam to end the meal well</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">Rice flakes in sweetened milk, the payasam many families look forward to. Ask about Palada Pradhaman, Gothambu Pradhaman or Parippu Pradhaman as part of your preferred Sadya selection.</p>
            <div className="mt-7"><WhatsAppButton variant="outline" message="Namaskaram, I would like to ask about payasam for my Sadya." /></div>
          </div>
        </div>
      </section>

      {/* 4. Flexible menu */}
      <Section tone="rice">
        <SectionHeading eyebrow="Your menu" title="Flexible, not fixed" lead={menuNotes.options} />
        <ul className="mt-12 grid border-t border-brass/35 md:grid-cols-3">
          {flexible.map((f) => (
            <li key={f.title} className="border-b border-brass/35 py-7 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <h3 className="font-display text-[1.75rem] leading-tight font-semibold text-green-deep">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Planning and serving (the detailed serving order now lives on /sadya) */}
      <Section tone="white">
        <SectionHeading eyebrow="Planning and serving" title="How we plan your Sadya" lead="There are no fixed packages to choose between. We work out the arrangements with you, and you see the quote before you confirm." />
        <ol className="mt-12 grid border-t border-brass/35 md:grid-cols-3">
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

      {/* 6. Occasions */}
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
                <Link href={o.href ?? `/contact?occasion=${o.id}#enquire`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brass-light hover:text-white">
                  {o.href ? "Read more" : "Enquire"}<span className="sr-only"> about {o.name}</span> <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery (only when genuine photos exist; never AI images) */}
      {gallery.length > 0 && (
        <Section tone="white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="From our recent occasions" />
            <Link href="/gallery" className="link shrink-0">See all photos</Link>
          </div>
          <div className="mt-10"><GalleryGrid limit={6} /></div>
        </Section>
      )}

      {/* 7. The Sreehari Experience + Google review links */}
      <Section tone="deep" id="experience">
        <ReviewSection />
      </Section>

      {/* 8. Location */}
      <Section tone="white" id="find-us">
        <SectionHeading eyebrow="Find us" title="Visit or message us" />
        <div className="mt-10">
          <FindUs />
        </div>
      </Section>

      {/* 9. Final WhatsApp enquiry */}
      <Section tone="rice" id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Enquire"
              title="Tell us about your occasion"
              lead="Share your date, venue and approximate guests. WhatsApp opens with your message ready; press Send in WhatsApp to reach us."
            />
            <div className="mt-8">
              <WhatsAppButton size="lg" />
            </div>
            <EnquiryChecklist className="mt-10" />
          </div>
          <EnquiryForm />
        </div>
      </Section>
    </>
  );
}

const menuTaste = [
  { label: "Curries (Kootan)", ids: ["avial", "olan", "kaalan", "sambar", "koottukari"] },
  { label: "Sides & relish", ids: ["thoran", "pachadi", "kichadi", "puli-inji"] },
  { label: "Payasam", ids: ["palada-pradhaman", "gothambu-pradhaman", "parippu-pradhaman"] },
];

const planSteps = [
  { title: "Tell us about the occasion", text: "The date, the venue or area, the approximate guest count and the kind of occasion.", href: "/contact#enquire", link: "Start an enquiry" },
  { title: "Talk through the dishes", text: "Use our dishes as a guide, tell us your preferences, and we discuss what suits your day.", href: "/sadya", link: "See the dishes" },
  { title: "Agree the arrangements", text: "Serving staff, paper rolls, glasses and cleaning help can be arranged on request, and included in your quote.", href: "/packages", link: "How quotes work" },
];

const flexible = [
  { title: "Start with our recommendations", text: "Begin from the dishes we commonly prepare for a traditional Sadya." },
  { title: "Ask for additional dishes", text: "Tell us about any dish you would like that is not on our list, and we will discuss it with you." },
  { title: "Leave out what you prefer", text: "Skip anything your family would rather not have. The final leaf is agreed with you." },
];
