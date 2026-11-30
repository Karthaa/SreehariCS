import { business, whatsappLink, defaultEnquiryMessage } from "@/content/business";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import EnquiryForm from "@/components/EnquiryForm";
import FindUs from "@/components/FindUs";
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
      <PageHero eyebrow="Contact" title="Let's plan your Sadya" lead="The quickest way to reach us is WhatsApp. Use the form for a complete enquiry, or message or call us directly.">
        <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-rice px-6 py-3 font-semibold text-green-deep hover:bg-white">
          <WhatsAppIcon /> {business.whatsapp.display}
        </a>
        <a href={`tel:${business.phone.tel}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rice/30 px-6 py-3 font-semibold text-rice hover:bg-rice hover:text-green-deep">
          <PhoneIcon /> Call us
        </a>
      </PageHero>
      <Section id="enquire">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Enquiry" title="Your Sadya details" lead="Fill in what you know. WhatsApp opens with a ready message; you can edit it before sending." />
          <EnquiryForm />
        </div>
      </Section>
      <Section tone="deep" id="find-us">
        <SectionHeading eyebrow="Find us" title="Location" />
        <div className="mt-10"><FindUs /></div>
      </Section>
    </>
  );
}
