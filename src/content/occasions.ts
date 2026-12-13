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
 * Occasions shown on the site, as stated by the business (9 Dec 2026): weddings
 * and engagements, birthdays, housewarmings, family functions, religious and
 * cultural occasions, other special events and bulk catering, plus Onam.
 * Each href is that occasion's own service page. `id` values are used in
 * enquiry links (/contact?occasion=<id>), so keep existing ids stable.
 */
export const occasions: Occasion[] = [
  {
    id: "wedding",
    name: "Weddings and engagements",
    ml: "കല്യാണം, വിവാഹ നിശ്ചയം",
    href: "/wedding-catering",
    summary: "A traditional leaf for every guest, planned with your family around the muhurtham.",
  },
  {
    id: "onam",
    name: "Onam Sadya",
    ml: "ഓണസദ്യ",
    href: "/onam-sadya-catering",
    summary: "The festival feast for family gatherings, communities and workplaces. Book early for Thiruvonam week.",
  },
  {
    id: "housewarming",
    name: "Housewarming",
    ml: "ഗൃഹപ്രവേശം",
    href: "/housewarming-catering",
    summary: "A Sadya for family and friends on the day you move in, planned around the ceremony time.",
  },
  {
    id: "birthday",
    name: "Birthdays",
    ml: "പിറന്നാൾ",
    href: "/family-function-catering",
    summary: "A traditional meal for a birthday in the family, with the payasam everyone waits for.",
  },
  {
    id: "family",
    name: "Family functions",
    href: "/family-function-catering",
    summary: "Choroonu, naming ceremonies, anniversaries and poojas, with a full Sadya for your guests at home or at a hall.",
  },
  {
    id: "religious",
    name: "Religious and cultural occasions",
    href: "/pure-vegetarian-catering",
    summary: "Pure vegetarian food for religious and cultural gatherings. Tell us about the occasion and its customs.",
  },
  {
    id: "bulk",
    name: "Bulk catering",
    href: "/pure-vegetarian-catering",
    summary: "Larger gatherings and orders. Share the guest count and venue, and we will confirm what we can arrange.",
  },
  {
    id: "special",
    name: "Other special occasions",
    summary: "Something else to celebrate? Tell us about it and we will talk through the meal with you.",
  },
];

/** Gallery photos. Add only genuine Sreehari photos (file in /public/gallery). */
export type GalleryPhoto = { src: string; alt: string; width: number; height: number; occasion?: string; caption?: string };
export const gallery: GalleryPhoto[] = [
  // From the business's own Google profile, approved by the owner (9 Dec 2026).
  { src: "/photos/sadya-service-dining-hall.webp", alt: "Guests' tables laid with banana leaves and Sadya dishes in a long dining hall at a Sreehari Kerala Sadya service", width: 1920, height: 1080, caption: "A Sreehari Sadya service" },
];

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
    id: "wedding-kochi",
    title: "A wedding Sadya",
    guests: "Scenario: a large wedding, about 300 guests",
    points: ["Serving planned around the muhurtham time", "A traditional leaf, with the family's choice of payasam", "Serving staff and paper rolls requested", "Quote shared after the dishes and arrangements are agreed"],
  },
  {
    id: "onam-angamaly",
    title: "An Onam Sadya",
    guests: "Scenario: a festival gathering, about 120 guests",
    points: ["Date booked early for the festival days", "Dishes agreed with the organisers", "Glasses and cleaning help after the meal", "Venue confirmed before the quote"],
  },
  {
    id: "family-perumbavoor",
    title: "A family function at home",
    guests: "Scenario: a family ceremony at home",
    points: ["A smaller selection chosen with the family", "Serving time fixed around the function", "Only the help the family asked for", "Everything confirmed on WhatsApp"],
  },
];
