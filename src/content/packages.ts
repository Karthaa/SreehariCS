/**
 * Sadya collections and pricing.
 *
 * No prices are published yet. Any `null` price is shown as
 * "Quoted for your guest count". When the owner confirms prices, fill in
 * `pricePerLeaf` (rupees per guest) and, if wanted, `tiers` for bulk rates.
 * Every dish id must exist in menu.ts.
 */

import { dishes } from "./menu";

export type AddOnId = "serving-staff" | "paper-rolls" | "glasses" | "cleaning";

export type PriceTier = {
  /** Smallest guest count this rate applies to. */
  minGuests: number;
  pricePerLeaf: number | null;
};

export type SadyaPackage = {
  id: string;
  name: string;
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
    summary: "The full Sreehari leaf: all 22 items from our menu, served in the traditional way.",
    dishIds: dishes.map((d) => d.id),
    pricePerLeaf: null,
    minGuests: null,
    customisable: true,
    highlight: true,
  },
  {
    id: "custom",
    name: "Your own Sadya",
    summary: "Choose the curries, sides and payasam you want from our menu, and we will plan the leaf with you.",
    dishIds: [],
    pricePerLeaf: null,
    minGuests: null,
    customisable: true,
  },
];

export function priceLabel(p: SadyaPackage) {
  if (p.pricePerLeaf == null) return "Quoted for your guest count";
  return `From ₹${p.pricePerLeaf.toLocaleString("en-IN")} per leaf`;
}
