/**
 * Genuine Sreehari photographs, by where they appear on the site.
 *
 * Every slot is `null` until the owner supplies a real photo. A `null` slot
 * shows nothing at all: no placeholder, no stock image. Put files in
 * /public/photos (about 2000 px on the long side, WebP or JPEG) and fill in
 * the slot with honest alt text describing what is actually in the photo.
 *
 * Never use stock, AI-generated or unrelated food photography here.
 */
export type Photo = { src: string; alt: string; width: number; height: number; small?: string; caption?: string };

export const photos: Record<
  | "hero" // Landscape 16:9, at least 2400 px wide: a full Sadya leaf from above in daylight. Replaces the AI film.
  | "payasam" // Landscape 16:9: payasam in the uruli or being served. Replaces the AI palada illustration.
  | "homeLeaf" // A complete Sadya served on banana leaf, close and well lit.
  | "homeServing" // The team serving at a real event (rows of leaves, servers).
  | "menuFeature" // Payasam or a few curries, plated or in serving vessels.
  | "founder" // Suresh Kartha, ideally in the kitchen or at an event.
  | "hospitality", // Serving staff or hall set-up at an event.
  Photo | null
> = {
  // From the business's own Google profile, approved by the owner for the website (9 Dec 2026).
  hero: {
    src: "/photos/sadya-service-dining-hall.webp",
    small: "/photos/sadya-service-dining-hall-960.webp",
    alt: "Guests' tables laid with banana leaves and Sadya dishes in a long dining hall at a Sreehari Kerala Sadya service",
    caption: "A Sreehari Sadya service",
    width: 1920,
    height: 1080,
  },
  payasam: null,
  homeLeaf: null,
  homeServing: null,
  menuFeature: null,
  founder: null,
  hospitality: null,
};
