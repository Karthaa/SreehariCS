export type Occasion = {
  id: string;
  name: string;
  ml?: string;
  href?: string;
  summary: string;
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
    summary: "A full leaf for every guest, planned with you around your muhurtham.",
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
export const testimonials: Testimonial[] = [];
