import type { Metadata } from "next";
import { business, siteUrl } from "@/content/business";

export function pageMeta({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const url = `${siteUrl}${path === "/" ? "/" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/og-photo.jpg", width: 1200, height: 630, alt: "A Sreehari Sadya service: tables laid with banana leaves in a dining hall" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-photo.jpg"] },
  };
}

/** Site-wide structured data as one @graph. Every URL and @id comes from siteUrl. */
const offerServices: [string, string, string][] = [
  ["Kerala Sadya catering", "/kerala-sadya-catering", "Traditional pure vegetarian Kerala Sadya (Sadhya) served on banana leaf, in Ernakulam and Kochi."],
  ["Wedding Sadya catering", "/wedding-catering", "Kalyana Sadya for weddings and engagements in Ernakulam and Kochi, with the serving planned around the muhurtham."],
  ["Onam Sadya catering", "/onam-sadya-catering", "Onam Sadya on banana leaf for families, associations and workplaces in Ernakulam and Kochi."],
  ["Housewarming Sadya catering", "/housewarming-catering", "Sadya for a housewarming (Grihapravesham, paalu kaachal) in Ernakulam and Kochi, timed to the ceremony."],
  ["Pure vegetarian catering", "/pure-vegetarian-catering", "Pure veg catering in Ernakulam and Kochi for religious and cultural occasions, family events and bulk orders."],
  ["Family function and birthday catering", "/family-function-catering", "Kerala Sadya for family functions and birthdays at home or at a hall in Ernakulam and Kochi."],
];

export function siteGraph() {
  const maps = business.google.directionsUrl;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: business.name,
        // Google's site-name feature reads these; same names as the business entity.
        alternateName: ["Sreehari Catering", "Sreehari Pure Vegetarian Catering Services"],
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#org`,
        name: business.name,
        url: `${siteUrl}/`,
        logo: { "@type": "ImageObject", url: `${siteUrl}/brand/sreehari-logo.png` },
        sameAs: [maps, business.social.facebook].filter(Boolean),
      },
      {
        // schema.org has no "Caterer" type; FoodEstablishment is the LocalBusiness
        // subtype for businesses that prepare and serve food.
        "@type": ["FoodEstablishment", "LocalBusiness"],
        "@id": `${siteUrl}/#business`,
        name: business.name,
        // The Google Business Profile name, so search and AI tools match the two.
        alternateName: ["Sreehari Pure Vegetarian Catering Services", "Sreehari Catering"],
        slogan: business.tagline,
        description: `Pure vegetarian Kerala Sadya catering, served on banana leaf, for weddings, engagements, housewarmings, Onam and family functions. Based in Ernakulam, catering in ${business.areasServed.filter((a) => a !== "Ernakulam").join(", ")}.`,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/brand/sreehari-logo.png`,
        image: [`${siteUrl}/photos/sadya-service-dining-hall.webp`, `${siteUrl}/og-photo.jpg`],
        telephone: business.phone.tel,
        email: business.email,
        servesCuisine: ["Kerala", "South Indian", "Vegetarian"],
        founder: { "@type": "Person", name: business.owner.name },
        ...(business.showFoundingYear ? { foundingDate: String(business.foundingYear) } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address.lines.join(", "),
          addressLocality: "Ernakulam",
          addressRegion: "Kerala",
          addressCountry: business.address.country,
        },
        areaServed: [
          ...business.areasServed.map((name) => (name === "Ernakulam" ? { "@type": "AdministrativeArea", name: "Ernakulam district, Kerala" } : { "@type": "City", name })),
          ...business.partAreas.map((name) => ({ "@type": "AdministrativeArea", name: `${name} district, Kerala` })),
        ],
        ...(business.hours
          ? {
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: business.opens,
                closes: business.closes,
              },
            }
          : {}),
        hasMap: maps,
        sameAs: [maps, business.social.facebook].filter(Boolean),
        hasMenu: `${siteUrl}/sadya`,
        // The services the pages describe, so search and AI tools can match
        // phrases like "Sadya catering in Kochi". Same facts as the pages.
        knowsAbout: ["Kerala Sadya (Sadhya, സദ്യ)", "Wedding Sadya (Kalyana Sadya, കല്യാണ സദ്യ)", "Onam Sadya (ഓണസദ്യ)", "Housewarming Sadya", "Pure vegetarian catering", "Banana leaf Sadya"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Pure vegetarian Sadya catering in Ernakulam and Kochi",
          itemListElement: offerServices.map(([name, path, description]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, url: `${siteUrl}${path}`, description, provider: { "@id": `${siteUrl}/#business` } },
          })),
        },
        parentOrganization: { "@id": `${siteUrl}/#org` },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path === "/" ? "/" : c.path}` })),
  };
}

/** Service data for a service page; the provider is the business node in the site graph. */
export function serviceJsonLd({ name, path, description }: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    serviceType: "Catering",
    description,
    url: `${siteUrl}${path}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "AdministrativeArea", name: "Ernakulam district, Kerala" },
  };
}
