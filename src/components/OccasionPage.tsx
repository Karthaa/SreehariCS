import Link from "next/link";
import { PageHero, Section, SectionHeading } from "./Section";
import EnquiryForm from "./EnquiryForm";
import WhatsAppButton from "./WhatsAppButton";
import SadyaLeaf from "./SadyaLeaf";
import { menuNotes } from "@/content/menu";
import { ArrowIcon } from "./icons";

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
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} ml={ml} lead={lead}>
        <WhatsAppButton variant="light" message={message} />
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="What to expect" title="Planned around your day" />
            <ul className="mt-8 space-y-6">
              {points.map((p) => (
                <li key={p.title} className="border-l-2 border-brass/60 pl-5">
                  <p className="font-display text-2xl font-semibold text-green-deep">{p.title}</p>
                  <p className="mt-1 leading-relaxed text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-ink-soft">{menuNotes.arrangements}</p>
            <div className="mt-6 flex flex-wrap gap-5">
              <Link href="/sadya" className="inline-flex items-center gap-2 font-semibold text-green hover:text-green-deep">See the full Sadya menu <ArrowIcon /></Link>
              <Link href="/packages" className="inline-flex items-center gap-2 font-semibold text-green hover:text-green-deep">Packages <ArrowIcon /></Link>
            </div>
          </div>
          <div>
            <SadyaLeaf stage={5} className="w-full drop-shadow-[0_30px_40px_rgba(8,61,39,.2)]" />
            <p className="mt-2 text-center text-xs text-ink-soft">Illustration of the Sreehari Sadya leaf.</p>
          </div>
        </div>
      </Section>
      <Section tone="deep" id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Enquire" title="Check your date" lead="Send your details and we will reply on WhatsApp with availability and a quote." />
          <EnquiryForm defaultOccasion={occasionId} />
        </div>
      </Section>
    </>
  );
}
