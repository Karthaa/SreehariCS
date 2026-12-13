import { business, whatsappLink, defaultEnquiryMessage, reviewWriteHref } from "@/content/business";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import EnquiryForm from "@/components/EnquiryForm";
import EnquiryChecklist from "@/components/EnquiryChecklist";
import FindUs from "@/components/FindUs";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact and Find Us",
  description: `Enquire about Sadya catering in Ernakulam on WhatsApp ${business.whatsapp.display}, or find Sreehari on Google Maps.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Let's plan your Sadya"
        lead="WhatsApp is the quickest way to reach us. Send a message directly, or use the form below to put your details together first."
        aside={
          <div className="kasavu-panel p-7 sm:p-8">
            <p className="eyebrow">{business.callsEnabled ? "WhatsApp and phone" : "WhatsApp"}</p>
            <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="mt-4 flex min-h-11 items-center gap-3 font-display text-[2rem] leading-none font-semibold text-green-deep hover:text-green">
              <WhatsAppIcon className="h-6 w-6 text-whatsapp" /> {business.whatsapp.display}
              <span className="sr-only"> (opens WhatsApp)</span>
            </a>
            {business.hours && <p className="mt-3 font-semibold text-green-deep">{business.hours}</p>}
            {business.callsEnabled ? (
              <>
                <p className="mt-3 text-sm text-ink-soft">The same number takes calls.</p>
                <a href={`tel:${business.phone.tel}`} className="btn btn-outline mt-6 w-full sm:w-auto">
                  <PhoneIcon /> Call {business.phone.display}
                </a>
              </>
            ) : (
              <p className="mt-3 text-sm text-ink-soft">Message us on WhatsApp and we will reply there.</p>
            )}
            <p className="mt-4 text-sm text-ink-soft">
              Email: <a href={`mailto:${business.email}`} className="font-semibold text-green-deep underline underline-offset-4 break-all">{business.email}</a>
            </p>
            <p className="mt-2 text-sm text-ink-soft">FSSAI Reg. No. {business.fssaiReg}</p>
          </div>
        }
      >
        <WhatsAppButton size="lg" />
      </PageHero>
      <Section id="enquire" tone="white">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr]">
          <div>
            <SectionHeading eyebrow="Enquiry form" title="Your Sadya details" lead="Best for weddings and larger family functions. Fill in your date, venue and guest count; WhatsApp opens with a ready message, and you can edit it before sending." />
          </div>
          <EnquiryForm className="lg:col-start-2 lg:row-span-2 lg:row-start-1" />
          {/* On phones the checklist follows the form, so the form comes first. */}
          <EnquiryChecklist className="lg:col-start-1" />
        </div>
      </Section>
      <Section tone="deep" id="find-us">
        <SectionHeading eyebrow="Find us" title="Location" />
        <div className="mt-10"><FindUs /></div>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-1 text-[0.95rem] [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
          <a href={business.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="link">Sreehari on Google Maps</a>
          <a href={business.google.reviewsReadUrl} target="_blank" rel="noopener noreferrer" className="link">Read Google reviews</a>
          <a href={reviewWriteHref()} target="_blank" rel="noopener noreferrer" className="link">Write a Google review</a>
        </p>
      </Section>
    </>
  );
}
