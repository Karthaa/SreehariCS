export type Occasion = {
  id: string;
  name: string;
  ml?: string;
  href?: string;
  summary: string;
  /**
   * Optional genuine Sreehari photo for this occasion (file in /public/gallery).
   * Shown on the occasion card and landing page only when set; nothing is
   * shown in its place until then. Never use stock or AI-generated images.
   */
  photo?: GalleryPhoto;
};

/**
 * Occasions shown on the site. Only add occasions the owner confirms.
 * Wedding and Onam have their own landing pages.
 */
export const occasions: Occasion[] = [
  {
    id: "wedding",
    name: "Wedding Sadya",
    ml: "കല്യാണ സദ്യ",
    href: "/occasions/wedding-sadya",
    summary: "A traditional leaf for every guest, planned with you around your muhurtham.",
  },
  {
    id: "onam",
    name: "Onam Sadya",
    ml: "ഓണസദ്യ",
    href: "/occasions/onam-sadya",
    summary: "The festival feast for your family, community or workplace. Book early for Thiruvonam week.",
  },
  {
    id: "special",
    name: "Other special occasions",
    summary: "Family celebrations and gatherings where a traditional vegetarian Sadya belongs. Tell us about yours.",
  },
];

/** Gallery photos. Add only genuine Sreehari photos (file in /public/gallery). */
export type GalleryPhoto = { src: string; alt: string; width: number; height: number; occasion?: string };
export const gallery: GalleryPhoto[] = [];

/** Genuine customer feedback, added only with the customer's permission. */
export type Testimonial = { quote: string; name: string; occasion?: string; date?: string; source: "google" | "direct" };
export const testimonials: Testimonial[] = [
  // Public Google review, shown word for word (typos kept) with the owner's approval, 1 Dec 2026.
  { quote: "Amzinh and super food no words to say all are appreciated. Thanku", name: "Bindu K M", source: "google" },
];

/**
 * Example occasions: illustrations of how a Sadya might be planned.
 * They are NOT past bookings or customer reviews and are always labelled
 * "Example" on the site. Never add names, quotes or ratings here.
 */
export type ExampleOccasion = { id: string; title: string; guests: string; points: string[] };
export const exampleOccasions: ExampleOccasion[] = [
  {
    id: "wedding-aluva",
    title: "A wedding Sadya near Aluva",
    guests: "Scenario: about 300 guests",
    points: ["Serving planned around the muhurtham time", "A traditional leaf, with the family's choice of payasam", "Serving staff and paper rolls requested", "Quote shared after the dishes and arrangements are agreed"],
  },
  {
    id: "onam-angamaly",
    title: "An Onam Sadya in Angamaly",
    guests: "Scenario: about 120 guests",
    points: ["Date booked early for the festival days", "Dishes agreed with the organisers", "Glasses and cleaning help after the meal", "Venue confirmed before the quote"],
  },
  {
    id: "family-perumbavoor",
    title: "A family function at home in Perumbavoor",
    guests: "Scenario: about 60 guests",
    points: ["A smaller selection chosen with the family", "Serving time fixed around the function", "Only the help the family asked for", "Everything confirmed on WhatsApp"],
  },
];
