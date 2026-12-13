import Link from "next/link";
import type { ReactNode } from "react";
import PhotoFrame from "./PhotoFrame";
import EnquiryChecklist from "./EnquiryChecklist";
import { occasions } from "@/content/occasions";
import { PageHero, Section, SectionHeading } from "./Section";
import EnquiryForm from "./EnquiryForm";
import WhatsAppButton from "./WhatsAppButton";
import CallButton from "./CallButton";
import Faq from "./Faq";
import type { FaqItem } from "@/content/faq";
import { serviceJsonLd, type Crumb } from "@/lib/seo";
import JsonLd from "./JsonLd";

type Props = {
  /** Enquiry form preset (an occasion id), or "" for none. */
  occasionId: string;
  /** Breadcrumb trail below Home; the last item is this page. */
  crumbs: Crumb[];
  title: string;
  ml?: string;
  lead?: string;
  /** Plain-text summary for the Service structured data; defaults to the lead. */
  description?: string;
  /** Short paragraphs of page-specific copy shown under the hero. */
  intro: ReactNode[];
  points: { title: string; text: string }[];
  faqs: FaqItem[];
  related: { href: string; label: string }[];
  message: string;
};

/** Layout shared by the service pages: hero, what to expect, questions, related pages and the enquiry form. */
export default function OccasionPage({ occasionId, crumbs, title, ml, lead, description, intro, points, faqs, related, message }: Props) {
  const photo = occasions.find((o) => o.id === occasionId)?.photo;
  const here = crumbs[crumbs.length - 1];
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: here.name, path: here.path, description: description ?? lead ?? title })} />
      <PageHero crumbs={crumbs} title={title} ml={ml} lead={lead}>
        <WhatsAppButton message={message} />
        <CallButton />
      </PageHero>
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
              {intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <h2 className="mt-14 font-display text-[2.2rem] leading-tight font-semibold text-green-deep sm:text-[2.6rem]">What to expect</h2>
            <dl className="mt-8 border-t border-brass/40">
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
            <aside className="kasavu-panel p-8 sm:p-10 lg:mt-4">
              <h2 className="font-display text-2xl font-semibold text-green-deep">Related pages</h2>
              <ul className="mt-4 flex flex-col">
                {related.map((r) => (
                  <li key={r.href}><Link href={r.href} className="link inline-flex min-h-11 items-center">{r.label}</Link></li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </Section>
      <Section tone="rice">
        <SectionHeading eyebrow="Questions" title="Before you enquire" />
        <div className="mt-10 max-w-4xl"><Faq items={faqs} /></div>
        {here.path !== "/kerala-sadya-catering" && (
          <p className="mt-8 max-w-4xl text-lg leading-relaxed text-ink-soft">
            More answers on dishes, serving help and quotes: <Link href="/kerala-sadya-catering" className="link">Kerala Sadya catering in Ernakulam and Kochi</Link>
          </p>
        )}
      </Section>
      <Section tone="white" id="enquire">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
          <div>
            <SectionHeading eyebrow="Enquire" title="Check your date" lead="Best for weddings and larger family functions. Tell us your date, venue and guest count, and we will reply on WhatsApp to talk through availability and the arrangements." />
          </div>
          <EnquiryForm defaultOccasion={occasionId} className="lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          {/* On phones the checklist follows the form, so the form comes first. */}
          <EnquiryChecklist className="lg:col-start-1" />
        </div>
      </Section>
    </>
  );
}
