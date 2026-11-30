/**
 * Sadya collections and pricing.
 *
 * No prices are published yet. Any `null` price is shown as
 * "Quoted once we have discussed your requirements". When the owner confirms prices, fill in
 * `pricePerLeaf` (rupees per guest) and, if wanted, `tiers` for bulk rates.
 * Every dish id must exist in menu.ts.
 */

/**
 * What a quote depends on. Shown on the Packages page. Keep this to factors
 * the owner confirms; no prices or inclusions are implied.
 */
export const quoteFactors: { title: string; text: string }[] = [
  { title: "Guest count", text: "The number of leaves to prepare and serve." },
  { title: "Your dishes", text: "The curries, sides and payasam you would like, using our dishes as a guide." },
  { title: "Date and serving time", text: "When the Sadya is served, including festival days such as Onam." },
  { title: "Venue", text: "Where the meal is served, so we can confirm we can reach it." },
  { title: "Serving arrangements", text: "Any serving staff, paper rolls, glasses or cleaning help you ask for." },
];

export type AddOnId = "serving-staff" | "paper-rolls" | "glasses" | "cleaning";

export type PriceTier = {
  /** Smallest guest count this rate applies to. */
  minGuests: number;
  pricePerLeaf: number | null;
};

export type SadyaPackage = {
  id: string;
  name: string;
  /** Short label above the name. */
  eyebrow: string;
  summary: string;
  /** Dish ids from menu.ts. */
  dishIds: string[];
  /** Rupees per leaf. null = quoted on enquiry. */
  pricePerLeaf: number | null;
  /** Optional bulk tiers, lowest minGuests first. */
  tiers?: PriceTier[];
  /** Minimum guests. null = not stated. */
  minGuests: number | null;
  customisable: boolean;
  highlight?: boolean;
};

export const addOns: { id: AddOnId; name: string; description: string }[] = [
  { id: "serving-staff", name: "Serving staff", description: "A serving team for the leaf service." },
  { id: "paper-rolls", name: "Paper rolls", description: "Table paper rolls laid before service." },
  { id: "glasses", name: "Glasses", description: "Glasses for water, moru and chukku vellam." },
  { id: "cleaning", name: "Cleaning assistance", description: "Help clearing and cleaning after the meal." },
];

export const packages: SadyaPackage[] = [
  {
    id: "traditional",
    name: "Traditional Sadya",
    eyebrow: "A classic starting point",
    summary: "Begin from a classic selection for a traditional leaf. We suggest dishes to suit your occasion and agree them with you.",
    // Inclusions are agreed per booking, so no fixed dish list is published.
    dishIds: [],
    pricePerLeaf: null,
    minGuests: null,
    customisable: true,
    highlight: true,
  },
  {
    id: "custom",
    name: "Your own Sadya",
    eyebrow: "Made to order",
    summary: "Tell us the curries, sides and payasam you would prefer, and we will discuss the leaf with you.",
    dishIds: [],
    pricePerLeaf: null,
    minGuests: null,
    customisable: true,
  },
];

export function priceLabel(p: SadyaPackage) {
  if (p.pricePerLeaf == null) return "Quoted once we have discussed your requirements";
  return `From ₹${p.pricePerLeaf.toLocaleString("en-IN")} per leaf`;
}
