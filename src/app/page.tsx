import Link from "next/link";
import { business } from "@/content/business";
import { dishById } from "@/content/menu";
import { occasions, gallery } from "@/content/occasions";
import { photos } from "@/content/photos";
import HeroMedia from "@/components/HeroMedia";
import WhatsAppButton from "@/components/WhatsAppButton";
import EnquiryForm from "@/components/EnquiryForm";
import EnquiryChecklist from "@/components/EnquiryChecklist";
import FindUs from "@/components/FindUs";
import { GoogleFeedback } from "@/components/ReviewSection";
import Faq from "@/components/Faq";
import GalleryGrid from "@/components/GalleryGrid";
import PhotoFrame from "@/components/PhotoFrame";
import { Section, SectionHeading, LeafPattern, MaskWords } from "@/components/Section";
import { ArrowIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pure Vegetarian Sadya Catering in Ernakulam | Sreehari",
  absoluteTitle: true,
  description:
    "Pure vegetarian Kerala Sadya catering across Ernakulam and Kochi for weddings and larger family functions, served on banana leaf. Get a quote on WhatsApp.",
  path: "/",
});

export default function Home() {
  const payasamPhoto = photos.payasam;
  return (
    <>
      {/* HERO: food visual first on phones, the quote action always in the first screen. */}
      <section className="relative overflow-hidden bg-green-deep text-rice">
        <LeafPattern />
        <div className="relative mx-auto grid max-w-6xl items-center gap-5 px-5 pt-0 pb-10 sm:gap-7 sm:pt-8 sm:pb-12 sm:px-8 lg:grid-cols-[0.9fr_1.25fr] lg:gap-10 lg:pt-14 lg:pb-16">
          <div>
            <p className="rise hidden font-display text-xl text-brass-light sm:block sm:text-2xl">{business.name}</p>
            <h1 className="font-display text-[2.35rem] sm:mt-3 leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-[3.5rem] xl:text-[3.85rem]" aria-label={heroTitle}>
              <MaskWords text={heroTitle} />
            </h1>
            <p className="rise rise-3 mt-4 max-w-md text-[1.05rem] leading-relaxed text-rice/85 sm:mt-5 sm:text-lg">
              Pure vegetarian Kerala Sadya on banana leaf, for weddings, engagements, housewarmings, birthdays and family functions across Ernakulam and Kochi.
            </p>
            <div className="rise rise-4 mt-6 flex flex-wrap gap-3 sm:mt-8">
              <WhatsAppButton size="lg" />
              <a href="#occasions" className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-rice/35 px-6 py-3 font-semibold text-rice hover:bg-rice hover:text-green-deep">
                Explore our catering services <ArrowIcon />
              </a>
            </div>
            <ul className="rise rise-4 mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-rice/15 pt-5 text-[0.95rem] text-rice/80">
              {["Pure vegetarian", "Served on banana leaf", `Led by ${business.owner.name}`].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="h-px w-3 bg-brass-light" aria-hidden="true" />{t}</li>
              ))}
              <li className="flex items-center gap-2">
                <span className="h-px w-3 bg-brass-light" aria-hidden="true" />
                <Link href="/kerala-sadya-catering" className="inline-flex min-h-11 items-center underline decoration-brass-light/60 underline-offset-4 hover:text-white">Sadya catering in Ernakulam</Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-px w-3 bg-brass-light" aria-hidden="true" />
                <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline decoration-brass-light/60 underline-offset-4 hover:text-white">Google reviews<span className="sr-only"> (opens Google Maps)</span></a>
              </li>
            </ul>
          </div>
          <div className="order-first -mx-5 sm:mx-0 lg:order-none xl:-mr-10"><HeroMedia /></div>
        </div>
        <div className="kasavu" />
      </section>

      {/* 1. Who we are */}
      <Section tone="rice">
        <div className={`grid gap-12 ${photos.homeLeaf ? "lg:grid-cols-[1fr_0.9fr] lg:items-center" : "lg:grid-cols-[1.1fr_0.9fr] lg:items-end"}`}>
          <div className="reveal">
            <SectionHeading
              eyebrow={`Sreehari, ${business.market}`}
              title="Pure vegetarian, served on the leaf"
              lead={<>Led by {business.owner.name}, Sreehari specialises in the traditional Kerala Sadya, catering from Ernakulam for families in Kochi, Aluva, Perumbavoor and Angamaly. Every occasion is different, so the dishes, the number of guests and the serving are talked through with you before anything is agreed.</>}
            />
          </div>
          {photos.homeLeaf ? (
            <div className="reveal-img"><PhotoFrame photo={photos.homeLeaf} ratio="4/5" /></div>
          ) : (
            <aside className="reveal border-l border-brass/50 pl-8 lg:mb-2" style={{ ["--d" as string]: "120ms" }}>
              <p className="font-display text-[1.75rem] leading-snug text-green-deep italic">{business.tagline}</p>
              <p className="mt-5"><Link href="/about" className="link">About Sreehari</Link></p>
            </aside>
          )}
        </div>
      </Section>

      {/* 2. Occasions and catering services */}
      <section id="occasions" className="relative scroll-mt-20 overflow-hidden bg-green-deep text-rice">
        <LeafPattern />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="reveal grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading eyebrow="Catering services" title="For the days that matter" lead="A traditional Sadya, planned for the occasion, the guests and the family's wishes." light />
            <Link href="/occasions" className="link inline-flex min-h-11 items-center !text-brass-light hover:!text-white">All occasions</Link>
          </div>
          <ul className="mt-12 grid border-t border-brass-light/25 md:grid-cols-2 md:gap-x-12">
            {occasions.map((o) => (
              <li key={o.id} className="flex flex-col gap-1.5 border-b border-brass-light/25 py-5 sm:gap-2 sm:py-7">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-[1.65rem] leading-tight font-semibold sm:text-[2.1rem]">{o.name}</h3>
                  {o.ml && <p lang="ml" className="text-brass-light">{o.ml}</p>}
                </div>
                <p className="max-w-md leading-relaxed text-rice/80">{o.summary}</p>
                <p className="mt-1 flex flex-wrap gap-x-6">
                  <Link href={`/contact?occasion=${o.id}#enquire`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brass-light hover:text-white">
                    Ask for a quote<span className="sr-only"> for {o.name}</span> <ArrowIcon />
                  </Link>
                  {o.href && (
                    <Link href={o.href} className="inline-flex min-h-11 items-center font-semibold text-rice/80 underline decoration-rice/30 underline-offset-4 hover:text-white">
                      Read more<span className="sr-only"> about {o.name}</span>
                    </Link>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <WhatsAppButton variant="light" />
            <p className="text-rice/75">Not listed? Tell us about your occasion.</p>
          </div>
        </div>
      </section>

      {/* 3. The signature Sadya */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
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

      {/* 4. Payasam feature */}
      <section className="relative overflow-hidden border-y border-brass/25 bg-rice-deep">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <figure className="reveal-img">
            <div className="relative overflow-hidden rounded-sm outline outline-1 outline-offset-[6px] outline-brass/35" style={{ aspectRatio: payasamPhoto ? `${payasamPhoto.width} / ${payasamPhoto.height}` : "2752 / 1536" }}>
              {payasamPhoto ? (
                <img src={payasamPhoto.src} alt={payasamPhoto.alt} width={payasamPhoto.width} height={payasamPhoto.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <img
                  src="/illustrations/palada-1400.webp"
                  srcSet="/illustrations/palada-800.webp 800w, /illustrations/palada-1400.webp 1400w"
                  sizes="(min-width: 1024px) 540px, 100vw"
                  width={1400}
                  height={781}
                  loading="lazy"
                  decoding="async"
                  alt="AI illustration of payasam in a brass vessel and small steel cups on a banana leaf"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>
            {!payasamPhoto && <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-soft"><span className="whitespace-nowrap rounded-sm bg-green-deep px-2 py-0.5 text-xs font-semibold text-rice">AI illustration</span>{" "}<span lang="ml" className="text-brass">പാലട പ്രഥമൻ</span> Palada Pradhaman</p>}
            {!payasamPhoto && <p className="mt-2 text-sm text-ink-soft italic">An AI-generated illustration of payasam, not a photograph of Sreehari&apos;s food.</p>}
          </figure>
          <div className="reveal">
            <p className="eyebrow">The sweet finish</p>
            <h2 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-semibold text-balance text-green-deep sm:text-5xl">A payasam to end the meal well</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">Rice flakes in sweetened milk, the payasam many families look forward to. Ask about Palada Pradhaman, Gothambu Pradhaman or Parippu Pradhaman as part of your preferred Sadya selection.</p>
            <div className="mt-7"><WhatsAppButton variant="outline" label="Ask about payasam" message="Namaskaram, I would like to ask about payasam for my Sadya." /></div>
          </div>
        </div>
      </section>

      {/* 5. Why families choose Sreehari */}
      <Section tone="rice">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Why Sreehari" title="What you can expect from us" lead="Plain promises about how we work, and nothing we cannot keep." />
            <div className="mt-8"><WhatsAppButton /></div>
          </div>
          <ul className="border-t border-brass/40">
            {reasons.map((r) => (
              <li key={r.title} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-brass/25 py-7">
                <svg viewBox="0 0 24 12" className="mt-3 h-3 w-6 text-brass" aria-hidden="true"><path d="M2 6 C7 0 17 0 22 6 C17 12 7 12 2 6Z M2 6 H22" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight font-semibold text-green-deep">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 6. How the enquiry works */}
      <Section tone="white">
        <div className="reveal"><SectionHeading eyebrow="Planning and serving" title="How we plan your Sadya" lead="There are no fixed packages to choose between. We work out the arrangements with you, and you see the quote before you confirm." /></div>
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
        {photos.homeServing && <div className="reveal-img mt-16"><PhotoFrame photo={photos.homeServing} ratio="3/2" sizes="(min-width: 1152px) 1100px, 100vw" /></div>}
      </Section>

      {/* Gallery (only when genuine photos exist; never AI images) */}
      {/* The first gallery photo is already the hero, so the strip shows only once there are more. */}
      {gallery.length > 1 && (
        <Section tone="rice">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="From our recent occasions" />
            <Link href="/gallery" className="link shrink-0">See all photos</Link>
          </div>
          <div className="mt-10"><GalleryGrid limit={6} /></div>
        </Section>
      )}

      {/* 7. Genuine reviews */}
      <Section tone="deep" id="experience">
        <GoogleFeedback headingAs="h2" />
      </Section>

      {/* 8. Questions */}
      <Section tone="white" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
          <div className="reveal">
            <SectionHeading eyebrow="Questions" title="Before you enquire" lead="Short answers to what families usually ask. Anything else, just ask us on WhatsApp." />
          </div>
          <Faq />
        </div>
      </Section>

      {/* 9. Location */}
      <Section tone="rice" id="find-us">
        <div className="reveal"><SectionHeading eyebrow="Find us" title="Visit or message us" /></div>
        <div className="mt-10">
          <FindUs />
        </div>
      </Section>

      {/* 10. Final enquiry */}
      <Section tone="white" id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Enquire"
              title="Tell us about your occasion"
              lead="Best for weddings and larger family functions. Share your date, venue and approximate guests; WhatsApp opens with your message ready, and you press Send to reach us."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" />
              {business.callsEnabled && <a href={`tel:${business.phone.tel}`} className="btn btn-outline">Call {business.phone.display}</a>}
            </div>
          </div>
          <EnquiryForm className="lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          {/* On phones the checklist follows the form, so the form comes first. */}
          <EnquiryChecklist className="lg:col-start-1" />
        </div>
      </Section>
    </>
  );
}

const heroTitle = "A Kerala Sadya, planned with your family.";

const reasons = [
  { title: "Pure vegetarian, rooted in the Sadya", text: "Pure vegetarian catering, with the traditional Kerala Sadya and the banana leaf at its heart." },
  { title: "A menu shaped around your family", text: "Start with our recommended dishes, ask for something extra, or leave out what your family would rather not have." },
  { title: "Served with care", text: "Serving staff, paper rolls, glasses and cleaning assistance can be arranged on request, so the day runs smoothly." },
  { title: "A clear quote before you confirm", text: "Your quote is prepared for your guest count, dishes and venue, and you see it before anything is agreed." },
  { title: `Planned with ${business.owner.name}`, text: `${business.owner.name} and the team talk your Sadya through with you, from the first message to the day itself.` },
];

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
