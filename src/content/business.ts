/**
 * Single source of truth for business details.
 *
 * Every page reads from this file. Change a value here and rebuild; nothing
 * else needs editing. Values marked `null` are not yet confirmed by the owner
 * and are never shown on the site until they are filled in.
 */

export const business = {
  /** Confirmed public-facing name (30 Nov 2026). */
  name: "Sreehari Pure Vegetarian Catering Service",
  shortName: "Sreehari",
  /** The logo's own wordmark reads "Sree Hari Catering Services"; the logo is used unchanged. */
  logoAlt: "Sreehari Pure Vegetarian Catering Service logo",
  tagline: "Tradition Served With Purity.",
  positioning: "Authentic Kerala Vegetarian Sadya Catering",
  market: "Ernakulam, Kerala",

  owner: {
    name: "Suresh Kartha",
    role: "Founder",
  },

  /**
   * Reported founding year. Kept hidden until confirmed, because a Facebook
   * listing currently says "25 years", which conflicts with 2010.
   * Set `showFoundingYear` to true once the owner confirms.
   */
  foundingYear: 2010,
  showFoundingYear: false,

  whatsapp: {
    /** E.164 without "+", as wa.me requires. */
    number: "919633149274",
    display: "+91 96331 49274",
  },
  /**
   * Call buttons and tel: links. The owner confirmed on 9 Dec 2026 that calls
   * to this number are answered. Set to false to hide every call link.
   */
  callsEnabled: true as boolean,
  /** Phone for calls. Same as WhatsApp (also shown on the Google profile). */
  phone: {
    tel: "+919633149274",
    display: "+91 96331 49274",
  },

  /** Public business email, chosen by the owner (13 Dec 2026). */
  email: "sreeharicateringservice@gmail.com",

  /** Food safety registration (a registration certificate, not a licence). Show exactly as given. */
  fssaiReg: "21319181000799",

  /** Address exactly as supplied by the owner. Nothing is added to it. */
  address: {
    lines: ["Kalathil Krishna Bhavan", "Near Kalathil Vettakorumakan Temple"],
    region: "Ernakulam, Kerala",
    /** Display form, exactly as the owner asked (1 Dec 2026). */
    display: ["Kalathil Krishna Bhavan,", "Near Kalathil Vettakorumakan Temple,", "Ernakulam, Kerala."],
    country: "IN",
  },

  /**
   * Service area wording. Exact coverage is not yet confirmed, so the site
   * only says where the business is based and invites enquiries.
   */
  serviceAreaText:
    "We are based in Ernakulam and cater across the district, including Kochi, Aluva, Perumbavoor and Angamaly. We also take selected weddings and larger functions in parts of Alappuzha and Thrissur districts. Tell us your venue when you enquire and we will confirm whether we can serve there.",
  /**
   * Places the owner confirmed on 9 Dec 2026. Only these are named as served
   * (site copy and areaServed). Do not add a town without the owner's word.
   */
  areasServed: ["Ernakulam", "Aluva", "Kakkanad", "Kalamassery", "Edappally", "Kizhakkambalam", "Kochi", "Perumbavoor", "Angamaly"],
  /** Districts where only selected larger functions are taken (owner, 9 Dec 2026). No pages for these. */
  partAreas: ["Alappuzha", "Thrissur"],

  google: {
    /** Supplied share link, tested in a real browser on 30 Nov 2026. */
    mapsShareUrl: "https://share.google/F1KX7LJ8n4786PxZW",
    /**
     * Directions. The share link above lands on a Google Search page on
     * desktop, so directions use the Google Maps place page instead. This URL
     * was copied from the business's own Google listing (not built by hand)
     * and checked in a browser on 30 Nov 2026: it opens the Sreehari profile
     * in Google Maps, with its Directions button.
     */
    directionsUrl:
      "https://www.google.com/maps/place/Sreehari+Pure+Vegetarian+Catering+Services+Kochi/data=!4m2!3m1!1s0x3b080b79fa91abaf:0x73b080b16fd40653",
    /**
     * Official review link from the Google Business Profile ("Get more
     * reviews" > Review link). Copied from the profile, not constructed, and
     * checked on 30 Nov 2026: it opens Google's "Write a review" dialog for
     * the Sreehari profile. The same link is encoded in
     * /public/brand/google-review-qr.png (Google's own QR from that panel).
     * Set to null to fall back to the profile link.
     */
    reviewWriteUrl: "https://g.page/r/CVMG1G-xgLBzEBE/review" as string | null,
    /**
     * Read reviews: the listing's Reviews tab in Google Maps. URL captured
     * from Google Maps after opening the Reviews tab (30 Nov 2026), and checked
     * to open with Reviews selected. Not the same as the write link above.
     */
    reviewsReadUrl:
      "https://www.google.com/maps/place/Sreehari+Pure+Vegetarian+Catering+Services/@10.0578665,76.384935,17z/data=!4m8!3m7!1s0x3b080b79fa91abaf:0x73b080b16fd40653!8m2!3d10.0578665!4d76.384935!9m1!1b1!16s%2Fg%2F11q41lgss0",
    /** Official review QR code (PNG) and a printable card with it. */
    reviewQr: "/brand/google-review-qr.png",
    reviewCard: "/brand/google-review-card.png",
    /**
     * `src` value from Google Maps > Share > Embed a map, for this profile.
     * Until supplied, the Find Us section shows the address card and
     * map buttons without an embedded map.
     */
    mapEmbedSrc: null as string | null,
  },

  /** Opening hours, given by the owner on 9 Dec 2026: every day, no holidays. */
  hours: "Open every day, 7 AM to 9 PM" as string | null,
  /** Same hours in 24-hour form, for structured data. */
  opens: "07:00",
  closes: "21:00",

  social: {
    /** Business Facebook page, shared by the owner on 9 Dec 2026. */
    facebook: "https://www.facebook.com/people/Sreehari-Catering-Services/61559697121151/" as string | null,
    instagram: null as string | null,
  },
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sreehari-catering.sreehari-catering.workers.dev").replace(/\/$/, "");

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${business.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultEnquiryMessage =
  "Namaskaram, I would like to enquire about Sadya catering from Sreehari.";

export function reviewWriteHref() {
  return business.google.reviewWriteUrl ?? business.google.mapsShareUrl;
}
