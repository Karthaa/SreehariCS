import { business } from "@/content/business";
import { PageHero, Section } from "@/components/Section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy", description: `How ${business.name} handles your information.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Your information" />
      <Section>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>This website does not store the details you type into the enquiry form. When you press the button, your browser opens WhatsApp with a message containing those details, and you choose whether to send it to {business.whatsapp.display}.</p>
          <p>Messages you send us on WhatsApp are used only to reply to your enquiry and plan your booking.</p>
          <p>We may use Cloudflare Web Analytics to count page visits. It does not use cookies or track you across other websites.</p>
          <p>Links to Google Maps and Google reviews take you to Google, whose own privacy policy applies there. The map is only loaded if you choose to show it.</p>
          <p>Questions? Message us on WhatsApp at {business.whatsapp.display}.</p>
        </div>
      </Section>
    </>
  );
}
