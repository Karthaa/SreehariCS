import { business } from "@/content/business";
import { PageHero, Section } from "@/components/Section";
import { pageMeta } from "@/lib/seo";
import { clarityId, gaId } from "@/lib/track";

export const metadata = pageMeta({ title: "Privacy", description: `How ${business.name} handles your information.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy", path: "/privacy" }]} title="Your information" />
      <Section>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
          <p><strong className="text-green-deep">Enquiry form and dish shortlist.</strong> What you type stays in your browser. This website does not send it to a server or store it. When you press &ldquo;Send on WhatsApp&rdquo; or another WhatsApp button, your browser opens WhatsApp with a message containing those details, and nothing is sent until you press Send in WhatsApp to {business.whatsapp.display}.</p>
          <p><strong className="text-green-deep">WhatsApp messages.</strong> Messages you send us are used only to reply to your enquiry and plan your booking. WhatsApp&apos;s own privacy policy applies to the app.</p>
          {gaId ? (
            <p><strong className="text-green-deep">Cookies and analytics.</strong> We use Google Analytics to count visits and how many people press the WhatsApp, call and enquiry buttons. It sets cookies and sends Google technical data such as the page visited and your approximate location. It never receives what you type in the enquiry form. We use no advertising tools.</p>
          ) : (
            <p><strong className="text-green-deep">Cookies and analytics.</strong> This website sets no cookies and does not currently use any analytics or advertising tools.</p>
          )}
          {clarityId && (
            <p><strong className="text-green-deep">Heatmaps.</strong> We use Microsoft Clarity to see, in aggregate, how visitors scroll and click, so we can improve the pages. It sets cookies and records page interactions with all text you type and all numbers masked, so it never captures form entries or phone numbers. Microsoft&apos;s privacy statement applies.</p>
          )}
          <p><strong className="text-green-deep">Hosting.</strong> The site is hosted on Cloudflare, which processes technical request data (such as your IP address and browser type) to deliver and protect the site, and may keep short-term logs.</p>
          <p><strong className="text-green-deep">Google.</strong> Links to Google Maps and Google reviews take you to Google, whose own privacy policy applies there. No Google content is loaded on this site until you follow one of those links.</p>
          <p>Questions? Message us on WhatsApp at {business.whatsapp.display}, or email <a href={`mailto:${business.email}`} className="link break-all">{business.email}</a>.</p>
        </div>
      </Section>
    </>
  );
}
