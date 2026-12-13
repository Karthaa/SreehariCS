// /llms.txt: a plain-text summary for AI assistants, built from the same
// business data the pages use. Same facts as the site; nothing extra.
import { business, siteUrl } from "@/content/business";

export const dynamic = "force-static";

const pages: [string, string, string][] = [
  ["/", "Home", "Pure vegetarian Kerala Sadya catering across Ernakulam and Kochi, served on banana leaf."],
  ["/kerala-sadya-catering", "Kerala Sadya catering in Ernakulam and Kochi", "Dishes, how we plan a Sadya, occasions and common questions."],
  ["/sadya", "Sadya menu", "The traditional Kerala Sadya dishes we commonly prepare."],
  ["/wedding-catering", "Wedding Sadya", "Weddings and engagements in Ernakulam and Kochi."],
  ["/onam-sadya-catering", "Onam Sadya", "Onam Sadya for families, associations and workplaces."],
  ["/housewarming-catering", "Housewarming Sadya", "Sadya for a housewarming (Grihapravesham), timed to the ceremony."],
  ["/family-function-catering", "Family functions and birthdays", "Sadya at home or at a hall."],
  ["/pure-vegetarian-catering", "Pure vegetarian catering", "Religious and cultural occasions, family events and bulk orders."],
  ["/occasions", "Occasions", "All the occasions we cater for."],
  ["/packages", "Planning and quotes", "Quotes depend on the occasion, guest count, dishes and venue."],
  ["/services", "Hospitality", "Serving staff, paper rolls, glasses and cleaning help on request."],
  ["/areas", "Areas we cater", "Where we cater in Ernakulam district and beyond."],
  ["/about", "About", "Who we are."],
  ["/reviews", "Reviews", "Genuine Google reviews."],
  ["/contact", "Contact", "WhatsApp, phone, email and location."],
];

export function GET() {
  const towns = business.areasServed.filter((a) => a !== "Ernakulam").join(", ");
  const lines = [
    `# ${business.name}`,
    "",
    `> ${business.positioning}. Pure vegetarian Kerala Sadya catering, served on banana leaf, for weddings, engagements, housewarmings, Onam and family functions. Based in Ernakulam, Kerala.`,
    "",
    `- Owner: ${business.owner.name} (${business.owner.role})`,
    `- Areas: Ernakulam district, including ${towns}; selected weddings and larger functions in parts of Alappuzha and Thrissur districts`,
    `- WhatsApp: ${business.whatsapp.display} (https://wa.me/${business.whatsapp.number})`,
    ...(business.callsEnabled ? [`- Phone: ${business.phone.display}`] : []),
    `- Email: ${business.email}`,
    ...(business.hours ? [`- Hours: ${business.hours}`] : []),
    `- FSSAI Reg. No. ${business.fssaiReg}`,
    `- Address: ${business.address.display.join(" ")}`,
    "",
    "## What people search for",
    "",
    "- Kerala Sadya (Sadhya, സദ്യ) catering in Ernakulam and Kochi (Cochin)",
    "- Wedding Sadya (kalyana Sadya, കല്യാണ സദ്യ) and engagement Sadya",
    "- Onam Sadya (Onasadya, ഓണസദ്യ) in Ernakulam and Kochi",
    "- Housewarming Sadya (gruhapravesham, paalu kaachal)",
    "- Pure vegetarian catering, veg catering services and pure veg caterers in Ernakulam and Kochi",
    "- Banana leaf Sadya for family functions and birthdays",
    `- Sadya catering near ${towns}`,
    "",
    "## Questions and answers",
    "",
    "- Do you cater Sadya in Kochi? Yes, in Kochi and across Ernakulam district; send the venue to confirm.",
    "- Is the catering pure vegetarian? Yes. Everything is vegetarian.",
    "- Is the Sadya served on banana leaf? Yes, a fresh banana leaf for every guest.",
    "- Can we choose the dishes? Yes. There is no fixed menu; we suggest dishes, you add or leave out what you want, and we send a quote.",
    `- How do we enquire? WhatsApp ${business.whatsapp.display} with your date, venue and guest count.`,
    "",
    "## Pages",
    "",
    ...pages.map(([path, title, desc]) => `- [${title}](${siteUrl}${path === "/" ? "/" : path}): ${desc}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
