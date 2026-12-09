import Link from "next/link";
import PhotoFrame from "./PhotoFrame";
import EnquiryChecklist from "./EnquiryChecklist";
import { occasions } from "@/content/occasions";
import { PageHero, Section, SectionHeading } from "./Section";
import EnquiryForm from "./EnquiryForm";
import WhatsAppButton from "./WhatsAppButton";
import { menuNotes } from "@/content/menu";

type Props = {
  occasionId: string;
  eyebrow: string;
  title: string;
  ml: string;
  lead: string;
  points: { title: string; text: string }[];
  message: string;
};

export default function OccasionPage({ occasionId, eyebrow, title, ml, lead, points, message }: Props) {
  const photo = occasions.find((o) => o.id === occasionId)?.photo;
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} ml={ml} lead={lead}>
        <WhatsAppButton message={message} />
        <a href="#enquire" className="btn btn-outline">Check your date</a>
      </PageHero>
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="What to expect" title="Planned around your day" />
            <dl className="mt-10 border-t border-brass/40">
              {points.map((p) => (
                <div key={p.title} className="grid gap-1 border-b border-brass/25 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="font-display text-2xl leading-tight font-semibold text-green-deep">{p.title}</dt>
                  <dd className="leading-relaxed text-ink-soft sm:pt-1">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          {photo ? (
            <PhotoFrame photo={photo} ratio="4/5" sizes="(min-width: 1024px) 40vw, 100vw" />
          ) : (
            <aside className="kasavu-panel p-8 sm:p-10 lg:mt-24">
              <p className="eyebrow">Your occasion, your leaf</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{menuNotes.options}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">{menuNotes.arrangements}</p>
              <div className="mt-7 flex flex-col gap-3">
                <Link href="/sadya" className="link">See the dishes we commonly prepare</Link>
                <Link href="/packages" className="link">How arrangements and quotes work</Link>
              </div>
            </aside>
          )}
        </div>
      </Section>
      <Section tone="rice" id="enquire">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
          <div>
            <SectionHeading eyebrow="Enquire" title="Check your date" lead="Send your details and we will reply on WhatsApp to talk through availability and the arrangements." />
          </div>
          <EnquiryForm defaultOccasion={occasionId} className="lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          {/* On phones the checklist follows the form, so the form comes first. */}
          <EnquiryChecklist className="lg:col-start-1" />
        </div>
      </Section>
    </>
  );
}
