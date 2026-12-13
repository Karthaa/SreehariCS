import { business } from "./business";
import { menuNotes } from "./menu";
import { faqs, type FaqItem } from "./faq";

/**
 * Questions for the service pages. As with faq.ts, every answer restates a
 * fact already on the site. No prices, capacities, minimums, years or venues.
 */
const site = (start: string) => faqs.find((f) => f.q.startsWith(start))!;
export const common = {
  dishes: site("Can we choose the dishes?"),
  price: site("How is the price worked out?"),
  staff: site("Do you provide serving staff?"),
  where: site("Where do you cater?"),
  book: site("How do we book?"),
  veg: site("Is all of your food vegetarian?"),
  early: site("How early should we enquire?"),
};

const q = (q: string, a: string): FaqItem => ({ q, a });

export const weddingFaqs: FaqItem[] = [
  q("Do you cater for the engagement (nischayam) as well as the wedding?", "Yes. We cater for weddings and engagements, with a traditional leaf for every guest, planned with your family."),
  q("Can the serving be timed to the muhurtham?", "Yes. Share your ceremony time when you enquire and we plan the serving around it."),
  q("How early should we enquire for a wedding?", "As soon as the muhurtham date is fixed, so we can check availability before you finalise the hall."),
  q("Do you cater weddings outside Ernakulam district?", "We take selected weddings in parts of Alappuzha and Thrissur districts. Tell us the hall and the date, and we will confirm whether we can serve there."),
];

export const onamFaqs: FaqItem[] = [
  q("When should we book an Onam Sadya?", "As early as you can. Send your date and guest count early so we can confirm availability for the festival days, especially Thiruvonam week."),
  q("Do you cater Onam Sadya for workplaces and associations?", "Yes. We cater Onam Sadya for family gatherings, residents' associations and workplaces. Tell us the guest count and venue, and we will quote for it."),
  q("Can we have the Sadya on Uthradam or another festival day?", "Tell us the day and serving time you want, and we will confirm availability for that festival day when you enquire."),
];

export const housewarmingFaqs: FaqItem[] = [
  q("Can the Sadya be planned around the housewarming ceremony?", "Yes. Tell us the ceremony time and we plan the serving around it, so the meal is ready when your guests sit down."),
  q("Can you serve at the new house?", "Tell us where the meal will be served, at the new house or at a hall nearby, along with the guest count. We talk through the arrangements with you before anything is agreed."),
];

export const familyFaqs: FaqItem[] = [
  q("Which family functions do you cater for?", "Choroonu, naming ceremonies, birthdays, wedding anniversaries, poojas and other planned family functions where a full Sadya is served to your guests. Share the date, the venue and the approximate guest count, and we will suggest a selection and send a quote."),
  q("Do you cater for birthdays?", "Yes. A traditional Sadya for a birthday in the family, with the payasam everyone waits for."),
];

export const vegFaqs: FaqItem[] = [
  common.veg,
  q("Do you cater for religious and cultural occasions?", "Yes. We prepare pure vegetarian food for religious and cultural gatherings. Tell us about the occasion and its customs when you enquire."),
  q("Do you take bulk catering orders?", "Yes. For larger gatherings and orders, share the guest count and venue, and we will confirm what we can arrange."),
];

export const sadyaFaqs: FaqItem[] = [
  q("Is there a fixed Sadya menu?", `No. ${menuNotes.options}`),
  q("Is the Sadya served on banana leaf?", "Yes. A fresh banana leaf is laid for each guest, and the dishes are served in rounds, ending with payasam."),
  q("Which payasam can we choose?", "Ask about Palada Pradhaman, Gothambu Pradhaman or Parippu Pradhaman as part of your Sadya selection."),
  common.staff,
  common.price,
  common.book,
];

export const areaFaqs: FaqItem[] = [
  q("Which areas do you cater in?", business.serviceAreaText),
  q("Do you provide veg Sadya catering near Aluva, Kakkanad or Kalamassery?", "Yes. We are a pure vegetarian Sadya caterer based in Ernakulam, and we cater for weddings and family functions in Aluva, Kakkanad, Kalamassery, Edappally, Kochi and across the district. Send your date, venue and guest count on WhatsApp to check availability."),
  q("Our venue is not listed. Can you still cater?", "Tell us the venue or locality when you enquire. We will confirm whether we can serve there before anything is agreed."),
  q("Does the venue change the quote?", "It can. Your quote depends on the guest count, the dishes you choose, the date and serving time, the venue, and any serving arrangements you ask for."),
  common.book,
];
