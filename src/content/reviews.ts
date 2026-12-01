/**
 * "The Sreehari Experience": Sreehari's own description of its food and
 * service, shown as cards on the home page. These are NOT customer reviews:
 * never add names, portraits, localities, quotation marks or ratings here.
 *
 * Genuine customer feedback lives in `testimonials` in occasions.ts and is
 * shown separately, labelled with its source (for example "Google review").
 */
export type Highlight = { id: string; title: string; text: string; icon: "leaf" | "family" | "serve" | "payasam" | "pin" };

export const experienceIntro =
  "From familiar Kerala flavours and thoughtful menu planning to the arrangements on the day, every detail contributes to a well-planned Sadya.";

export const highlights: Highlight[] = [
  {
    id: "flavours",
    title: "The flavours families know",
    text: "Explore familiar Kerala Sadya favourites such as avial, olan and kaalan. We discuss the combination of dishes around your occasion and preferences.",
    icon: "leaf",
  },
  {
    id: "menu",
    title: "A menu shaped around your family",
    text: "Start with our recommended selection, request additional dishes, or tell us what you would prefer to leave out. Your menu is discussed with you, not fixed in advance.",
    icon: "family",
  },
  {
    id: "care",
    title: "Care beyond the food",
    text: "Serving staff, paper rolls, glasses and cleaning assistance can be discussed and arranged on request.",
    icon: "serve",
  },
  {
    id: "payasam",
    title: "A sweet finish to the Sadya",
    text: "Ask about Palada Pradhaman, Gothambu Pradhaman or Parippu Pradhaman as part of your preferred Sadya selection.",
    icon: "payasam",
  },
  {
    id: "ernakulam",
    title: "Planning a Sadya in Ernakulam?",
    text: "Share your venue and occasion. We are based in Ernakulam and will confirm whether your location can be served.",
    icon: "pin",
  },
];
