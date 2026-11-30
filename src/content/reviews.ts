/**
 * Content for the "Kind words and experiences" carousel.
 *
 * 1. GENUINE CUSTOMER FEEDBACK goes in `testimonials` in occasions.ts. Only
 *    add a review the customer actually wrote, keep its meaning, use the
 *    public name they used, and set `source` ("google" or "direct"). Do not
 *    edit wording to make it sound better, invent a place, or add star
 *    ratings. Genuine testimonials are shown first in the carousel.
 *
 * 2. BRAND HIGHLIGHTS below are Sreehari's own words about its food and
 *    service. They are labelled "From Sreehari" on the site and must never
 *    be given a customer name, a location, a rating or quotation marks.
 *
 * Google listing checked on 30 Nov 2026: 19 Google reviews, most with a
 * rating only and no written comment, so there is not yet enough written
 * feedback to fill a testimonial carousel. See the report for details.
 */
export type Highlight = { id: string; eyebrow: string; title: string; ml?: string; text: string; icon: "leaf" | "family" | "serve" | "payasam" | "pin" };

export const highlights: Highlight[] = [
  {
    id: "flavours",
    eyebrow: "Traditional flavours",
    title: "The taste of a Sadya at home",
    ml: "അവിയൽ · ഓലൻ · കാളൻ",
    text: "Avial, olan, kaalan and the rest, each with its own balance of coconut, curd and spice, cooked the way Kerala families know them.",
    icon: "leaf",
  },
  {
    id: "planning",
    eyebrow: "Planned with you",
    title: "Around your family's preferences",
    text: "Tell us the dishes your family loves and anything you would rather leave out. The leaf is agreed with you, not fixed in advance.",
    icon: "family",
  },
  {
    id: "hospitality",
    eyebrow: "On the day",
    title: "Warm, unhurried serving",
    text: "Serving staff, paper rolls, glasses and cleaning help can be arranged on request, so your family can be with your guests.",
    icon: "serve",
  },
  {
    id: "payasam",
    eyebrow: "The finishing touch",
    title: "Payasam to close the meal",
    ml: "പാലട പ്രഥമൻ",
    text: "Palada pradhaman, or gothambu or parippu pradhaman, made with patience: the sweet ending guests remember.",
    icon: "payasam",
  },
  {
    id: "nearby",
    eyebrow: "Near you",
    title: "Aluva, Perumbavoor, Angamaly, Ernakulam",
    text: "Planning a Sadya in or around these areas? Share your venue when you enquire, and we will confirm whether we can serve there.",
    icon: "pin",
  },
];
