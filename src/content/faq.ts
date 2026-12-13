import { business } from "./business";
import { menuNotes } from "./menu";

/**
 * Questions visitors ask before enquiring. Every answer restates something
 * already confirmed elsewhere on the site (business.ts, menu.ts, packages.ts).
 * Do not add prices, capacities, minimum orders, years or areas here.
 */
/** `rich` is an optional linked version of `a` for display; `a` stays the plain text used in FAQPage data. */
export type FaqItem = { q: string; a: string; rich?: import("react").ReactNode };

export const faqs: FaqItem[] = [
  {
    q: "Is all of your food vegetarian?",
    a: "Yes. Sreehari is a pure vegetarian caterer, and the traditional Kerala Sadya is at the heart of what we prepare.",
  },
  {
    q: "Which occasions do you cater for?",
    a: "Weddings and engagements, Onam, housewarmings, birthdays, family functions, religious and cultural occasions, bulk catering and other special events. Tell us about yours.",
  },
  {
    q: "Can we choose the dishes?",
    a: `Yes. Our dishes are recommendations, not a fixed combination. ${menuNotes.customise}`,
  },
  {
    q: "How is the price worked out?",
    a: "There are no fixed packages. Your quote depends on the guest count, the dishes you choose, the date and serving time, the venue, and any serving arrangements you ask for. You see the quote before you confirm anything.",
  },
  {
    q: "Do you provide serving staff?",
    a: `On request. ${menuNotes.arrangements}`,
  },
  {
    q: "Where do you cater?",
    a: business.serviceAreaText,
  },
  {
    q: "How do we book?",
    a: "Send your date, venue or area and approximate guest count on WhatsApp, or use the enquiry form. We talk through the dishes and arrangements, confirm availability, and send you a quote. When you are happy with it, you confirm.",
  },
  {
    q: "How early should we enquire?",
    a: "As soon as you have a date, so we can check availability. Book early for Thiruvonam week, when many families plan a Sadya.",
  },
];
