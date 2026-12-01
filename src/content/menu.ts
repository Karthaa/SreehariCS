/**
 * A recommended selection of Kerala Sadya dishes Sreehari commonly prepares,
 * taken from the owner's printed menu sheet. It is a guide, not a fixed
 * combination: never present it as a set number of dishes or a package.
 * Malayalam names are copied from that sheet.
 * English names and short descriptions are plain-language helpers for
 * visitors and should be checked by the owner.
 *
 * Do not add dishes here that are not on the owner's menu.
 */

export type DishCategory = "rice" | "curry" | "side" | "pickle" | "crisp" | "fruit" | "drink" | "payasam";

export type Dish = {
  id: string;
  number: number;
  ml: string;
  en: string;
  description: string;
  category: DishCategory;
  /** The owner's menu sheet lists this as an either/or pair with another dish. */
  alternativeTo?: string;
};

export const dishes: Dish[] = [
  { id: "choru", number: 1, ml: "ചോറ്", en: "Choru", description: "Steamed Kerala rice, the heart of the leaf.", category: "rice" },
  { id: "kaalan", number: 2, ml: "കാളൻ", en: "Kaalan", description: "Thick curry of yoghurt and coconut.", category: "curry" },
  // The menu sheet lists "Olan / Ishtu", "Koottukari / Erissery" and "Gothambu / Parippu Pradhaman"
  // as alternatives. They are separate choices here so a shortlist names the exact dish.
  // English descriptions to be confirmed by Suresh Kartha.
  { id: "olan", number: 3, ml: "ഓലൻ", en: "Olan", description: "Mild dish of vegetables in coconut milk.", category: "curry", alternativeTo: "ishtu" },
  { id: "ishtu", number: 3.5, ml: "ഇഷ്ടു", en: "Ishtu", description: "Gentle vegetable stew in coconut milk.", category: "curry", alternativeTo: "olan" },
  { id: "koottukari", number: 4, ml: "കൂട്ടുകറി", en: "Koottukari", description: "Hearty vegetables with roasted coconut.", category: "curry", alternativeTo: "erissery" },
  { id: "erissery", number: 4.5, ml: "എരിശേരി", en: "Erissery", description: "Pumpkin and beans with roasted coconut.", category: "curry", alternativeTo: "koottukari" },
  { id: "avial", number: 5, ml: "അവിയൽ", en: "Avial", description: "Mixed vegetables in coconut and yoghurt.", category: "curry" },
  { id: "sambar", number: 6, ml: "സാമ്പാർ", en: "Sambar", description: "Lentil and vegetable curry, poured over rice.", category: "curry" },
  { id: "thoran", number: 7, ml: "തോരൻ", en: "Thoran", description: "Vegetables stir-fried with grated coconut.", category: "side" },
  { id: "rasam", number: 8, ml: "രസം", en: "Rasam", description: "Thin, peppery tamarind broth.", category: "curry" },
  { id: "kichadi", number: 9, ml: "കിച്ചടി", en: "Kichadi", description: "Cooling yoghurt-based side.", category: "side" },
  { id: "pachadi", number: 10, ml: "പച്ചടി", en: "Pachadi", description: "Sweet-tangy yoghurt-based side.", category: "side" },
  { id: "neyy-parippu", number: 11, ml: "നേയ് പരിപ്പ്", en: "Neyy Parippu", description: "Dal served with ghee, the first pour on rice.", category: "curry" },
  { id: "manga-achar", number: 12, ml: "മാങ്ങ അച്ചാർ", en: "Manga Achar", description: "Mango pickle.", category: "pickle" },
  { id: "naranga-achar", number: 13, ml: "നാരങ്ങ അച്ചാർ", en: "Naranga Achar", description: "Lemon pickle.", category: "pickle" },
  { id: "puli-inji", number: 14, ml: "പുളിഞ്ചി", en: "Puli Inji", description: "Tamarind and ginger relish.", category: "pickle" },
  { id: "kaaya-upperi", number: 15, ml: "കായ ഉപ്പേരി", en: "Kaaya Upperi", description: "Crisp banana chips.", category: "crisp" },
  { id: "sharkara-upperi", number: 16, ml: "ശർക്കര ഉപ്പേരി", en: "Sharkara Upperi", description: "Banana pieces coated in jaggery.", category: "crisp" },
  { id: "pazham", number: 17, ml: "പഴം", en: "Pazham", description: "Ripe banana.", category: "fruit" },
  { id: "pappadam", number: 18, ml: "പപ്പടം", en: "Pappadam", description: "Crisp, light pappadam.", category: "crisp" },
  { id: "moru", number: 19, ml: "മോര്", en: "Moru", description: "Spiced buttermilk.", category: "drink" },
  { id: "chukku-vellam", number: 20, ml: "ചുക്കുവെള്ളം", en: "Chukku Vellam", description: "Warm dry-ginger drinking water.", category: "drink" },
  { id: "gothambu-pradhaman", number: 21, ml: "ഗോതമ്പ് പ്രഥമൻ", en: "Gothambu Pradhaman", description: "Wheat payasam with jaggery and coconut milk.", category: "payasam", alternativeTo: "parippu-pradhaman" },
  { id: "parippu-pradhaman", number: 21.5, ml: "പരിപ്പ് പ്രഥമൻ", en: "Parippu Pradhaman", description: "Lentil payasam with jaggery and coconut milk.", category: "payasam", alternativeTo: "gothambu-pradhaman" },
  { id: "palada-pradhaman", number: 22, ml: "പാലട പ്രഥമൻ", en: "Palada Pradhaman", description: "Rice-flake payasam in sweetened milk.", category: "payasam" },
];

export const dishById = Object.fromEntries(dishes.map((d) => [d.id, d])) as Record<string, Dish>;

export const menuNotes = {
  /** The dishes are a guide, not one fixed combination. */
  options:
    "A guide to the Kerala Sadya dishes we commonly prepare. There is no fixed combination: tell us about your occasion, guests and preferences, and we will discuss the dishes and arrangements with you.",
  customise:
    "Tell us which dishes you would like and anything you would prefer to change, and we will discuss what suits your occasion.",
  arrangements:
    "Paper rolls, glasses, serving staff, cleaning assistance and other catering-related services can also be arranged on request.",
};

export const categoryLabels: Record<DishCategory, string> = {
  rice: "Rice",
  curry: "Curries (Kootan)",
  side: "Sides",
  pickle: "Pickles & relish",
  crisp: "Crisps",
  fruit: "Fruit",
  drink: "Drinks",
  payasam: "Payasam",
};

/** One line about each group, shown on the menu page. */
export const categoryNotes: Record<DishCategory, string> = {
  rice: "The centre of the leaf.",
  curry: "Poured over rice or served beside it, in the traditional order.",
  side: "Lighter accompaniments along the top of the leaf.",
  pickle: "Sharp, sour and sweet relishes at the tip.",
  crisp: "Upperi and pappadam for texture.",
  fruit: "Ripe banana, eaten with payasam or on its own.",
  payasam: "The sweet finish to the meal.",
  drink: "To settle the meal.",
};
